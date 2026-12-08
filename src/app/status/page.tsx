"use client";

import React from "react";
import { CheckCircle2, Cloud, RefreshCw, Server } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useTelemetry } from "@/components/providers/TelemetryProvider";
import { cn, formatUtcShort } from "@/lib/utils";

export default function CloudStatusPage() {
  const { health, telemetry, loading, refreshAll, realtimeState } =
    useTelemetry();

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="RESEARCH & CLOUD / API & CLOUD STATUS"
        title="Cloud Free-Tier & API Health"
        subtitle="Live diagnostic status for Open-Meteo telemetry, Supabase Cloud PostgreSQL/Realtime, AI Research Engine, and Vercel deployment readiness."
        icon={<Server className="h-5 w-5" />}
        ctaLabel="Run Health & Feed Check"
        onCtaClick={() => void refreshAll(true)}
      />

      {/* Service Grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {(health?.services ?? []).map((svc) => {
          const isOnline = svc.status === "online" || svc.status === "configured";
          const isFallback = svc.status === "fallback";
          return (
            <div
              key={svc.id}
              className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {svc.category}
                  </div>
                  <h2 className="mt-1 text-sm font-bold text-slate-900">
                    {svc.name}
                  </h2>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase",
                    isOnline
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : isFallback
                      ? "border-amber-200 bg-amber-50 text-amber-800"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      isOnline
                        ? "bg-emerald-500"
                        : isFallback
                        ? "bg-amber-500"
                        : "bg-slate-400"
                    )}
                  />
                  {svc.status}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {svc.detail}
              </p>
              {svc.latencyMs !== undefined && (
                <div className="mt-2 text-[11px] font-mono text-slate-400">
                  Response time: {svc.latencyMs} ms
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Realtime & Sync Summary */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Cloud Synchronization &amp; Free-Tier Stack
            </h2>
            <p className="text-xs text-slate-500">
              Last checked: {formatUtcShort(health?.checkedAt)} · Telemetry sync:{" "}
              {formatUtcShort(telemetry?.retrievedAt)} · Supabase Realtime:{" "}
              <strong className="uppercase">{realtimeState}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => void refreshAll(true)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
            Re-probe Upstreams
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-xs">
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Cloud className="h-4 w-4 text-emerald-600" />
              Vercel Hobby (Free Tier)
            </div>
            <p className="mt-1.5 text-slate-600">
              Hosts Next.js App Router frontend and serverless API routes (`/api/telemetry`, `/api/ai`, `/api/assessments`, `/api/issues`, `/api/health`) with security headers via `vercel.json`.
            </p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Supabase Free Tier
            </div>
            <p className="mt-1.5 text-slate-600">
              PostgreSQL 14-table schema with Row-Level Security (`supabase/migrations/001_initial_schema.sql`) and Realtime channels. Falls back transparently to browser storage when unconfigured.
            </p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <Server className="h-4 w-4 text-emerald-600" />
              GitHub Actions CI + Gemini Free Tier
            </div>
            <p className="mt-1.5 text-slate-600">
              Automated CI pipeline runs TypeScript check, ESLint, Vitest unit tests, and production build. Optional `GEMINI_API_KEY` powers grounded RAG synthesis without exposing secrets to the browser.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
