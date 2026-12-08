"use client";

import React, { useMemo, useState } from "react";
import { BookOpen, GitBranch, Search, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  ENGINEERING_LIFECYCLE,
  ETHICAL_DECISION_SEQUENCE,
  GLOSSARY_TERMS,
  ZONE_TYPOLOGY,
} from "@/data/framework";

export default function LearnPage() {
  const [glossaryQuery, setGlossaryQuery] = useState("");

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="URBAN ZONES / LEARN THE CHALLENGE"
        title="Learn: Urban Mobility, Emissions & Ethics"
        subtitle="Understand how car-free zones, pedestrian-priority streets, LEZs, and ULEZs work—and why ethical engineering determines whether they succeed fairly."
        icon={<BookOpen className="h-5 w-5" />}
        ctaLabel="Open Ethical Framework"
        ctaHref="/framework"
      />

      {/* Core Framing */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <h2 className="text-base font-bold text-slate-900">
          Why Car-Free &amp; Low-Emission Zones Are an Ethical Engineering Problem
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          Road transport drives urban nitrogen dioxide (NO₂), exhaust and non-exhaust particulate matter (PM2.5/PM10), noise stress, and disproportionate street-space allocation. Yet restricting vehicle access is never purely technical: pricing or closing streets touches livelihoods, disability access, shift-worker mobility, small-business logistics, and digital privacy. Responsible engineering refuses simplistic slogans—neither treating every restriction as automatically ethical nor treating every restriction as inherently harmful—and instead evaluates <strong>who benefits, who pays, and who gets to decide</strong>.
        </p>
      </section>

      {/* Policy Typology Comparison */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <h2 className="mb-3 text-base font-bold text-slate-900">
          Zone Typology: Access Rules, Enforcement &amp; Trade-Offs
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[700px] text-left text-xs">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Zone Approach</th>
                <th className="px-4 py-3">Access Rules</th>
                <th className="px-4 py-3">Typical Enforcement</th>
                <th className="px-4 py-3">Primary Strengths</th>
                <th className="px-4 py-3">Key Equity &amp; Design Risks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 leading-relaxed text-slate-700">
              {ZONE_TYPOLOGY.map((row) => (
                <tr key={row.type}>
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {row.type}
                  </td>
                  <td className="px-4 py-3">{row.accessRule}</td>
                  <td className="px-4 py-3">{row.enforcement}</td>
                  <td className="px-4 py-3 text-emerald-800">{row.strengths}</td>
                  <td className="px-4 py-3 text-rose-800">{row.risks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8-Stage Engineering Lifecycle */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="mb-4 flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900">
            The 8-Stage Urban Zone Engineering Lifecycle
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ENGINEERING_LIFECYCLE.map((step) => (
            <div
              key={step.stage}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                  {step.stage}
                </span>
                <span className="text-sm font-bold text-slate-900">
                  {step.name}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10-Step Ethical Decision-Making Sequence */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="mb-3 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-teal-600" />
          <h2 className="text-base font-bold text-slate-900">
            10-Step Ethical Decision-Making Sequence
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          {ETHICAL_DECISION_SEQUENCE.map((step, i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700"
            >
              {step}
            </div>
          ))}
        </div>
      </section>

      {/* Searchable Glossary */}
      <section
        id="glossary"
        className="rounded-xl border border-slate-200/90 bg-white p-5"
      >
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Technical &amp; Ethical Glossary
            </h2>
            <p className="text-xs text-slate-500">
              Key pollutant, enforcement, and environmental-justice terms explained plainly
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder="Filter glossary..."
              aria-label="Filter glossary terms"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filteredGlossary.map((g) => (
            <div
              key={g.term}
              className="rounded-lg border border-slate-200 bg-slate-50/40 p-3.5"
            >
              <div className="text-xs font-bold text-slate-900">{g.term}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {g.definition}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
