"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  CloudSun,
  Droplets,
  RefreshCw,
  Thermometer,
  Wind,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { DynamicUrbanZoneMap } from "@/components/map/DynamicMap";
import { useTelemetry } from "@/components/providers/TelemetryProvider";
import { CASE_STUDIES } from "@/data/case-studies";
import { formatUtcShort } from "@/lib/utils";
import type { TelemetryMetricKey } from "@/types/urban-zone";

const METRICS: Array<{
  key: TelemetryMetricKey;
  label: string;
  unit: string;
  who24h?: number;
  definition: string;
}> = [
  {
    key: "nitrogen_dioxide",
    label: "NO₂ (Nitrogen Dioxide)",
    unit: "µg/m³",
    who24h: 25,
    definition:
      "Traffic-linked combustion gas. WHO 2021 guidelines: 25 µg/m³ (24h mean), 10 µg/m³ (annual mean).",
  },
  {
    key: "pm2_5",
    label: "PM2.5 (Fine Particulates)",
    unit: "µg/m³",
    who24h: 15,
    definition:
      "Respirable particles ≤ 2.5 µm from exhaust, brake/tyre wear, and secondary aerosols. WHO 2021 24h: 15 µg/m³.",
  },
  {
    key: "pm10",
    label: "PM10 (Coarse Particulates)",
    unit: "µg/m³",
    who24h: 45,
    definition:
      "Airborne particles ≤ 10 µm including road dust and tyre/brake abrasion. WHO 2021 24h: 45 µg/m³.",
  },
  {
    key: "ozone",
    label: "O₃ (Ground-Level Ozone)",
    unit: "µg/m³",
    definition:
      "Secondary photochemical oxidant; can temporarily rise in city centres when NO emissions drop (reduced titration).",
  },
  {
    key: "european_aqi",
    label: "European AQI",
    unit: "index",
    definition:
      "Composite Copernicus European Air Quality Index reflecting modelled ambient burden.",
  },
];

