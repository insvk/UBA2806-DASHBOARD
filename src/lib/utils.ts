import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { DataQualityStatus, EthicalAssessmentRecord } from "@/types/urban-zone";
import { ETHICAL_DIMENSIONS } from "@/data/framework";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatUtcShort(iso: string | null | undefined): string {
  if (!iso) return "Unavailable";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Unavailable";
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function qualityStatusBadgeMeta(status: DataQualityStatus): {
  label: string;
  bgClass: string;
  textClass: string;
  dotClass: string;
} {
  switch (status) {
    case "verified":
      return {
        label: "Verified",
        bgClass: "bg-emerald-50 border-emerald-200",
        textClass: "text-emerald-700",
        dotClass: "bg-emerald-500",
      };
    case "provisional":
      return {
        label: "Live / Modelled",
        bgClass: "bg-teal-50 border-teal-200",
        textClass: "text-teal-700",
        dotClass: "bg-teal-500",
      };
    case "estimated":
      return {
        label: "Estimated",
        bgClass: "bg-sky-50 border-sky-200",
        textClass: "text-sky-700",
        dotClass: "bg-sky-500",
      };
    case "sample":
      return {
        label: "Sample Fallback",
        bgClass: "bg-amber-50 border-amber-200",
        textClass: "text-amber-700",
        dotClass: "bg-amber-500",
      };
    case "stale":
      return {
        label: "Stale",
        bgClass: "bg-orange-50 border-orange-200",
        textClass: "text-orange-700",
        dotClass: "bg-orange-500",
      };
    case "unavailable":
    default:
      return {
        label: "Unavailable",
        bgClass: "bg-rose-50 border-rose-200",
        textClass: "text-rose-700",
        dotClass: "bg-rose-500",
      };
  }
}

export function assessmentToCsv(assessment: EthicalAssessmentRecord): string {
  const escape = (v: string | number) => {
    const str = String(v).replace(/"/g, '""');
    return `"${str}"`;
  };

  const lines: string[] = [
    [
      "Assessment Title",
      "City / Scope",
      "Assessor",
      "Created At",
      "Overall Average (1-5 Structured Judgement — Not Certification)",
      "Dimension #",
      "Dimension",
      "Score (1-5)",
      "Confidence",
      "Notes",
    ]
      .map(escape)
      .join(","),
  ];

  for (const dim of ETHICAL_DIMENSIONS) {
    const entry = assessment.scores.find((s) => s.dimensionId === dim.id);
    lines.push(
      [
        assessment.title,
        assessment.citySlug,
        assessment.assessorLabel,
        assessment.createdAt,
        assessment.overallAverage.toFixed(2),
        dim.order,
        dim.title,
        entry?.score ?? "",
        entry?.confidence ?? "",
        entry?.note ?? "",
      ]
        .map(escape)
        .join(",")
    );
  }

  return lines.join("\n");
}
