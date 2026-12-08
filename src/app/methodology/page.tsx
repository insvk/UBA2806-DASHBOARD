"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Flag,
  Search,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { SOURCE_REGISTRY } from "@/data/sources";

export default function MethodologySourcesPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  // Issue / Correction Form state
  const [targetSection, setTargetSection] = useState("");
  const [issueType, setIssueType] = useState("data_correction");
  const [description, setDescription] = useState("");
  const [suggestedSourceUrl, setSuggestedSourceUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const filteredSources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOURCE_REGISTRY.filter((s) => {
      if (typeFilter !== "all" && s.sourceType !== typeFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.publisher.toLowerCase().includes(q) ||
        s.relevantClaims.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [query, typeFilter]);

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitFeedback(null);
    try {
      const res = await fetch("/api/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetSection,
          issueType,
          description,
          suggestedSourceUrl,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitFeedback({
          ok: false,
          message: json.error || "Validation error submitting report.",
        });
      } else {
        setSubmitFeedback({ ok: true, message: json.message });
        setTargetSection("");
        setDescription("");
        setSuggestedSourceUrl("");
      }
    } catch {
      setSubmitFeedback({
        ok: false,
        message: "Network error submitting correction report.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="RESEARCH & CLOUD / METHODOLOGY & SOURCES"
        title="Methodology, Provenance & Source Registry"
        subtitle="How case studies and indicators were selected, how data quality is classified, and how to report corrections."
        icon={<FileCheck2 className="h-5 w-5" />}
        ctaLabel="Report a Correction"
        ctaHref="#report-issue"
      />

      {/* Selection & Data Quality Taxonomy */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed">
          <h2 className="text-base font-bold text-slate-900">
            Case-Study &amp; Metric Selection Criteria
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-700">
            <li>
              <strong>Typological Diversity:</strong> Covers cordon ULEZ pricing (London), label-based LEZ (Madrid), physical 3x3 superblocks (Barcelona), parking-removal livability (Oslo), sector circulation topology (Ghent), and child-focused school street closures (Paris).
            </li>
            <li>
              <strong>Source Hierarchy:</strong> Prioritizes primary municipal evaluations (TfL, Stad Gent, Oslo Kommune, Ajuntament de Barcelona, Airparif) and peer-reviewed studies (ISGlobal, BCNUEJ) over secondary commentary.
            </li>
            <li>
              <strong>Causal Honesty:</strong> Separates modelled counterfactual claims from raw ambient readings and documents meteorological dispersion and fleet-turnover confounders.
            </li>
            <li>
              <strong>Coverage Gaps:</strong> Real-time hourly telemetry uses Open-Meteo Copernicus CAMS surface-grid models (~10 m urban background) rather than kerbside roadside sensors unless an optional OpenAQ v3 key is configured.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs">
          <h2 className="text-base font-bold text-slate-900">
            Data-Quality Status Taxonomy
          </h2>
          <p className="mt-1 text-slate-500">
            Every metric displayed on the platform carries one of six explicit provenance labels:
          </p>
          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <DataQualityBadge status="verified" />
              <span className="flex-1 text-slate-600">
                Published in official city/agency reports or peer-reviewed literature.
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <DataQualityBadge status="provisional" />
              <span className="flex-1 text-slate-600">
                Live operational feed or CAMS surface model awaiting post-hoc audit.
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <DataQualityBadge status="estimated" />
              <span className="flex-1 text-slate-600">
                Scenario or Health Impact Assessment (HIA) projection (e.g., ISGlobal 503-superblock model).
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <DataQualityBadge status="sample" />
              <span className="flex-1 text-slate-600">
                Static illustrative baseline shown ONLY when live upstream APIs fail.
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <DataQualityBadge status="stale" />
              <span className="flex-1 text-slate-600">
                Cached observation older than the expected refresh window.
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <DataQualityBadge status="unavailable" />
              <span className="flex-1 text-slate-600">
                No reliable dataset exists—never silently replaced with zero.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Bibliography / Source Registry */}
      <section
        id="sources"
        className="rounded-xl border border-slate-200/90 bg-white p-5"
      >
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Verified Source Registry ({filteredSources.length})
            </h2>
            <p className="text-xs text-slate-500">
              Searchable bibliography linking claims to official documents and open-data APIs
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search publisher, title, claim..."
                aria-label="Search source registry"
                className="rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-3 text-xs text-slate-800"
              />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="Filter by source type"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800"
            >
              <option value="all">All Source Types</option>
              <option value="official_city">Official City / Authority</option>
              <option value="peer_reviewed">Peer-Reviewed</option>
              <option value="research_institute">Research Institute</option>
              <option value="international_org">International Org (WHO)</option>
              <option value="open_data_api">Open-Data API</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredSources.map((src) => (
            <div key={src.id} className="py-4 text-xs">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {src.title}
                  </h3>
                  <div className="mt-0.5 text-slate-500">
                    {src.publisher} · Published: <strong>{src.publishedDate}</strong> · Accessed:{" "}
                    {src.accessedDate} · ID: <code className="font-mono">{src.id}</code>
                  </div>
                </div>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 hover:bg-emerald-100"
                >
                  Verify URL <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
                {src.relevantClaims.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Report a Correction / Issue */}
      <section
        id="report-issue"
        className="rounded-xl border border-slate-200/90 bg-white p-5"
      >
        <div className="flex items-center gap-2">
          <Flag className="h-4 w-4 text-emerald-600" />
          <h2 className="text-base font-bold text-slate-900">
            Report a Data Correction or Missing Citation
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Found an outdated policy milestone, broken citation link, or accessibility barrier? Submit a structured correction log.
        </p>

        <form onSubmit={handleReportSubmit} className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="issue-section"
              className="mb-1 block text-[11px] font-semibold uppercase text-slate-500"
            >
              Target City or Page Section
            </label>
            <input
              id="issue-section"
              type="text"
              required
              minLength={2}
              value={targetSection}
              onChange={(e) => setTargetSection(e.target.value)}
              placeholder="e.g., Madrid 360 Timeline or Live Map"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div>
            <label
              htmlFor="issue-type"
              className="mb-1 block text-[11px] font-semibold uppercase text-slate-500"
            >
              Report Category
            </label>
            <select
              id="issue-type"
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
            >
              <option value="data_correction">Data or Date Correction</option>
              <option value="missing_citation">Missing / Better Citation</option>
              <option value="ethical_gap">Ethical Perspective Gap</option>
              <option value="accessibility_bug">Accessibility / UI Issue</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="issue-desc"
              className="mb-1 block text-[11px] font-semibold uppercase text-slate-500"
            >
              Details (min 10 characters)
            </label>
            <textarea
              id="issue-desc"
              rows={3}
              required
              minLength={10}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the discrepancy or suggested improvement..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div>
            <label
              htmlFor="issue-url"
              className="mb-1 block text-[11px] font-semibold uppercase text-slate-500"
            >
              Supporting Source URL (Optional)
            </label>
            <input
              id="issue-url"
              type="url"
              value={suggestedSourceUrl}
              onChange={(e) => setSuggestedSourceUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
            />
          </div>

          <div className="flex items-end justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {submitting ? "Submitting..." : "Submit Correction Report"}
            </button>
          </div>
        </form>

        {submitFeedback && (
          <div
            className={`mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${
              submitFeedback.ok
                ? "bg-emerald-50 text-emerald-800"
                : "bg-rose-50 text-rose-800"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{submitFeedback.message}</span>
          </div>
        )}
      </section>
    </div>
  );
}
