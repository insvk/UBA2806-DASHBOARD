import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { checkRateLimit } from "@/lib/rate-limit";

const AssessmentPayloadSchema = z.object({
  title: z.string().trim().min(3).max(160),
  citySlug: z.string().trim().min(2).max(50),
  policyContext: z.string().trim().max(1000).default(""),
  assessorLabel: z.string().trim().min(1).max(80).default("Researcher"),
  scores: z
    .array(
      z.object({
        dimensionId: z.string().trim().min(2).max(80),
        score: z.number().int().min(1).max(5),
        confidence: z.enum(["low", "medium", "high"]).default("medium"),
        note: z.string().trim().max(2000).default(""),
      })
    )
    .min(1)
    .max(10),
});

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      storage: "local_only",
      assessments: [],
      message: "Supabase not configured; client uses local browser persistence.",
    });
  }

  const sb = getSupabaseServerClient();
  if (!sb) {
    return NextResponse.json({ storage: "local_only", assessments: [] });
  }

  try {
    const { data, error } = await sb
      .from("ethical_assessments")
      .select(
        "id, title, city_id, policy_context, assessor_label, overall_average, created_at, assessment_scores(dimension_id, score, confidence), assessment_notes(dimension_id, note)"
      )
      .eq("is_public", true)
      .order("created_at", { ascending: false })
      .limit(20);

    if (error) {
      return NextResponse.json({
        storage: "local_only",
        assessments: [],
        message: error.message,
      });
    }

    return NextResponse.json({ storage: "supabase", assessments: data ?? [] });
  } catch {
    return NextResponse.json({ storage: "local_only", assessments: [] });
  }
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const rate = checkRateLimit(`assess:${ip}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Rate limit exceeded. Retry in ${rate.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  const body = await request.json();
  const parsed = AssessmentPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid assessment fields.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { title, citySlug, policyContext, assessorLabel, scores } = parsed.data;
  const avg = Number(
    (scores.reduce((acc, s) => acc + s.score, 0) / scores.length).toFixed(2)
  );

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      storage: "local_only",
      savedToCloud: false,
      overallAverage: avg,
      message:
        "Supabase credentials are not configured; assessment saved in browser storage only.",
    });
  }

  const sb = getSupabaseServerClient();
  if (!sb) {
    return NextResponse.json({ storage: "local_only", savedToCloud: false });
  }

  try {
    const { data: inserted, error: insErr } = await sb
      .from("ethical_assessments")
      .insert({
        title,
        city_id: citySlug === "hypothetical" ? null : citySlug,
        policy_context: policyContext || "Structured student/researcher evaluation",
        assessor_label: assessorLabel,
        overall_average: avg,
        is_public: true,
      })
      .select("id, created_at")
      .single();

    if (insErr || !inserted) {
      return NextResponse.json(
        {
          storage: "local_only",
          savedToCloud: false,
          error: insErr?.message ?? "Supabase insert failed",
        },
        { status: 500 }
      );
    }

    await sb.from("assessment_scores").insert(
      scores.map((s) => ({
        assessment_id: inserted.id,
        dimension_id: s.dimensionId,
        score: s.score,
        confidence: s.confidence,
      }))
    );

    const nonEmptyNotes = scores.filter((s) => s.note.trim().length > 0);
    if (nonEmptyNotes.length > 0) {
      await sb.from("assessment_notes").insert(
        nonEmptyNotes.map((s) => ({
          assessment_id: inserted.id,
          dimension_id: s.dimensionId,
          note: s.note,
        }))
      );
    }

    return NextResponse.json({
      storage: "supabase",
      savedToCloud: true,
      id: inserted.id,
      createdAt: inserted.created_at,
      overallAverage: avg,
    });
  } catch {
    return NextResponse.json(
      { storage: "local_only", savedToCloud: false, error: "Database error" },
      { status: 500 }
    );
  }
}
