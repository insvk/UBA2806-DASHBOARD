import { NextResponse } from "next/server";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { CASE_STUDIES } from "@/data/case-studies";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      source: "typed_registry",
      supabaseConnected: false,
      citiesCount: CASE_STUDIES.length,
      caseStudies: CASE_STUDIES.map((c) => ({
        id: c.id,
        slug: c.slug,
        city: c.city,
        policyName: c.policyName,
        interventionType: c.interventionType,
      })),
    });
  }

  const sb = getSupabaseServerClient();
  if (!sb) {
    return NextResponse.json({
      source: "typed_registry",
      supabaseConnected: false,
      citiesCount: CASE_STUDIES.length,
    });
  }

  try {
    const [csRes, obsRes] = await Promise.all([
      sb
        .from("case_studies")
        .select("id, slug, policy_name, intervention_type, evidence_tier, last_verified_date"),
      sb
        .from("indicator_observations")
        .select("id", { count: "exact", head: true }),
    ]);

    return NextResponse.json({
      source: csRes.error ? "typed_registry" : "supabase_cloud",
      supabaseConnected: !csRes.error,
      cloudCaseStudiesCount: csRes.data?.length ?? 0,
      cloudObservationCount: obsRes.count ?? 0,
      caseStudies: csRes.data ?? [],
    });
  } catch {
    return NextResponse.json({
      source: "typed_registry",
      supabaseConnected: false,
    });
  }
}
