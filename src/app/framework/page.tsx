"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Download,
  Printer,
  Save,
  Scale,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ETHICAL_DIMENSIONS } from "@/data/framework";
import { CASE_STUDIES } from "@/data/case-studies";
import { assessmentToCsv } from "@/lib/utils";
import type {
  AssessmentDimensionScore,
  EthicalAssessmentRecord,
} from "@/types/urban-zone";

const LOCAL_STORAGE_KEY = "uba2806_ethical_assessments_v1";

function defaultScores(): AssessmentDimensionScore[] {
  return ETHICAL_DIMENSIONS.map((d) => ({
    dimensionId: d.id,
    score: 3,
    confidence: "medium",
    note: "",
  }));
}

function FrameworkContent() {
  const searchParams = useSearchParams();
  const initialCity = searchParams.get("city") ?? "chennai";

  const [activeTab, setActiveTab] = useState<"worksheet" | "guide">(
    "worksheet"
  );
  const [expandedDim, setExpandedDim] = useState<string>(
    ETHICAL_DIMENSIONS[0].id
  );

  const [title, setTitle] = useState("Urban Zone Ethical Evaluation");
  const [citySlug, setCitySlug] = useState<string>(initialCity);
  const [assessorLabel, setAssessorLabel] = useState("Student / Researcher");
  const [policyContext, setPolicyContext] = useState(
    "Structured assessment of access rules, exemptions, transit alternatives, and privacy safeguards."
  );
  const [scores, setScores] = useState<AssessmentDimensionScore[]>(defaultScores);

  const [savedList, setSavedList] = useState<EthicalAssessmentRecord[]>([]);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as EthicalAssessmentRecord[];
        setSavedList(parsed);
      }
    } catch {
      // ignore invalid storage
    }

    // Also pull public cloud assessments if Supabase is configured
    fetch("/api/assessments")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.storage === "supabase" && Array.isArray(data.assessments)) {
          const cloudRecords: EthicalAssessmentRecord[] = data.assessments.map(
            (row: {
              id: string;
              title: string;
              city_id: string | null;
              policy_context: string;
              assessor_label: string;
              overall_average: number;
              created_at: string;
              assessment_scores?: Array<{
                dimension_id: string;
                score: number;
                confidence: "low" | "medium" | "high";
              }>;
              assessment_notes?: Array<{
                dimension_id: string;
                note: string;
              }>;
            }) => ({
              id: row.id,
              title: row.title,
              citySlug: row.city_id ?? "hypothetical",
              policyContext: row.policy_context,
              assessorLabel: row.assessor_label,
              overallAverage: Number(row.overall_average ?? 3),
              createdAt: row.created_at,
              storageMode: "supabase",
              scores: ETHICAL_DIMENSIONS.map((d) => {
                const sc = row.assessment_scores?.find(
                  (s) => s.dimension_id === d.id
                );
                const nt = row.assessment_notes?.find(
                  (n) => n.dimension_id === d.id
                );
                return {
                  dimensionId: d.id,
                  score: sc?.score ?? 3,
                  confidence: sc?.confidence ?? "medium",
                  note: nt?.note ?? "",
                };
              }),
            })
          );
          if (cloudRecords.length > 0) {
            setSavedList((prev) => {
              const ids = new Set(cloudRecords.map((c) => c.id));
              return [...cloudRecords, ...prev.filter((p) => !ids.has(p.id))];
            });
          }
        }
      })
      .catch(() => {});
  }, []);

  const overallAverage = useMemo(() => {
    const sum = scores.reduce((acc, s) => acc + s.score, 0);
    return Number((sum / scores.length).toFixed(2));
  }, [scores]);

  const updateDimension = (
    dimensionId: string,
    patch: Partial<AssessmentDimensionScore>
  ) => {
    setScores((prev) =>
      prev.map((s) =>
        s.dimensionId === dimensionId ? { ...s, ...patch } : s
      )
    );
  };

  const buildCurrentRecord = (
    storageMode: "supabase" | "local",
    id?: string
  ): EthicalAssessmentRecord => ({
    id: id ?? `local-${Date.now()}`,
    title: title.trim() || "Untitled Ethical Assessment",
    citySlug,
    policyContext,
    assessorLabel: assessorLabel.trim() || "Researcher",
    scores,
    overallAverage,
    createdAt: new Date().toISOString(),
    storageMode,
  });

  const handleSave = async () => {
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch("/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim() || "Urban Zone Ethical Evaluation",
          citySlug,
          policyContext,
          assessorLabel,
          scores,
        }),
      });
      const json = await res.json();
      const isCloud = Boolean(res.ok && json.savedToCloud);
      const record = buildCurrentRecord(
        isCloud ? "supabase" : "local",
        json.id
      );

      setSavedList((prev) => {
        const next = [record, ...prev].slice(0, 20);
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota
        }
        return next;
      });

      setSaveMessage(
        isCloud
          ? "Saved to Supabase Cloud PostgreSQL and local workspace."
          : "Saved locally in browser storage (Supabase optional for multi-user cloud sync)."
      );
    } catch {
      const record = buildCurrentRecord("local");
      setSavedList((prev) => {
        const next = [record, ...prev].slice(0, 20);
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
      setSaveMessage("Saved locally in browser storage.");
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    const csv = assessmentToCsv(buildCurrentRecord("local"));
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `uba2806-ethical-assessment-${citySlug}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadRecord = (rec: EthicalAssessmentRecord) => {
    setTitle(rec.title);
    setCitySlug(rec.citySlug);
    setAssessorLabel(rec.assessorLabel);
    setPolicyContext(rec.policyContext);
    setScores(rec.scores);
    setSaveMessage(`Loaded "${rec.title}" into worksheet.`);
  };

  const deleteLocalRecord = (id: string) => {
    setSavedList((prev) => {
      const next = prev.filter((r) => r.id !== id);
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="INTELLIGENCE / ETHICAL ENGINEERING FRAMEWORK"
        title="10-Dimension Ethical Engineering Framework"
        subtitle="Evaluate urban car-free and low-emission policies across environmental effectiveness, justice, accessibility, privacy, and governance."
        icon={<Scale className="h-5 w-5" />}
        ctaLabel="Export CSV Worksheet"
        onCtaClick={handleExportCsv}
        rightExtra={
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / PDF
          </button>
        }
      />

      {/* Explicit Disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs text-amber-950">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <div>
          <strong>Structured Judgement Notice:</strong> Scores generated in this worksheet reflect a structured ethical judgement by the user—<strong>not a scientific certification, legal compliance audit, or city endorsement</strong>. Always record evidence gaps and confidence levels alongside numeric scores.
        </div>
      </div>

      {/* Tabs */}
      <div className="no-print flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("worksheet")}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            activeTab === "worksheet"
              ? "bg-emerald-600 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          Interactive Assessment Worksheet
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("guide")}
          className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
            activeTab === "guide"
              ? "bg-emerald-600 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          Full 10-Dimension Rubric &amp; Safeguards Guide
        </button>
      </div>

      {activeTab === "worksheet" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Worksheet Form */}
          <div className="space-y-5 lg:col-span-8">
            <section className="rounded-xl border border-slate-200/90 bg-white p-5">
              <h2 className="text-base font-bold text-slate-900">
                1. Assessment Scope &amp; Metadata
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ws-title"
                    className="mb-1 block text-[11px] font-semibold uppercase text-slate-500"
                  >
                    Assessment Title
                  </label>
                  <input
                    id="ws-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ws-city"
                    className="mb-1 block text-[11px] font-semibold uppercase text-slate-500"
                  >
                    Target City or Hypothetical Policy
                  </label>
                  <select
                    id="ws-city"
                    value={citySlug}
                    onChange={(e) => setCitySlug(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                  >
                    {CASE_STUDIES.map((cs) => (
                      <option key={cs.slug} value={cs.slug}>
                        {cs.city} — {cs.policyName}
                      </option>
                    ))}
                    <option value="hypothetical">
                      Hypothetical / Proposed City Zone
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="ws-assessor"
                    className="mb-1 block text-[11px] font-semibold uppercase text-slate-500"
                  >
                    Assessor / Team Label
                  </label>
                  <input
                    id="ws-assessor"
                    type="text"
                    value={assessorLabel}
                    onChange={(e) => setAssessorLabel(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ws-context"
                    className="mb-1 block text-[11px] font-semibold uppercase text-slate-500"
                  >
                    Policy Scenario Notes
                  </label>
                  <input
                    id="ws-context"
                    type="text"
                    value={policyContext}
                    onChange={(e) => setPolicyContext(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900"
                  />
                </div>
              </div>
            </section>

            {/* 10 Dimension Inputs */}
            <section className="space-y-3">
              {ETHICAL_DIMENSIONS.map((dim) => {
                const entry =
                  scores.find((s) => s.dimensionId === dim.id) ??
                  scores[0];
                return (
                  <div
                    key={dim.id}
                    id={dim.id}
                    className="rounded-xl border border-slate-200/90 bg-white p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="max-w-xl">
                        <div className="text-sm font-bold text-slate-900">
                          {dim.order}. {dim.title}
                        </div>
                        <p className="mt-1 text-xs text-slate-600">
                          {dim.summary}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <div
                          role="group"
                          aria-label={`Score for ${dim.title}`}
                          className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1"
                        >
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() =>
                                updateDimension(dim.id, { score: num })
                              }
                              aria-pressed={entry.score === num}
                              className={`h-7 w-7 rounded text-xs font-bold transition-colors ${
                                entry.score === num
                                  ? "bg-emerald-600 text-white"
                                  : "text-slate-600 hover:bg-white"
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>

                        <select
                          aria-label={`Confidence for ${dim.title}`}
                          value={entry.confidence}
                          onChange={(e) =>
                            updateDimension(dim.id, {
                              confidence: e.target.value as
                                | "low"
                                | "medium"
                                | "high",
                            })
                          }
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-[11px] font-semibold capitalize text-slate-700"
                        >
                          <option value="low">Low conf.</option>
                          <option value="medium">Med conf.</option>
                          <option value="high">High conf.</option>
                        </select>
                      </div>
                    </div>

                    <div className="mt-3">
                      <label
                        htmlFor={`note-${dim.id}`}
                        className="sr-only"
                      >
                        Notes for {dim.title}
                      </label>
                      <textarea
                        id={`note-${dim.id}`}
                        rows={2}
                        value={entry.note}
                        onChange={(e) =>
                          updateDimension(dim.id, { note: e.target.value })
                        }
                        placeholder={`Evidence & trade-off notes (e.g., ${dim.decisionQuestions[0]})`}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs text-slate-800 placeholder-slate-400"
                      />
                    </div>
                  </div>
                );
              })}
            </section>
          </div>

          {/* Right Summary & Saved Assessments */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="sticky top-20 space-y-5">
              <div className="rounded-xl border border-slate-200/90 bg-white p-5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Structured Rubric Summary
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-slate-900 tabular-nums">
                    {overallAverage.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-500">/ 5.00 mean</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500">
                  User-entered structured judgement across 10 ethical dimensions.
                </p>

                <div className="mt-4 space-y-2">
                  {ETHICAL_DIMENSIONS.map((d) => {
                    const s = scores.find((x) => x.dimensionId === d.id)?.score ?? 3;
                    return (
                      <div key={d.id} className="text-[11px]">
                        <div className="flex justify-between text-slate-600">
                          <span>{d.order}. {d.shortTitle}</span>
                          <span className="font-bold text-slate-900">{s}/5</span>
                        </div>
                        <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all"
                            style={{ width: `${(s / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="no-print mt-5 space-y-2">
                  <button
                    type="button"
                    onClick={() => void handleSave()}
                    disabled={saving}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {saving ? "Saving..." : "Save Assessment"}
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export as CSV
                  </button>
                </div>

                {saveMessage && (
                  <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-800">
                    {saveMessage}
                  </p>
                )}
              </div>

              {/* Saved History */}
              <div className="no-print rounded-xl border border-slate-200/90 bg-white p-5">
                <h3 className="text-sm font-bold text-slate-900">
                  Saved Assessments ({savedList.length})
                </h3>
                {savedList.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-500">
                    No saved worksheets yet. Click &ldquo;Save Assessment&rdquo; above to store one.
                  </p>
                ) : (
                  <ul className="mt-3 space-y-2">
                    {savedList.map((rec) => (
                      <li
                        key={rec.id}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-xs"
                      >
                        <button
                          type="button"
                          onClick={() => loadRecord(rec)}
                          className="min-w-0 text-left hover:text-emerald-700"
                        >
                          <div className="truncate font-semibold text-slate-900">
                            {rec.title}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {rec.citySlug} · Mean {rec.overallAverage.toFixed(2)} ·{" "}
                            {rec.storageMode === "supabase" ? "Cloud" : "Local"}
                          </div>
                        </button>
                        {rec.storageMode === "local" && (
                          <button
                            type="button"
                            onClick={() => deleteLocalRecord(rec.id)}
                            aria-label={`Delete ${rec.title}`}
                            className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </aside>
        </div>
      ) : (
        /* Full 10-Dimension Guide */
        <div className="space-y-3">
          {ETHICAL_DIMENSIONS.map((dim) => {
            const isOpen = expandedDim === dim.id;
            return (
              <div
                key={dim.id}
                className="overflow-hidden rounded-xl border border-slate-200/90 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setExpandedDim(isOpen ? "" : dim.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-slate-50"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {dim.order}. {dim.title}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {dim.summary}
                    </p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <div className="grid grid-cols-1 gap-4 border-t border-slate-100 bg-slate-50/40 p-5 md:grid-cols-2 lg:grid-cols-3 text-xs">
                    <div>
                      <div className="font-bold uppercase tracking-wider text-slate-500">
                        What to Evaluate
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
                        {dim.whatToEvaluate.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold uppercase tracking-wider text-slate-500">
                        Decision-Maker Questions
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
                        {dim.decisionQuestions.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold uppercase tracking-wider text-slate-500">
                        Evidence to Collect
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
                        {dim.evidenceToCollect.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold uppercase tracking-wider text-rose-600">
                        Common Failure Modes
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
                        {dim.failureModes.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold uppercase tracking-wider text-emerald-700">
                        Engineering Safeguards
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
                        {dim.engineeringSafeguards.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold uppercase tracking-wider text-teal-700">
                        Example Indicators
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700">
                        {dim.exampleIndicators.map((x, i) => (
                          <li key={i}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function EthicalFrameworkPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-xs text-slate-500">
          Loading Ethical Engineering Framework...
        </div>
      }
    >
      <FrameworkContent />
    </Suspense>
  );
}
