import React from "react";
import type { DataQualityStatus } from "@/types/urban-zone";
import { cn, qualityStatusBadgeMeta } from "@/lib/utils";

export function DataQualityBadge({
  status,
  className,
}: {
  status: DataQualityStatus;
  className?: string;
}) {
  const meta = qualityStatusBadgeMeta(status);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        meta.bgClass,
        meta.textClass,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dotClass)} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
