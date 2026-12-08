"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Compass,
  Database,
  Layers,
  MapPin,
  Scale,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/ui/PageHeader";
import { KpiCard } from "@/components/ui/KpiCard";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { useTelemetry } from "@/components/providers/TelemetryProvider";
import { CASE_STUDIES } from "@/data/case-studies";
import { ETHICAL_DIMENSIONS } from "@/data/framework";
import { SOURCE_REGISTRY } from "@/data/sources";
import { cn, formatUtcShort } from "@/lib/utils";
import type { TelemetryMetricKey } from "@/types/urban-zone";

const METRIC_LABELS: Record<
  TelemetryMetricKey,
  { name: string; unit: string; who24h?: number }
> = {
  nitrogen_dioxide: { name: "Nitrogen Dioxide (NO₂)", unit: "µg/m³", who24h: 25 },
  pm2_5: { name: "Fine Particulates (PM2.5)", unit: "µg/m³", who24h: 15 },
  pm10: { name: "Coarse Particulates (PM10)", unit: "µg/m³", who24h: 45 },
  ozone: { name: "Ozone (O₃)", unit: "µg/m³" },
  european_aqi: { name: "European AQI", unit: "index" },
};

export default function DashboardOverviewPage() {
  const { telemetry, health, loading } = useTelemetry();
  const [selectedMetric, setSelectedMetric] =
    useState<TelemetryMetricKey>("nitrogen_dioxide");
  const [selectedCitySlug, setSelectedCitySlug] = useState<string>("chennai");

  const activeCity = useMemo(
    () =>
      telemetry?.cities.find((c) => c.citySlug === selectedCitySlug) ??
      telemetry?.cities[0],
    [telemetry, selectedCitySlug]
  );

  const avgNo2 = useMemo(() => {
    if (!telemetry?.cities.length) return "—";
    const vals = telemetry.cities
      .map((c) => c.latest.nitrogen_dioxide)
      .filter((v): v is number => v !== null);
    if (!vals.length) return "—";
    return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
  }, [telemetry]);

  const totalObservations = useMemo(() => {
    if (!telemetry?.cities.length) return 0;
    return telemetry.cities.reduce((sum, c) => sum + c.hourly.length, 0);
  }, [telemetry]);

  const cityComparisonBars = useMemo(() => {
    if (!telemetry?.cities) return [];
    return telemetry.cities.map((c) => ({
      code: c.code,
      city: c.cityName,
      NO2: c.latest.nitrogen_dioxide ?? 0,
      PM25: c.latest.pm2_5 ?? 0,
    }));
  }, [telemetry]);

  const activeServicesCount = health?.activeCount ?? 0;
  const totalServicesCount = health?.totalCount ?? 5;
  const healthPct =
    totalServicesCount > 0
      ? Math.round((activeServicesCount / totalServicesCount) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="URBAN ZONE OPERATIONS / TAMIL NADU OVERVIEW"
        title="Tamil Nadu Ethical Urban Zones Overview"
        subtitle="100% real-time cloud air quality telemetry, Tamil Nadu case-study evidence, and ethical engineering evaluation across 6 cities."
        icon={<Compass className="h-5 w-5" />}
        ctaLabel="+ Ask AI Research"
        ctaHref="/ai"
      />

      {/* Top 4 KPI Cards — Strictly matched to template */}
      <section aria-label="Key platform indicators" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="VERIFIED TN CASE STUDIES"
          value={CASE_STUDIES.length}
          statusLabel="VERIFIED"
          helperText="Chennai · CBE · MDU · TRY · SLM · TTK"
          tone="emerald"
          icon={<MapPin className="h-4 w-4" />}
        />
        <KpiCard
          title="MEAN TN CITY GRID NO₂"
          value={avgNo2}
          unit="µg/m³"
          statusLabel={
            telemetry?.upstreamStatus === "live"
              ? "LIVE CAMS"
              : telemetry?.upstreamStatus === "unavailable"
              ? "UNAVAILABLE"
              : "LOADING"
          }
          helperText="WHO 24h: 25 · CPCB: 80 µg/m³"
          tone="rose"
          icon={<Wind className="h-4 w-4" />}
        />
        <KpiCard
          title="ETHICAL DIMENSIONS"
          value={ETHICAL_DIMENSIONS.length}
          statusLabel="FRAMEWORK READY"
          helperText="Interactive scoring rubric"
          tone="teal"
          icon={<Scale className="h-4 w-4" />}
        />
        <KpiCard
          title="CITED SOURCES"
          value={SOURCE_REGISTRY.length}
          statusLabel="PROVENANCE"
          helperText="Official & peer-reviewed"
          tone="amber"
          icon={<BookOpen className="h-4 w-4" />}
        />
      </section>

      {/* Row 1: Pollutant Chart (8 cols) + System & Cloud Health (4 cols) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Chart Card */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] lg:col-span-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Urban Air Quality Trend — {activeCity?.cityName ?? "Chennai"}
              </h2>
              <p className="text-xs text-slate-500">
                Last 24 hours ({METRIC_LABELS[selectedMetric].name}) ·{" "}
                {activeCity?.providerName ?? "Loading telemetry"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="overview-city-select" className="sr-only">
                Select city
              </label>
              <select
                id="overview-city-select"
                value={selectedCitySlug}
                onChange={(e) => setSelectedCitySlug(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
              >
                {CASE_STUDIES.map((cs) => (
                  <option key={cs.slug} value={cs.slug}>
                    {cs.city} ({cs.code})
                  </option>
                ))}
              </select>

              <label htmlFor="overview-metric-select" className="sr-only">
                Select pollutant metric
              </label>
              <select
                id="overview-metric-select"
                value={selectedMetric}
                onChange={(e) =>
                  setSelectedMetric(e.target.value as TelemetryMetricKey)
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700"
              >
                <option value="nitrogen_dioxide">NO₂ (µg/m³)</option>
                <option value="pm2_5">PM2.5 (µg/m³)</option>
                <option value="pm10">PM10 (µg/m³)</option>
                <option value="ozone">O₃ (µg/m³)</option>
                <option value="european_aqi">European AQI</option>
              </select>
            </div>
          </div>

          <div className="h-64 w-full">
            {loading && !activeCity ? (
              <div className="flex h-full items-center justify-center rounded-lg bg-slate-50 text-xs text-slate-400">
                Fetching Copernicus CAMS telemetry...
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={activeCity?.hourly ?? []}
                  margin={{ top: 8, right: 16, left: -10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    minTickGap={28}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: "#64748b" }}
                    unit={
                      METRIC_LABELS[selectedMetric].unit === "index"
                        ? ""
                        : ""
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      borderColor: "#e2e8f0",
                      fontSize: "12px",
                    }}
                  />
                  {METRIC_LABELS[selectedMetric].who24h && (
                    <ReferenceLine
                      y={METRIC_LABELS[selectedMetric].who24h}
                      stroke="#f59e0b"
                      strokeDasharray="4 4"
                      label={{
                        value: `WHO 24h (${METRIC_LABELS[selectedMetric].who24h})`,
                        fill: "#b45309",
                        fontSize: 10,
                        position: "insideTopRight",
                      }}
                    />
                  )}
                  <Line
                    type="monotone"
                    dataKey={selectedMetric}
                    name={`${METRIC_LABELS[selectedMetric].name} (${METRIC_LABELS[selectedMetric].unit})`}
                    stroke="#10b981"
                    strokeWidth={2.2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
            <div className="flex items-center gap-2">
              <span className="inline-block h-0.5 w-4 bg-emerald-500" />
              <span>
                {METRIC_LABELS[selectedMetric].name} ({METRIC_LABELS[selectedMetric].unit})
              </span>
              {activeCity && <DataQualityBadge status={activeCity.qualityStatus} />}
            </div>
            <span>
              Observed: {formatUtcShort(activeCity?.observedAt)} · Grid average (not kerbside sensor)
            </span>
          </div>
        </div>

        {/* Right System & Cloud Health Card (Donut + service list matching Screenshot 1) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] lg:col-span-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  System &amp; Cloud Health
                </h2>
                <p className="text-xs text-slate-500">
                  Connection status across free-tier services
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                MONITORING
              </span>
            </div>

            <div className="mt-5 flex items-center gap-5">
              {/* SVG Donut Ring */}
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#eef2f6"
                    strokeWidth="10"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="10"
                    strokeDasharray={`${(healthPct / 100) * 251.2} 251.2`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-lg font-bold text-slate-900 tabular-nums">
                    {activeServicesCount}/{totalServicesCount}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    Services active
                  </span>
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-2.5">
                {(health?.services ?? []).slice(0, 4).map((svc) => {
                  const isOk = svc.status === "online" || svc.status === "configured";
                  const isOffline = svc.status === "offline";
                  return (
                    <div
                      key={svc.id}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="flex items-center gap-2 truncate text-slate-700">
                        <span
                          className={cn(
                            "h-2 w-2 shrink-0 rounded-full",
                            isOk
                              ? "bg-emerald-500"
                              : isOffline
                              ? "bg-rose-500"
                              : "bg-slate-300"
                          )}
                        />
                        <span className="truncate font-medium">
                          {svc.name.replace(" (CAMS)", "")}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "shrink-0 text-[11px] font-semibold capitalize",
                          isOk
                            ? "text-emerald-600"
                            : isOffline
                            ? "text-rose-600"
                            : "text-slate-400"
                        )}
                      >
                        {svc.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
            <span>Vercel · Supabase · Open-Meteo</span>
            <Link
              href="/status"
              className="font-semibold text-emerald-600 hover:text-emerald-700"
            >
              Inspect APIs →
            </Link>
          </div>
        </div>
      </section>

      {/* Row 2: Urban Zone Monitor Grid (8 cols) + Telemetry & Provenance Summary (4 cols) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Urban Zone Monitor (replacing Parking Slot Monitor) */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Urban Zone Case Monitor
              </h2>
              <p className="text-xs text-slate-500">
                Current ambient snapshot &amp; policy profile across all six studied cities
              </p>
            </div>
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
              {CASE_STUDIES.length} CITIES
            </span>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              NO₂ ≤ 25 µg/m³ (WHO 24h)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              NO₂ &gt; 25 µg/m³
            </span>
              <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500" />
              Feed Unavailable
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {CASE_STUDIES.map((cs) => {
              const tel = telemetry?.cities.find((c) => c.citySlug === cs.slug);
              const no2 = tel?.latest.nitrogen_dioxide;
              const isUnavailable = tel?.qualityStatus === "unavailable";
              const isElevated = no2 !== null && no2 !== undefined && no2 > 25;

              return (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="group rounded-xl border border-slate-200 bg-slate-50/40 p-3.5 transition-all hover:border-emerald-300 hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-emerald-700">
                      {cs.code} · {cs.city}
                    </span>
                    <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                      {cs.interventionType}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isUnavailable || no2 == null
                          ? "bg-rose-500"
                          : isElevated
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                      )}
                    />
                    <span
                      className={cn(
                        isUnavailable || no2 == null
                          ? "text-rose-600"
                          : isElevated
                          ? "text-amber-700"
                          : "text-emerald-700"
                      )}
                    >
                      {no2 !== null && no2 !== undefined
                        ? `NO₂ ${no2} µg/m³`
                        : "NO₂ Unavailable"}
                    </span>
                  </div>

                  <div className="mt-1.5 text-xs text-slate-500 tabular-nums">
                    PM2.5:{" "}
                    <strong className="text-slate-700">
                      {tel?.latest.pm2_5 != null ? `${tel.latest.pm2_5} µg/m³` : "—"}
                    </strong>{" "}
                    · Tamil Nadu
                  </div>
                </Link>
              );
            })}
          </div>

          <p className="mt-4 text-[11px] text-slate-400">
            Click any city card to inspect verified timelines, engineering rules, equity trade-offs, and primary citations.
          </p>
        </div>

        {/* Right: Telemetry Summary (matching Screenshot 2) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] lg:col-span-4">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Telemetry Summary
                </h2>
                <p className="text-xs text-slate-500">
                  Incoming multi-city open-data observations
                </p>
              </div>
              <Database className="h-4 w-4 text-slate-400" />
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900 tabular-nums">
                {totalObservations}
              </span>
              <span className="text-xs text-slate-500">
                hourly points loaded
              </span>
            </div>

            <dl className="mt-4 divide-y divide-slate-100 text-xs">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-500">Primary Feed</dt>
                <dd className="font-mono font-semibold text-slate-800">
                  Open-Meteo CAMS
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-500">Cloud Database</dt>
                <dd className="font-semibold text-slate-800">
                  Supabase PostgreSQL
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-500">Weather Context</dt>
                <dd className="font-semibold text-slate-800">
                  Temp · Wind · Humidity
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-500">Last Sync</dt>
                <dd className="font-semibold text-slate-800">
                  {formatUtcShort(telemetry?.retrievedAt)}
                </dd>
              </div>
            </dl>
          </div>

          <Link
            href="/status"
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Manage Cloud &amp; API Status
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Row 3: Cross-City Benchmark Chart (8 cols) + Central Thesis & Actions (4 cols) */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-emerald-600">
                EVIDENCE &amp; BENCHMARKING
              </p>
              <h2 className="text-base font-bold text-slate-900">
                Cross-City Ambient NO₂ vs PM2.5 Snapshot
              </h2>
              <p className="text-xs text-slate-500">
                Latest hourly surface-grid readings compared against WHO 2021 24-hour guideline thresholds
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              <Layers className="h-3 w-3" />
              WHO 2021 CONTEXT
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={cityComparisonBars}
                margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="city" tick={{ fontSize: 11, fill: "#475569" }} />
                <YAxis tick={{ fontSize: 11, fill: "#64748b" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    borderColor: "#e2e8f0",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "11px" }} />
                <Bar dataKey="NO2" name="NO₂ (µg/m³)" fill="#0f172a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="PM25" name="PM2.5 (µg/m³)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="mt-3 text-[11px] text-slate-500">
            <strong>Analytical Caution:</strong> Single-hour ambient snapshots depend on wind speed, temperature inversions, and city geography. Never interpret raw city snapshots as a simplistic policy effectiveness ranking.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] lg:col-span-4">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-base font-bold text-slate-900">
                Central Research Question
              </h2>
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-4 w-4" />
              </span>
            </div>

            <blockquote className="mt-3 rounded-lg border-l-4 border-emerald-500 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
              &ldquo;How can cities engineer car-free and low-emission urban zones in ways that reduce environmental harm while protecting equity, accessibility, livelihoods, privacy, and the right to participate in urban life?&rdquo;
            </blockquote>

            <div className="mt-4 space-y-2">
              <Link
                href="/live"
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <span className="flex items-center gap-2">
                  <Activity className="h-3.5 w-3.5 text-emerald-600" />
                  Open Live Telemetry &amp; Map
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>
              <Link
                href="/ezdf"
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  EZDF, Legal Acts &amp; MCDA Policy Lab
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>
              <Link
                href="/framework"
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <span className="flex items-center gap-2">
                  <Scale className="h-3.5 w-3.5 text-emerald-600" />
                  Score Ethical Worksheet (10 Dimensions)
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>
              <Link
                href="/ai"
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  Query Grounded AI Research Assistant
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </Link>
            </div>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-400">
            Educational decision-support tool · UBA2806 Capstone
          </div>
        </div>
      </section>
    </div>
  );
}
