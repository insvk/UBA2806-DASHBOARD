import React from "react";
import Link from "next/link";
import { Award, Compass, GraduationCap, Info, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  ACADEMIC_METADATA,
  PHASED_HYBRID_ROADMAP,
} from "@/data/ppt-framework";

export default function AboutProjectPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="RESEARCH & CLOUD / ABOUT PROJECT"
        title="About UBA2806 Case Study Project"
        subtitle={ACADEMIC_METADATA.projectTitle}
        icon={<Info className="h-5 w-5" />}
        ctaLabel="Open EZDF & Policy Lab"
        ctaHref="/ezdf"
      />

      {/* SIMATS Academic Presentation Identity */}
      <section className="rounded-xl border border-emerald-200/80 bg-white p-5">
        <div className="flex items-center gap-2 text-slate-900">
          <GraduationCap className="h-5 w-5 text-emerald-600" />
          <h2 className="text-base font-bold">
            Academic &amp; Institutional Credits
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 text-xs">
          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Student &amp; Register No.
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900">
              {ACADEMIC_METADATA.studentName}
            </div>
            <div className="text-slate-600">
              Reg. No.: <strong>{ACADEMIC_METADATA.registerNo}</strong>
            </div>
          </div>

          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Faculty Guidance &amp; Course
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900">
              {ACADEMIC_METADATA.guideName}
            </div>
            <div className="text-slate-600">
              {ACADEMIC_METADATA.courseName}
            </div>
          </div>

          <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Institution &amp; Term
            </div>
            <div className="mt-1 text-sm font-bold text-slate-900">
              {ACADEMIC_METADATA.institution}
            </div>
            <div className="text-slate-600">
              {ACADEMIC_METADATA.university} ({ACADEMIC_METADATA.semester} ·{" "}
              {ACADEMIC_METADATA.slot})
            </div>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-slate-500">
          {ACADEMIC_METADATA.ugcNote}.
        </p>
      </section>

      {/* Purpose, Scope, Future Work & Reflection */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed text-slate-700">
          <div className="flex items-center gap-2 text-slate-900">
            <Compass className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-bold">
              Conclusion &amp; Future Work
            </h2>
          </div>
          <p className="mt-3">
            Car-free and low-emission zones succeed when engineering design is paired with equity, transparency, legality, and accountability. The proposed <strong>Ethical Zone Design Framework (EZDF)</strong> translates professional engineering codes (NSPE) and Indian constitutional/statutory mandates (Article 21, RPwD Act 2016, DPDP Act 2023) into an operational design checklist.
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            {PHASED_HYBRID_ROADMAP.futureWork.map((fw, i) => (
              <li key={i}>{fw}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed text-slate-700">
          <div className="flex items-center gap-2 text-slate-900">
            <Award className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-bold">
              Ethical Reflection &amp; Study Limitations
            </h2>
          </div>
          <p className="mt-3">{PHASED_HYBRID_ROADMAP.reflection}</p>
          <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-amber-950">
            <strong>Study Scope Note:</strong> Case-study outcomes rely on published official/academic secondary evidence paired with live Copernicus CAMS / OpenAQ cloud telemetry. This platform is an educational decision-support resource—not an official city monitoring authority.
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link
              href="/methodology"
              className="font-semibold text-emerald-600 hover:underline"
            >
              View Full References &amp; Source Registry →
            </Link>
            <Link
              href="/status"
              className="font-semibold text-teal-700 hover:underline"
            >
              Inspect Cloud Status →
            </Link>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed text-slate-700">
        <div className="flex items-center gap-2 text-slate-900">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <h2 className="text-base font-bold">Privacy &amp; Open-Data Disclosures</h2>
        </div>
        <p className="mt-2">
          Zero mandatory login for public research routes. Real-time air quality and weather telemetry stream from Open-Meteo (Copernicus CAMS ECMWF) and optional OpenAQ v3 (CPCB/TNPCB); maps use OpenStreetMap contributors; assessment worksheets save locally or to Supabase PostgreSQL under least-privilege RLS.
        </p>
      </section>
    </div>
  );
}
