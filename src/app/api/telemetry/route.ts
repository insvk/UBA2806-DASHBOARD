import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getAllCitiesTelemetry } from "@/lib/telemetry";

export const maxDuration = 30;
export const dynamic = "force-dynamic";

const QuerySchema = z.object({
  range: z.enum(["24h", "72h", "7d"]).default("24h"),
  refresh: z.enum(["0", "1"]).optional(),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const parsed = QuerySchema.safeParse({
      range: searchParams.get("range") ?? "24h",
      refresh: searchParams.get("refresh") ?? undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid query parameters. Allowed ranges: 24h, 72h, 7d." },
        { status: 400 }
      );
    }

    const data = await getAllCitiesTelemetry(
      parsed.data.range,
      parsed.data.refresh === "1"
    );

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load telemetry payload." },
      { status: 500 }
    );
  }
}
