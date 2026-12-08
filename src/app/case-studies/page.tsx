"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Filter, MapPin, Search, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CASE_STUDIES } from "@/data/case-studies";
import { PPT_BENCHMARK_CASES } from "@/data/ppt-framework";
import { SOURCE_MAP } from "@/data/sources";
import { useTelemetry } from "@/components/providers/TelemetryProvider";
import type { EthicalTheme, EvidenceTier, InterventionType } from "@/types/urban-zone";

const THEME_LABELS: Record<EthicalTheme, string> = {
  distributional_fairness: "Distributional Fairness",
  disability_accessibility: "Disability & Access",
  privacy_surveillance: "Privacy & Surveillance",
  affordability_livelihoods: "Affordability & Livelihoods",
  public_participation: "Public Participation",
  traffic_displacement: "Traffic Displacement",
  child_health_safety: "Child Health & Safety",
};

export default function CaseStudiesLibraryPage() {
  const { telemetry } = useTelemetry();
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<InterventionType | "all">("all");
  const [themeFilter, setThemeFilter] = useState<EthicalTheme | "all">("all");
  const [evidenceFilter, setEvidenceFilter] = useState<EvidenceTier | "all">("all");

  const countries = useMemo(
    () => Array.from(new Set(CASE_STUDIES.map((c) => c.country))),
    []
  );
  const interventionTypes = useMemo(
    () => Array.from(new Set(CASE_STUDIES.map((c) => c.interventionType))),
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CASE_STUDIES.filter((cs) => {
      if (countryFilter !== "all" && cs.country !== countryFilter) return false;
      if (typeFilter !== "all" && cs.interventionType !== typeFilter) return false;
      if (themeFilter !== "all" && !cs.ethicalThemes.includes(themeFilter)) return false;
      if (evidenceFilter !== "all" && cs.evidenceTier !== evidenceFilter) return false;
      if (!q) return true;
      return (
        cs.city.toLowerCase().includes(q) ||
        cs.country.toLowerCase().includes(q) ||
        cs.policyName.toLowerCase().includes(q) ||
        cs.summary.toLowerCase().includes(q)
      );
    });
  }, [search, countryFilter, typeFilter, themeFilter, evidenceFilter]);

  const resetFilters = () => {
    setSearch("");
    setCountryFilter("all");
    setTypeFilter("all");
    setThemeFilter("all");
    setEvidenceFilter("all");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="URBAN ZONES / TAMIL NADU CASE STUDIES"
        title="Tamil Nadu Urban Zone Case Studies"
        subtitle="Verified Smart City NMT plazas, temple-precinct pedestrianisation, and electric transit initiatives across 6 Tamil Nadu cities."
        icon={<MapPin className="h-5 w-5" />}
        ctaLabel="Compare Cities Side-by-Side"
        ctaHref="/compare"
      />

      {/* Search & Multi-Facet Filter Bar */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          <div className="md:col-span-2">
            <label htmlFor="cs-search" className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Search Library
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                id="cs-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="City, policy name, or keyword..."
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-800"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cs-country" className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Country
            </label>
            <select
              id="cs-country"
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800"
            >
              <option value="all">All Countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cs-type" className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Policy Type
            </label>
            <select
              id="cs-type"
              value={typeFilter}
              onChange={(e) =>
                setTypeFilter(e.target.value as InterventionType | "all")
              }
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800"
            >
              <option value="all">All Policy Types</option>
              {interventionTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cs-theme" className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Ethical Theme
            </label>
            <select
              id="cs-theme"
              value={themeFilter}
              onChange={(e) =>
                setThemeFilter(e.target.value as EthicalTheme | "all")
              }
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800"
            >
              <option value="all">All Ethical Themes</option>
              {(Object.keys(THEME_LABELS) as EthicalTheme[]).map((k) => (
                <option key={k} value={k}>
                  {THEME_LABELS[k]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-slate-400" />
            <span>Evidence Availability:</span>
            {(["all", "high", "moderate", "emerging"] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setEvidenceFilter(tier)}
                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold capitalize ${
                  evidenceFilter === tier
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {tier}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span>
              Showing <strong>{filtered.length}</strong> of {CASE_STUDIES.length} case studies
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-emerald-600 hover:underline"
            >
              Reset filters
            </button>
          </div>
        </div>
      </section>

      {/* Case Study Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-800">
            No case studies match the selected filter combination.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((cs) => {
            const tel = telemetry?.cities.find((c) => c.citySlug === cs.slug);
            return (
              <article
                key={cs.slug}
                className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        {cs.country} · {cs.code}
                      </span>
                      <h2 className="mt-0.5 text-lg font-bold text-slate-900">
                        {cs.city}
                      </h2>
                    </div>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {cs.interventionType}
                    </span>
                  </div>

                  <div className="mt-1 text-xs font-semibold text-teal-700">
                    {cs.policyName}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {cs.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cs.ethicalThemes.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                      >
                        {THEME_LABELS[t]}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      Evidence: <strong className="capitalize">{cs.evidenceTier}</strong>
                    </span>
                    <span>
                      NO₂:{" "}
                      <strong className="text-slate-800">
                        {tel?.latest.nitrogen_dioxide != null
                          ? `${tel.latest.nitrogen_dioxide} µg/m³`
                          : "—"}
                      </strong>
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">
                      Verified {cs.lastVerifiedDate}
                    </span>
                    <Link
                      href={`/case-studies/${cs.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                      Inspect Case Study
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Global & National Literature Benchmark Cases from UBA2806 Study */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Literature Review: Global &amp; National Benchmark Cases (UBA2806)
            </h2>
            <p className="text-xs text-slate-500">
              Comparative evidence reviewed alongside Tamil Nadu&apos;s live corridors—covering London ULEZ, Stockholm trial &amp; referendum, Madrid Central/360 annulment lesson, Oslo parking reallocation, Delhi Odd-Even (2016), and Bengaluru Church Street / Raahgiri.
            </p>
          </div>
          <Link
            href="/ezdf"
            className="text-xs font-semibold text-emerald-600 hover:underline"
          >
            Inspect EZDF &amp; MCDA Policy Lab →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PPT_BENCHMARK_CASES.map((b) => {
            const src = SOURCE_MAP[b.sourceId];
            return (
              <div
                key={b.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">{b.city}</span>
                    <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      {b.country}
                    </span>
                  </div>
                  <div className="mt-1 font-semibold text-teal-700">
                    {b.instrument}
                  </div>
                  <p className="mt-2 leading-relaxed text-slate-600">
                    {b.schemeDetails}
                  </p>
                  <p className="mt-2 text-slate-700">
                    <strong>Outcome:</strong> {b.reportedOutcome}
                  </p>
                  <p className="mt-1.5 text-emerald-800">
                    <strong>Lesson:</strong> {b.lesson}
                  </p>
                </div>
                {src && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
                  >
                    Source: {src.publisher}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
