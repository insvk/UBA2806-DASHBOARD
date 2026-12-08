import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";

const IssueSchema = z.object({
  targetSection: z.string().trim().min(2).max(120),
  issueType: z.enum([
    "data_correction",
    "missing_citation",
    "accessibility_bug",
    "ethical_gap",
    "other",
  ]),
  description: z.string().trim().min(10).max(2000),
  suggestedSourceUrl: z
    .string()
    .trim()
    .url()
    .optional()
    .or(z.literal("")),
});

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const rate = checkRateLimit(`issue:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Rate limit exceeded. Retry in ${rate.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  const body = await request.json();
  const parsed = IssueSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please provide a valid section, issue type, and description (min 10 chars)." },
      { status: 400 }
    );
  }

  if (isSupabaseConfigured()) {
    const sb = getSupabaseServerClient();
    if (sb) {
      const { error } = await sb.from("issue_reports").insert({
        target_section: parsed.data.targetSection,
        issue_type: parsed.data.issueType,
        description: parsed.data.description,
        suggested_source_url: parsed.data.suggestedSourceUrl || null,
      });

      if (!error) {
        return NextResponse.json({
          persisted: "supabase",
          message: "Thank you — correction report logged to cloud database for review.",
        });
      }
    }
  }

  return NextResponse.json({
    persisted: "local_acknowledged",
    message:
      "Report validated locally. Configure Supabase to persist editorial issue reports across sessions.",
  });
}