export default function LiveDashboardPage() {
  const { telemetry, loading, error, range, setRange, refreshAll } =
    useTelemetry();
  const [citySlug, setCitySlug] = useState("chennai");
  const [metric, setMetric] = useState<TelemetryMetricKey>("nitrogen_dioxide");

  const study = useMemo(
    () => CASE_STUDIES.find((c) => c.slug === citySlug) ?? CASE_STUDIES[0],
    [citySlug]
  );

  const cityTel = useMemo(
    () => telemetry?.cities.find((c) => c.citySlug === citySlug),
    [telemetry, citySlug]
  );

  const activeMetricMeta =
    METRICS.find((m) => m.key === metric) ?? METRICS[0];

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="URBAN ZONE OPERATIONS / TAMIL NADU LIVE TELEMETRY"
        title="Tamil Nadu Live Sustainability Dashboard"
        subtitle="100% live Copernicus CAMS air quality, Open-Meteo weather dispersion, optional OpenAQ CPCB/TNPCB CAAQMS feeds, and Supabase cloud sync."
        icon={<Activity className="h-5 w-5" />}
        ctaLabel="Refresh Live Feed"
        onCtaClick={() => void refreshAll(true)}
        rightExtra={
          <Link
            href={`/ai?city=${study.slug}&prompt=${encodeURIComponent(
              `Explain the current air quality context and ethical policy trade-offs for ${study.city}.`
            )}`}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Ask AI about {study.city}
          </Link>
        }
      />

      {/* Controls Bar */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div>
            <label
              htmlFor="live-city"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
            >
              City / Case Study
            </label>
            <select
              id="live-city"
              value={citySlug}
              onChange={(e) => setCitySlug(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
            >
              {CASE_STUDIES.map((cs) => (
                <option key={cs.slug} value={cs.slug}>
                  {cs.city}, Tamil Nadu ({cs.interventionType})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="live-range"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
            >
              Time Horizon
            </label>
            <div
              id="live-range"
              className="grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1"
            >
              {(["24h", "72h", "7d"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                    range === r
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-white"
                  }`}
                >
                  {r.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="live-metric"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
            >
              Indicator Metric
            </label>
            <select
              id="live-metric"
              value={metric}
              onChange={(e) => setMetric(e.target.value as TelemetryMetricKey)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-800"
            >
              {METRICS.map((m) => (
                <option key={m.key} value={m.key}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col justify-end">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
              <div className="text-xs">
                <div className="font-semibold text-slate-700">Data Quality</div>
                <div className="text-[11px] text-slate-500">
                  {formatUtcShort(cityTel?.retrievedAt)}
                </div>
              </div>
              {cityTel && <DataQualityBadge status={cityTel.qualityStatus} />}
            </div>
          </div>
        </div>

        {/* Honest Provenance & Sample Notice */}
        {telemetry && (
          <div
            className={`mt-4 flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs ${
              telemetry.upstreamStatus === "unavailable"
                ? "border-rose-200 bg-rose-50 text-rose-900"
                : "border-teal-200/80 bg-teal-50/60 text-teal-900"
            }`}
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <strong>Live Cloud Provenance:</strong> {cityTel?.providerName ?? telemetry.notice}{" "}
              · Scope: {cityTel?.geographicScope ?? "Tamil Nadu coordinates"}.{" "}
              {cityTel?.caveat}{" "}
              {telemetry.supabaseSyncedCount > 0 && (
                <span className="font-semibold text-emerald-800">
                  ({telemetry.supabaseSyncedCount} live readings synced to Supabase Cloud.)
                </span>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="mt-3 flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => void refreshAll(true)}
              className="inline-flex items-center gap-1 font-semibold underline"
            >
              <RefreshCw className="h-3 w-3" /> Retry
            </button>
          </div>
        )}
      </section>

      {/* Current Snapshot + Weather Dispersion Context */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[11px] font-semibold uppercase text-slate-500">
            NO₂ Latest
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {cityTel?.latest.nitrogen_dioxide ?? "N/A"}{" "}
            <span className="text-xs font-normal text-slate-500">µg/m³</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[11px] font-semibold uppercase text-slate-500">
            PM2.5 Latest
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {cityTel?.latest.pm2_5 ?? "N/A"}{" "}
            <span className="text-xs font-normal text-slate-500">µg/m³</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-[11px] font-semibold uppercase text-slate-500">
            PM10 Latest
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {cityTel?.latest.pm10 ?? "N/A"}{" "}
            <span className="text-xs font-normal text-slate-500">µg/m³</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-1 text-[11px] font-semibold uppercase text-slate-500">
            <Thermometer className="h-3 w-3" /> Temp
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {cityTel?.weather.temperatureC ?? "N/A"}{" "}
            <span className="text-xs font-normal text-slate-500">°C</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-1 text-[11px] font-semibold uppercase text-slate-500">
            <Wind className="h-3 w-3" /> Wind Speed
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {cityTel?.weather.windSpeedKmh ?? "N/A"}{" "}
            <span className="text-xs font-normal text-slate-500">km/h</span>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-1 text-[11px] font-semibold uppercase text-slate-500">
            <Droplets className="h-3 w-3" /> Humidity
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
            {cityTel?.weather.relativeHumidityPct ?? "N/A"}{" "}
            <span className="text-xs font-normal text-slate-500">%</span>
          </div>
        </div>
      </section>

      {/* Main Chart Card */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {study.city} — {activeMetricMeta.label} ({range.toUpperCase()})
            </h2>
            <p className="text-xs text-slate-500">
              {activeMetricMeta.definition}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <CloudSun className="h-4 w-4 text-teal-600" />
            <span>
              Low wind (&lt;8 km/h) can trap urban NO₂ regardless of daily traffic rules
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          {loading && !cityTel ? (
            <div className="flex h-full items-center justify-center rounded-lg bg-slate-50 text-xs text-slate-500">
              Loading time series...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={cityTel?.hourly ?? []}
                margin={{ top: 10, right: 16, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="emeraldFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 10, fill: "#64748b" }}
                  minTickGap={30}
                />
                <YAxis tick={{ fontSize: 10, fill: "#64748b" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    borderColor: "#e2e8f0",
                    fontSize: "12px",
                  }}
                />
                {activeMetricMeta.who24h && (
                  <ReferenceLine
                    y={activeMetricMeta.who24h}
                    stroke="#f59e0b"
                    strokeDasharray="4 4"
                    label={{
                      value: `WHO 24h (${activeMetricMeta.who24h} ${activeMetricMeta.unit})`,
                      fill: "#b45309",
                      fontSize: 10,
                      position: "insideTopRight",
                    }}
                  />
                )}
                <Area
                  type="monotone"
                  dataKey={metric}
                  name={`${activeMetricMeta.label} (${activeMetricMeta.unit})`}
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#emeraldFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      {/* Interactive Geospatial Map + Accessible Table */}
      {cityTel && cityTel.openaqStations.length > 0 && (
        <section className="rounded-xl border border-emerald-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <h2 className="text-base font-bold text-slate-900">
            Live Ground-Level Station Feeds (OpenAQ / TNPCB / CPCB) — {study.city}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Direct physical CAAQMS sensor measurements fetched live via OpenAQ v3
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cityTel.openaqStations.map((st, idx) => (
              <div
                key={`${st.locationId}-${st.parameter}-${idx}`}
                className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs"
              >
                <div className="font-bold text-slate-900">{st.locationName}</div>
                <div className="mt-1 text-lg font-bold text-emerald-700 tabular-nums">
                  {st.parameter.toUpperCase()}: {st.value} {st.unit}
                </div>
                <div className="text-[11px] text-slate-500">
                  Observed (IST): {formatUtcShort(st.observedAt)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Spatial Context &amp; Reference Coordinates — {study.city}
            </h2>
            <p className="text-xs text-slate-500">
              OpenStreetMap base layer with monitoring reference points and policy access summary
            </p>
          </div>
          <Link
            href={`/case-studies/${study.slug}`}
            className="text-xs font-semibold text-emerald-600 hover:text-emerald-700"
          >
            Open Full {study.city} Case Study →
          </Link>
        </div>

        <DynamicUrbanZoneMap study={study} telemetry={cityTel} />
      </section>

      {/* Policy Access Summary */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <h2 className="text-base font-bold text-slate-900">
          Policy Rules &amp; Exemptions Context ({study.policyName})
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 text-xs leading-relaxed">
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="font-bold uppercase tracking-wider text-slate-500">
              Access Rules
            </div>
            <p className="mt-1.5 text-slate-700">
              {study.engineeringDesign.accessRules}
            </p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="font-bold uppercase tracking-wider text-slate-500">
              Exemptions &amp; Equity
            </div>
            <p className="mt-1.5 text-slate-700">
              {study.engineeringDesign.exemptionsSummary}
            </p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="font-bold uppercase tracking-wider text-slate-500">
              Privacy &amp; Enforcement
            </div>
            <p className="mt-1.5 text-slate-700">
              {study.engineeringDesign.enforcementMechanism}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
