"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  statusLabel: string;
  helperText: string;
  tone: "emerald" | "rose" | "teal" | "amber";
  icon: React.ReactNode;
}

const TONE_STYLES = {
  emerald: {
    iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100",
    dot: "bg-emerald-500",
    statusText: "text-emerald-600",
    stroke: "#10b981",
    borderBottom: "border-b-emerald-500/70",
  },
  rose: {
    iconBg: "bg-rose-50 text-rose-500 border-rose-100",
    dot: "bg-rose-500",
    statusText: "text-rose-500",
    stroke: "#f43f5e",
    borderBottom: "border-b-rose-400/70",
  },
  teal: {
    iconBg: "bg-teal-50 text-teal-600 border-teal-100",
    dot: "bg-teal-500",
    statusText: "text-teal-600",
    stroke: "#14b8a6",
    borderBottom: "border-b-teal-500/70",
  },
  amber: {
    iconBg: "bg-amber-50 text-amber-600 border-amber-100",
    dot: "bg-amber-500",
    statusText: "text-amber-600",
    stroke: "#f59e0b",
    borderBottom: "border-b-amber-400/70",
  },
};

export function KpiCard({
  title,
  value,
  unit,
  statusLabel,
  helperText,
  tone,
  icon,
}: KpiCardProps) {
  const s = TONE_STYLES[tone];

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
          {title}
        </span>
        <span
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border",
            s.iconBg
          )}
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>

      <div className="mt-2.5 flex items-baseline gap-1.5">
        <span className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
          {value}
        </span>
        {unit && (
          <span className="text-xs font-medium text-slate-500">{unit}</span>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 pb-1 text-[11px]">
        <span className={cn("inline-flex items-center gap-1.5 font-semibold uppercase tracking-wide", s.statusText)}>
          <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} aria-hidden="true" />
          {statusLabel}
        </span>
        <span className="truncate text-slate-400">{helperText}</span>
      </div>

      {/* Subtle sparkline wave matching template bottom border */}
      <svg
        viewBox="0 0 240 16"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-3 w-full opacity-80"
        aria-hidden="true"
      >
        <path
          d="M0 12 Q 25 6, 50 11 T 100 9 T 150 12 T 200 7 T 240 10"
          fill="none"
          stroke={s.stroke}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
