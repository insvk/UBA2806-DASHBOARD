import React from "react";
import Link from "next/link";
import { Compass, Info, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export default function AboutProjectPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="RESEARCH & CLOUD / ABOUT PROJECT"
        title="About UBA2806 UrbanZone"
        subtitle="Educational capstone platform investigating the ethical engineering of car-free and low-emission urban zones."
        icon={<Info className="h-5 w-5" />}
        ctaLabel="Explore Case Studies"
        ctaHref="/case-studies"
      />

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed text-slate-700">
          <div className="flex items-center gap-2 text-slate-900">
            <Compass className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-bold">Educational Purpose &amp; Scope</h2>
          </div>
          <p className="mt-3">
            <strong>UBA2806 UrbanZone</strong> is a research-led case study and decision-support application designed for engineering students, urban planners, faculty evaluators, and civic researchers. It explores how cities reduce transport-related air pollution and reclaim street space while protecting distributional justice, affordability, disability accessibility, digital privacy, and democratic participation.
          </p>
          <p className="mt-3">
            <strong>Important Scope Disclaimer:</strong> This site is an educational case-study and analytical platform—<strong>not an official municipal monitoring authority, legal compliance checker, or medical advisory service</strong>.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed text-slate-700">
          <div className="flex items-center gap-2 text-slate-900">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-bold">Privacy, Open Data &amp; Licensing</h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Zero Mandatory Login:</strong> All public case studies, live telemetry, comparisons, and assessment tools work without creating an account.
            </li>
            <li>
              <strong>Minimal Data Storage:</strong> Ethical worksheets are saved in local browser storage by default, or optionally to Supabase PostgreSQL if cloud persistence is enabled by the deployer.
            </li>
            <li>
              <strong>Open-Data Acknowledgements:</strong> Ambient air quality and weather telemetry use Open-Meteo (Copernicus CAMS ECMWF surface model); base maps use OpenStreetMap contributors; guideline benchmarks cite the World Health Organization (2021).
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <Link
              href="/methodology"
              className="font-semibold text-emerald-600 hover:underline"
            >
              View Full Source Registry →
            </Link>
            <Link
              href="/status"
              className="font-semibold text-teal-700 hover:underline"
            >
              Inspect Cloud Deployment Status →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
