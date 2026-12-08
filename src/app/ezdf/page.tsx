"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Gavel,
  Layers,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  ENGINEERING_GAPS_AND_CONTRIBUTIONS,
  INDIAN_LEGAL_FRAMEWORK,
  MCDA_CRITERIA,
  MCDA_POLICY_OPTIONS,
  PHASED_HYBRID_ROADMAP,
} from "@/data/ppt-framework";

type CriteriaKey = (typeof MCDA_CRITERIA)[number]["key"];

const INITIAL_WEIGHTS: Record<CriteriaKey, number> = {
  airQuality: 25,
  equityAccess: 25,
  economicLivelihood: 20,
  legalPrivacy: 15,
  feasibility: 15,
};

export default function EzdfFrameworkPage() {
  const [weights, setWeights] =
    useState<Record<CriteriaKey, number>>(INITIAL_WEIGHTS);
  const [scores, setScores] = useState<
    Record<"A" | "B" | "C", Record<CriteriaKey, number>>
  >({
    A: { ...MCDA_POLICY_OPTIONS[0].defaultScores },
    B: { ...MCDA_POLICY_OPTIONS[1].defaultScores },
    C: { ...MCDA_POLICY_OPTIONS[2].defaultScores },
  });

  const totalWeight = useMemo(
    () => Object.values(weights).reduce((a, b) => a + b, 0),
    [weights]
  );

  const weightedTotals = useMemo(() => {
    const out: Record<"A" | "B" | "C", number> = { A: 0, B: 0, C: 0 };
    const denom = totalWeight > 0 ? totalWeight : 100;
    for (const optId of ["A", "B", "C"] as const) {
      let sum = 0;
      for (const crit of MCDA_CRITERIA) {
        sum += scores[optId][crit.key] * (weights[crit.key] / denom);
      }
      out[optId] = Number(sum.toFixed(2));
    }
    return out;
  }, [scores, weights, totalWeight]);

  const bestOption = useMemo(() => {
    const entries = (Object.entries(weightedTotals) as Array<["A" | "B" | "C", number]>).sort(
      (a, b) => b[1] - a[1]
    );
    return entries[0][0];
  }, [weightedTotals]);

  const resetMcda = () => {
    setWeights(INITIAL_WEIGHTS);
    setScores({
      A: { ...MCDA_POLICY_OPTIONS[0].defaultScores },
      B: { ...MCDA_POLICY_OPTIONS[1].defaultScores },
      C: { ...MCDA_POLICY_OPTIONS[2].defaultScores },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="INTELLIGENCE / EZDF, LEGAL FRAMEWORK & MCDA"
        title="Ethical Zone Design Framework (EZDF) & Policy Lab"
        subtitle="Proposed contribution for UBA2806: Indian legal foundations, 5 EZDF principles, Stakeholder-Impact Matrix, Multi-Criteria Evaluation, and Phased Hybrid Model."
        icon={<ShieldCheck className="h-5 w-5" />}
        ctaLabel="Open 10-Dimension Worksheet"
        ctaHref="/framework"
      />

      {/* Research & Engineering Gaps */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <h2 className="text-base font-bold text-slate-900">
            Identified Research &amp; Engineering Gaps
          </h2>
        </div>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_GAPS_AND_CONTRIBUTIONS.gaps.map((gap, i) => (
            <div
              key={i}
              className="rounded-lg border border-amber-200/70 bg-amber-50/40 p-3.5 text-xs leading-relaxed text-slate-700"
            >
              <span className="font-bold text-amber-800">Gap {i + 1}: </span>
              {gap}
            </div>
          ))}
        </div>
      </section>

      {/* 5 EZDF Principles & 4-Stage EIA Checklist */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">
              Ethical Zone Design Framework (EZDF): 5 Core Principles
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            {ENGINEERING_GAPS_AND_CONTRIBUTIONS.ezdfPrinciples.map((p) => (
              <div
                key={p.number}
                className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5 text-xs"
              >
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[11px] text-white">
                    {p.number}
                  </span>
                  {p.title}
                </div>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-5 lg:col-span-5">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-teal-600" />
            <h2 className="text-base font-bold text-slate-900">
              Ethical Impact Assessment (EIA) Lifecycle Checklist
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Embedded across every engineering stage rather than applied post-hoc:
          </p>
          <div className="mt-4 space-y-3">
            {ENGINEERING_GAPS_AND_CONTRIBUTIONS.eiaStages.map((s) => (
              <div
                key={s.stage}
                className="rounded-lg border border-teal-200/70 bg-teal-50/40 p-3.5 text-xs"
              >
                <div className="font-bold uppercase tracking-wider text-teal-800">
                  Stage: {s.stage}
                </div>
                <p className="mt-1 text-slate-700">{s.checklist}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Indian Legal & Policy Framework */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="flex items-center gap-2">
          <Gavel className="h-4 w-4 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900">
            Indian Legal, Constitutional &amp; Professional Ethics Foundation
          </h2>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          {INDIAN_LEGAL_FRAMEWORK.map((law) => (
            <div
              key={law.id}
              className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-xs"
            >
              <div className="font-bold text-slate-900">{law.title}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-emerald-700">
                {law.authority}
              </div>
              <p className="mt-2 leading-relaxed text-slate-600">{law.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stakeholder-Impact Matrix */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <Users className="h-4 w-4 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900">
            Stakeholder-Impact &amp; Mitigation Matrix
          </h2>
        </div>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Stakeholder Group</th>
                <th className="px-4 py-3">Potential Gain</th>
                <th className="px-4 py-3">Potential Burden</th>
                <th className="px-4 py-3">Required Engineering Mitigation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 leading-relaxed text-slate-700">
              {ENGINEERING_GAPS_AND_CONTRIBUTIONS.stakeholderMatrix.map((row) => (
                <tr key={row.group}>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {row.group}
                  </td>
                  <td className="px-4 py-3 text-emerald-800">
                    {row.potentialGain}
                  </td>
                  <td className="px-4 py-3 text-rose-800">
                    {row.potentialBurden}
                  </td>
                  <td className="px-4 py-3">{row.mitigation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Multi-Criteria Evaluation (MCDA) of Three Policy Options */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-emerald-600" />
              <h2 className="text-base font-bold text-slate-900">
                Multi-Criteria Evaluation (MCDA) of Three Policy Options
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Weighted-sum analysis (scores 1 to 5, 5 = best). Adjust scores or criterion weights interactively, or reset to UBA2806 baseline.
            </p>
          </div>
          <button
            type="button"
            onClick={resetMcda}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to PPT Baseline
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[740px] text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Criterion (Weight %)</th>
                {MCDA_POLICY_OPTIONS.map((opt) => (
                  <th key={opt.id} className="px-4 py-3 text-slate-900">
                    {opt.name}
                    {bestOption === opt.id && (
                      <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        <Award className="h-3 w-3" /> Top Ranked
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MCDA_CRITERIA.map((crit) => (
                <tr key={crit.key}>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">
                      {crit.label}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                      <span>Weight:</span>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        aria-label={`Weight for ${crit.label}`}
                        value={weights[crit.key]}
                        onChange={(e) =>
                          setWeights((prev) => ({
                            ...prev,
                            [crit.key]: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                        className="w-14 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-slate-900"
                      />
                      <span>%</span>
                    </div>
                  </td>

                  {(["A", "B", "C"] as const).map((optId) => (
                    <td key={optId} className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            key={val}
                            type="button"
                            onClick={() =>
                              setScores((prev) => ({
                                ...prev,
                                [optId]: { ...prev[optId], [crit.key]: val },
                              }))
                            }
                            aria-label={`${optId} ${crit.label} score ${val}`}
                            className={`h-7 w-7 rounded text-xs font-bold ${
                              scores[optId][crit.key] === val
                                ? "bg-emerald-600 text-white"
                                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                          >
                            {val}
                          </button>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t-2 border-slate-200 bg-slate-50 font-bold">
              <tr>
                <td className="px-4 py-3 text-slate-700">
                  Weighted Score (out of 5.00) · Total weight: {totalWeight}%
                </td>
                {(["A", "B", "C"] as const).map((optId) => (
                  <td
                    key={optId}
                    className={`px-4 py-3 text-lg tabular-nums ${
                      bestOption === optId
                        ? "text-emerald-700"
                        : "text-slate-900"
                    }`}
                  >
                    {weightedTotals[optId].toFixed(2)}
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>

        <p className="mt-3 text-[11px] text-slate-500">
          <strong>Methodology &amp; Limitation:</strong> Weighted-sum multi-criteria analysis reflecting EZDF&apos;s emphasis on health (25%) and equity (25%). Baseline scores (Option A = 3.25, Option B = 3.35, Option C = 4.10) represent structured academic judgement from reviewed cases; validate locally with commuter surveys and CAAQMS monitoring data.
        </p>
      </section>

      {/* Recommended Phased Hybrid Model */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900">
            Recommended Solution: Phased Hybrid Model (LEZ → Car-Free Core)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PHASED_HYBRID_ROADMAP.phases.map((ph) => (
            <div
              key={ph.phase}
              className="rounded-xl border border-emerald-200/70 bg-emerald-50/30 p-4 text-xs"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                {ph.phase}
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                {ph.title}
              </div>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-slate-700">
                {ph.actions.map((a, idx) => (
                  <li key={idx}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
            <div className="font-bold text-emerald-900">Merits</div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
              {PHASED_HYBRID_ROADMAP.merits.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-rose-200 bg-rose-50/50 p-4">
            <div className="font-bold text-rose-900">Limitations</div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
              {PHASED_HYBRID_ROADMAP.limitations.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
