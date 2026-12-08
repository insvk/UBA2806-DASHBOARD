"use client";

import React from "react";
import Link from "next/link";
import { useTelemetry } from "@/components/providers/TelemetryProvider";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  breadcrumb: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  rightExtra?: React.ReactNode;
}

export function PageHeader({
  breadcrumb,
  title,
  subtitle,
  icon,
  ctaLabel = "+ Ask AI Research",
  ctaHref = "/ai",
  onCtaClick,
  rightExtra,
}: PageHeaderProps) {
  const { telemetry } = useTelemetry();
  const isLive = telemetry?.upstreamStatus === "live";
  const isPartial = telemetry?.upstreamStatus === "partial";

  return (
    <div className="mb-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
        {breadcrumb}
      </p>
      <div className="mt-1.5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-200 bg-gradient-to-br from-slate-900 to-emerald-900 text-emerald-300 shadow-sm">
            {icon}
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="text-sm text-slate-500">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {rightExtra}
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide",
              isLive
                ? "border-emerald-200 bg-white text-emerald-700"
                : isPartial
                ? "border-teal-200 bg-white text-teal-700"
                : "border-rose-200 bg-rose-50 text-rose-800"
            )}
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                isLive ? "bg-emerald-500" : isPartial ? "bg-teal-500" : "bg-rose-500"
              )}
              aria-hidden="true"
            />
            {isLive ? "LIVE CLOUD DATA" : isPartial ? "PARTIAL LIVE" : "FEED UNAVAILABLE"}
          </span>

          {onCtaClick ? (
            <button
              type="button"
              onClick={onCtaClick}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              {ctaLabel}
            </button>
          ) : (
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              {ctaLabel}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
