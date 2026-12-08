import { CASE_STUDIES } from "@/data/case-studies";
import { ETHICAL_DIMENSIONS, GLOSSARY_TERMS, ZONE_TYPOLOGY } from "@/data/framework";
import {
  ENGINEERING_GAPS_AND_CONTRIBUTIONS,
  INDIAN_LEGAL_FRAMEWORK,
  MCDA_POLICY_OPTIONS,
  PHASED_HYBRID_ROADMAP,
  PPT_BENCHMARK_CASES,
} from "@/data/ppt-framework";
import { SOURCE_MAP, SOURCE_REGISTRY } from "@/data/sources";
import type { AiCitation } from "@/types/urban-zone";

export interface RetrievedPassage {
  id: string;
  title: string;
  content: string;
  sourceIds: string[];
  score: number;
}

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "what",
  "when",
  "where",
  "which",
  "how",
  "about",
  "into",
  "are",
  "was",
  "were",
  "can",
  "could",
  "should",
  "would",
  "have",
  "has",
  "does",
  "urban",
  "zone",
  "zones",
  "city",
  "cities",
  "tamil",
  "nadu",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

export function retrieveGroundedContext(
  query: string,
  citySlug?: string,
  maxPassages = 6
): { passages: RetrievedPassage[]; citations: AiCitation[] } {
  const tokens = tokenize(query);
  const candidates: Omit<RetrievedPassage, "score">[] = [];

  for (const cs of CASE_STUDIES) {
    candidates.push({
      id: `cs-overview-${cs.slug}`,
      title: `${cs.city} (${cs.region}) — ${cs.policyName}`,
      content: [
        `Intervention type: ${cs.interventionType}.`,
        `Summary: ${cs.summary}`,
        `Implemented: ${cs.whatImplemented} Where: ${cs.whereImplemented}.`,
        `Access & Design: ${cs.engineeringDesign.accessRules} Enforcement: ${cs.engineeringDesign.enforcementMechanism}. Exemptions: ${cs.engineeringDesign.exemptionsSummary}.`,
        `Who benefits: ${cs.whoBenefits.join(" ")}`,
        `Who faces burdens: ${cs.whoFacesBurdens.join(" ")}`,
        `Accessibility: ${cs.accessibilityAndExemptions}`,
        `Privacy: ${cs.privacyAndEnforcement}`,
        `Governance: ${cs.publicParticipationAndGovernance}`,
        `Outcomes: ${cs.outcomeIndicators
          .map((o) => `${o.label}: ${o.value} (${o.period}; caveat: ${o.causalCaveat})`)
          .join(" | ")}`,
        `Evidence limitations: ${cs.evidenceLimitations.join(" ")}`,
        `Ethical lessons: ${cs.ethicalAssessment.lessons.join(" ")}`,
      ].join("\n"),
      sourceIds: cs.sourceIds,
    });
  }

  for (const dim of ETHICAL_DIMENSIONS) {
    candidates.push({
      id: `dim-${dim.id}`,
      title: `Ethical Dimension ${dim.order}: ${dim.title}`,
      content: [
        dim.summary,
        `Key questions: ${dim.decisionQuestions.join(" ")}`,
        `Failure modes: ${dim.failureModes.join(" ")}`,
        `Engineering safeguards: ${dim.engineeringSafeguards.join(" ")}`,
      ].join("\n"),
      sourceIds: ["cpcb-naaqs-tnpcb", "who-aqg-2021"],
    });
  }

  for (const typ of ZONE_TYPOLOGY) {
    candidates.push({
      id: `typology-${typ.type}`,
      title: `Policy Typology: ${typ.type}`,
      content: `Access: ${typ.accessRule} Enforcement: ${typ.enforcement} Strengths: ${typ.strengths} Risks: ${typ.risks}`,
      sourceIds: ["gcc-nmt-policy-2014", "tn-ev-policy-cumta-2023"],
    });
  }

  for (const g of GLOSSARY_TERMS) {
    candidates.push({
      id: `glossary-${g.term}`,
      title: `Definition: ${g.term}`,
      content: g.definition,
      sourceIds: ["cpcb-naaqs-tnpcb", "who-aqg-2021"],
    });
  }

  for (const bench of PPT_BENCHMARK_CASES) {
    candidates.push({
      id: `ppt-bench-${bench.id}`,
      title: `Literature Benchmark: ${bench.city} (${bench.country})`,
      content: `Instrument: ${bench.instrument}. Scheme: ${bench.schemeDetails} Outcome: ${bench.reportedOutcome} Strength: ${bench.ethicalStrength} Concern: ${bench.ethicalConcern} Lesson: ${bench.lesson}`,
      sourceIds: [bench.sourceId],
    });
  }

  for (const law of INDIAN_LEGAL_FRAMEWORK) {
    candidates.push({
      id: `ppt-law-${law.id}`,
      title: `Indian Legal & Ethical Mandate: ${law.title}`,
      content: `Authority: ${law.authority}. Role: ${law.role}`,
      sourceIds: ["ppt-india-ncap-laws", "ppt-nspe-ethics"],
    });
  }

  candidates.push({
    id: "ppt-ezdf-mcda-hybrid",
    title: "Ethical Zone Design Framework (EZDF), MCDA Evaluation & Phased Hybrid Model",
    content: [
      `Gaps: ${ENGINEERING_GAPS_AND_CONTRIBUTIONS.gaps.join(" ")}`,
      `5 EZDF Principles: ${ENGINEERING_GAPS_AND_CONTRIBUTIONS.ezdfPrinciples.map((p) => `${p.number}. ${p.title}: ${p.detail}`).join(" ")}`,
      `MCDA Scores (weights: Air 25%, Equity 25%, Livelihood 20%, Legal/Privacy 15%, Feasibility 15%): Option A Full Car-Free = 3.25; Option B Charge LEZ = 3.35; Option C Phased Hybrid = 4.10 (Recommended). Options: ${MCDA_POLICY_OPTIONS.map((o) => o.name).join(", ")}.`,
      `Phased Hybrid Roadmap: ${PHASED_HYBRID_ROADMAP.phases.map((p) => `${p.phase} (${p.title}): ${p.actions.join(" ")}`).join(" | ")}`,
    ].join("\n"),
    sourceIds: ["ppt-india-ncap-laws", "ppt-nspe-ethics", "pondy-bazaar-plaza-2019"],
  });

  const scored: RetrievedPassage[] = candidates.map((c) => {
    const haystack = `${c.title} ${c.content}`.toLowerCase();
    let score = 0;

    for (const tok of tokens) {
      if (haystack.includes(tok)) {
        score += c.title.toLowerCase().includes(tok) ? 4 : 1.5;
      }
    }

    if (citySlug && c.id.includes(citySlug)) {
      score += 8;
    }

    return { ...c, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const selected = scored.slice(0, maxPassages);
  const citedIds = new Set<string>();
  for (const p of selected) {
    for (const sid of p.sourceIds) {
      if (SOURCE_MAP[sid]) citedIds.add(sid);
    }
  }

  if (
    tokens.some((t) =>
      [
        "no2",
        "pm2",
        "pm10",
        "air",
        "who",
        "cpcb",
        "naaqs",
        "tnpcb",
        "caaqms",
        "pollution",
        "threshold",
      ].some((k) => t.includes(k))
    )
  ) {
    citedIds.add("cpcb-naaqs-tnpcb");
    citedIds.add("who-aqg-2021");
  }

  const citations: AiCitation[] = Array.from(citedIds)
    .map((id) => SOURCE_REGISTRY.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => ({
      sourceId: s.id,
      title: s.title,
      publisher: s.publisher,
      url: s.url,
      publishedDate: s.publishedDate,
    }));

  return { passages: selected, citations };
}
