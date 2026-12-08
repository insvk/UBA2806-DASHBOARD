"use client";

import React from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  ExternalLink,
  MapPin,
  Scale,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { DynamicUrbanZoneMap } from "@/components/map/DynamicMap";
import { useTelemetry } from "@/components/providers/TelemetryProvider";
import { CASE_STUDY_BY_SLUG } from "@/data/case-studies";
import { SOURCE_MAP } from "@/data/sources";

export default function CaseStudyDetailPage() {
  const params = useParams<{ slug: string }>();
  const study = CASE_STUDY_BY_SLUG[params.slug];
  const { telemetry } = useTelemetry();

  if (!study) {
    notFound();
  }

  const cityTel = telemetry?.cities.find((c) => c.citySlug === study.slug);

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Case Studies Library
        </Link>
      </div>

      <PageHeader
        breadcrumb={`CASE STUDIES / ${study.country.toUpperCase()} / ${study.code}`}
        title={`${study.city} — ${study.policyName}`}
        subtitle={study.summary}
        icon={<MapPin className="h-5 w-5" />}
        ctaLabel={`Ask AI about ${study.city}`}
        ctaHref={`/ai?city=${study.slug}&prompt=${encodeURIComponent(
          `Analyze the ethical trade-offs, who benefits, who faces burdens, and evidence limitations of ${study.policyName} in ${study.city}.`
        )}`}
        rightExtra={
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700">
            Verified: {study.lastVerifiedDate} · Evidence: {study.evidenceTier.toUpperCase()}
          </span>
        }
      />

      {/* What & Where + Engineering Design */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-xl border border-slate-200/90 bg-white p-5 lg:col-span-7">
          <h2 className="text-base font-bold text-slate-900">
            Implementation &amp; Engineering Architecture
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs leading-relaxed">
            <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
              <div className="font-bold uppercase tracking-wider text-slate-500">
                What Was Implemented
              </div>
              <p className="mt-1.5 text-slate-700">{study.whatImplemented}</p>
            </div>
            <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
              <div className="font-bold uppercase tracking-wider text-slate-500">
                Geographic Scope
              </div>
              <p className="mt-1.5 text-slate-700">{study.whereImplemented}</p>
            </div>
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
                Transit &amp; Street Design
              </div>
              <p className="mt-1.5 text-slate-700">
                {study.engineeringDesign.streetAndTransitDesign}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Intended Objectives
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-700">
              {study.intendedObjectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Timeline */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">
              Verified Implementation Timeline
            </h2>
          </div>
          <ol className="mt-4 space-y-4 border-l-2 border-emerald-200 pl-4">
            {study.timeline.map((item, idx) => {
              const src = SOURCE_MAP[item.sourceId];
              return (
                <li key={idx} className="relative">
                  <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-600" />
                  <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    {item.date}
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">{item.detail}</p>
                  {src && (
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-[11px] text-teal-700 hover:underline"
                    >
                      Source: {src.publisher}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Stakeholder & Equity Analysis */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5">
          <div className="flex items-center gap-2 text-emerald-700">
            <Users className="h-4 w-4" />
            <h2 className="text-base font-bold text-slate-900">
              Who Benefits
            </h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700">
            {study.whoBenefits.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-5">
          <div className="flex items-center gap-2 text-rose-600">
            <ShieldAlert className="h-4 w-4" />
            <h2 className="text-base font-bold text-slate-900">
              Who May Face Additional Burdens
            </h2>
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-slate-700">
            {study.whoFacesBurdens.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Accessibility, Governance, Privacy */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed">
          <h3 className="text-sm font-bold text-slate-900">
            Accessibility &amp; Exemptions
          </h3>
          <p className="mt-2 text-slate-700">{study.accessibilityAndExemptions}</p>
        </div>
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed">
          <h3 className="text-sm font-bold text-slate-900">
            Public Participation &amp; Governance
          </h3>
          <p className="mt-2 text-slate-700">
            {study.publicParticipationAndGovernance}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed">
          <h3 className="text-sm font-bold text-slate-900">
            Privacy &amp; Enforcement
          </h3>
          <p className="mt-2 text-slate-700">{study.privacyAndEnforcement}</p>
        </div>
      </section>

      {/* Outcome Indicators & Evidence Limitations */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <h2 className="text-base font-bold text-slate-900">
          Available Outcome Indicators &amp; Causal Caveats
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {study.outcomeIndicators.map((ind, i) => {
            const src = SOURCE_MAP[ind.sourceId];
            return (
              <div
                key={i}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700">
                      {ind.label}
                    </span>
                    <DataQualityBadge status={ind.qualityStatus} />
                  </div>
                  <div className="mt-2 text-2xl font-bold text-slate-900">
                    {ind.value}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {ind.unit} · {ind.period}
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
                    <strong>Caveat:</strong> {ind.causalCaveat}
                  </p>
                </div>
                {src && (
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:underline"
                  >
                    {src.publisher} ({src.publishedDate})
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-4 w-4 text-amber-700" />
            Evidence Limitations &amp; Unresolved Questions
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {study.evidenceLimitations.map((lim, i) => (
              <li key={i}>{lim}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ethical Assessment Summary */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-emerald-600" />
            <h2 className="text-base font-bold text-slate-900">
              Ethical Engineering Assessment
            </h2>
          </div>
          <Link
            href={`/framework?city=${study.slug}`}
            className="text-xs font-semibold text-emerald-600 hover:underline"
          >
            Score {study.city} in Interactive Worksheet →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 text-xs">
          <div className="rounded-lg border border-emerald-200/70 bg-emerald-50/40 p-3.5">
            <div className="font-bold text-emerald-900">Strengths</div>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-slate-700">
              {study.ethicalAssessment.strengths.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-rose-200/70 bg-rose-50/40 p-3.5">
            <div className="font-bold text-rose-900">Weaknesses</div>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-slate-700">
              {study.ethicalAssessment.weaknesses.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-amber-200/70 bg-amber-50/40 p-3.5">
            <div className="font-bold text-amber-900">Trade-Offs</div>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-slate-700">
              {study.ethicalAssessment.tradeOffs.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-teal-200/70 bg-teal-50/40 p-3.5">
            <div className="font-bold text-teal-900">Engineering Lessons</div>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-slate-700">
              {study.ethicalAssessment.lessons.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Spatial Map */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <h2 className="mb-3 text-base font-bold text-slate-900">
          Monitoring Reference Coordinates — {study.city}
        </h2>
        <DynamicUrbanZoneMap study={study} telemetry={cityTel} />
      </section>

      {/* Citations */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5">
        <h2 className="text-base font-bold text-slate-900">
          Cited Primary &amp; Research Sources
        </h2>
        <ul className="mt-3 divide-y divide-slate-100 text-xs">
          {study.sourceIds.map((sid) => {
            const src = SOURCE_MAP[sid];
            if (!src) return null;
            return (
              <li
                key={sid}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="font-semibold text-slate-900">{src.title}</div>
                  <div className="text-slate-500">
                    {src.publisher} · Published {src.publishedDate} · Accessed{" "}
                    {src.accessedDate}
                  </div>
                </div>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-600 hover:underline"
                >
                  Open Source
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex justify-end">
        <Link
          href={`/ai?city=${study.slug}&prompt=${encodeURIComponent(
            `What are the key lessons and unresolved evidence gaps from ${study.city}'s ${study.policyName}?`
          )}`}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
        >
          <Sparkles className="h-4 w-4" />
          Ask AI About {study.city}
        </Link>
      </div>
    </div>
  );
}
