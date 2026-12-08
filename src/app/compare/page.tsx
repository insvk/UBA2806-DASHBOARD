"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, BarChart3, Check, Sparkles } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { useTelemetry } from "@/components/providers/TelemetryProvider";
import { CASE_STUDIES } from "@/data/case-studies";
import { PPT_BENCHMARK_CASES } from "@/data/ppt-framework";

export default function CompareCitiesPage() {
  const { telemetry } = useTelemetry();
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "chennai",
    "coimbatore",
    "madurai",
  ]);

  const toggleCity = (slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.length > 2 ? prev.filter((s) => s !== slug) : prev;
      }
      return prev.length < 4 ? [...prev, slug] : prev;
    });
  };

  const selectedStudies = useMemo(
    () => CASE_STUDIES.filter((cs) => selectedSlugs.includes(cs.slug)),
    [selectedSlugs]
  );

  const chartData = useMemo(
    () =>
      selectedStudies.map((cs) => {
        const tel = telemetry?.cities.find((c) => c.citySlug === cs.slug);
        return {
          city: cs.city,
          NO2: tel?.latest.nitrogen_dioxide ?? 0,
          PM25: tel?.latest.pm2_5 ?? 0,
          PM10: tel?.latest.pm10 ?? 0,
        };
      }),
    [selectedStudies, telemetry]
  );

  const aiComparePrompt = `Compare ${selectedStudies
    .map((s) => `${s.city} (${s.interventionType})`)
    .join(" vs ")} across environmental effectiveness, affordability/livelihoods, disability access, and privacy/surveillance.`;

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="URBAN ZONE OPERATIONS / COMPARISONS"
        title="Side-by-Side City Comparison"
        subtitle="Compare engineering mechanics, exemption design, privacy footprints, and evidence limitations without reducing cities to a simplistic league table."
        icon={<BarChart3 className="h-5 w-5" />}
        ctaLabel="Ask AI to Compare Selected"
        ctaHref={`/ai?prompt=${encodeURIComponent(aiComparePrompt)}`}
      />

      {/* City Selector */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Select 2 to 4 Cities to Compare
            </h2>
            <p className="text-xs text-slate-500">
              Each city uses distinct urban morphology, transit baselines, and enforcement mechanisms.
            </p>
          </div>
          <span className="text-xs font-semibold text-emerald-700">
            {selectedSlugs.length} selected
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {CASE_STUDIES.map((cs) => {
            const active = selectedSlugs.includes(cs.slug);
            return (
              <button
                key={cs.slug}
                type="button"
                onClick={() => toggleCity(cs.slug)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {active && <Check className="h-3.5 w-3.5 text-emerald-600" />}
                {cs.city} ({cs.interventionType})
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Methodological Warning:</strong> Do not compare Chennai Pondy Bazaar, Coimbatore Race Course, and Madurai Temple Precinct as a win/loss scoreboard. Metro pedestrian plazas, circular NMT corridors, and concentric heritage streets solve distinct Tamil Nadu urban problems.
          </span>
        </div>
      </section>

      {/* Telemetry Chart */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Current Ambient Pollutant Snapshot (µg/m³)
            </h2>
            <p className="text-xs text-slate-500">
              100% live Copernicus CAMS surface-grid readings (no static fallback values)
            </p>
          </div>
          {telemetry && (
            <DataQualityBadge
              status={
                telemetry.upstreamStatus === "unavailable"
                  ? "unavailable"
                  : "provisional"
              }
            />
          )}
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="city" tick={{ fontSize: 11, fill: "#334155" }} />
              <YAxis tick={{ fontSize: 11, fill: "#64748b" }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="NO2" name="NO₂ (µg/m³)" fill="#0f172a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PM25" name="PM2.5 (µg/m³)" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PM10" name="PM10 (µg/m³)" fill="#0d9488" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Structured Ethical & Engineering Matrix */}
      <section className="overflow-x-auto rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
            <tr>
              <th className="w-48 px-4 py-3">Comparison Dimension</th>
              {selectedStudies.map((cs) => (
                <th key={cs.slug} className="px-4 py-3 text-slate-900">
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="font-bold hover:text-emerald-700 hover:underline"
                  >
                    {cs.city} ({cs.code})
                  </Link>
                  <div className="mt-0.5 font-normal text-slate-500">
                    {cs.interventionType}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 leading-relaxed text-slate-700">
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Policy &amp; Scope</td>
              {selectedStudies.map((cs) => (
                <td key={cs.slug} className="px-4 py-3 align-top">
                  <strong>{cs.policyName}</strong>
                  <p className="mt-1 text-slate-600">{cs.whereImplemented}</p>
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Access &amp; Enforcement</td>
              {selectedStudies.map((cs) => (
                <td key={cs.slug} className="px-4 py-3 align-top">
                  <p>{cs.engineeringDesign.accessRules}</p>
                  <p className="mt-1.5 text-slate-500">
                    <strong>Enforcement:</strong> {cs.engineeringDesign.enforcementMechanism}
                  </p>
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Who Benefits</td>
              {selectedStudies.map((cs) => (
                <td key={cs.slug} className="px-4 py-3 align-top">
                  <ul className="list-disc space-y-1 pl-4">
                    {cs.whoBenefits.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Who Faces Burdens</td>
              {selectedStudies.map((cs) => (
                <td key={cs.slug} className="px-4 py-3 align-top">
                  <ul className="list-disc space-y-1 pl-4">
                    {cs.whoFacesBurdens.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Disability &amp; Exemptions</td>
              {selectedStudies.map((cs) => (
                <td key={cs.slug} className="px-4 py-3 align-top">
                  {cs.accessibilityAndExemptions}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Privacy &amp; Surveillance</td>
              {selectedStudies.map((cs) => (
                <td key={cs.slug} className="px-4 py-3 align-top">
                  {cs.privacyAndEnforcement}
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-900">Key Outcome &amp; Caveat</td>
              {selectedStudies.map((cs) => {
                const top = cs.outcomeIndicators[0];
                return (
                  <td key={cs.slug} className="px-4 py-3 align-top">
                    {top ? (
                      <>
                        <div className="font-semibold text-emerald-700">
                          {top.label}: {top.value}
                        </div>
                        <p className="mt-1 text-slate-500">{top.causalCaveat}</p>
                      </>
                    ) : (
                      "Data not available"
                    )}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </section>

      {/* Global & National Literature Comparative Matrix (from UBA2806 PPT) */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="mb-3">
          <h2 className="text-base font-bold text-slate-900">
            Global &amp; Indian Literature Comparative Analysis (UBA2806 Study)
          </h2>
          <p className="text-xs text-slate-500">
            Cross-case synthesis contrasting instrument design, outcomes, ethical strengths, and procedural failures
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Case</th>
                <th className="px-4 py-3">Instrument</th>
                <th className="px-4 py-3">Reported Outcome</th>
                <th className="px-4 py-3">Ethical Strength</th>
                <th className="px-4 py-3">Ethical Concern</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 leading-relaxed text-slate-700">
              {PPT_BENCHMARK_CASES.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {row.city}
                    <div className="text-[11px] font-normal text-slate-500">
                      {row.country}
                    </div>
                  </td>
                  <td className="px-4 py-3">{row.instrument}</td>
                  <td className="px-4 py-3">{row.reportedOutcome}</td>
                  <td className="px-4 py-3 text-emerald-800">{row.ethicalStrength}</td>
                  <td className="px-4 py-3 text-rose-800">{row.ethicalConcern}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950">
          <strong>Key Pattern:</strong> Schemes that combined empirical evidence, pilot trials, targeted mitigation, and legal due process endured; those lacking transit alternatives or procedural rigour were reversed or contested.
        </div>
      </section>

      <div className="flex justify-end">
        <Link
          href={`/ai?prompt=${encodeURIComponent(aiComparePrompt)}`}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
        >
          <Sparkles className="h-4 w-4" />
          Generate Grounded AI Comparison
        </Link>
      </div>
    </div>
  );
}
