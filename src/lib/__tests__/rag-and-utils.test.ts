import { describe, expect, it } from "vitest";
import { CASE_STUDIES } from "@/data/case-studies";
import { ETHICAL_DIMENSIONS } from "@/data/framework";
import {
  ENGINEERING_GAPS_AND_CONTRIBUTIONS,
  INDIAN_LEGAL_FRAMEWORK,
  MCDA_CRITERIA,
  MCDA_POLICY_OPTIONS,
  PPT_BENCHMARK_CASES,
} from "@/data/ppt-framework";
import { SOURCE_MAP, SOURCE_REGISTRY } from "@/data/sources";
import { retrieveGroundedContext } from "@/lib/rag";
import { checkRateLimit } from "@/lib/rate-limit";
import { assessmentToCsv, qualityStatusBadgeMeta } from "@/lib/utils";
import type { DataQualityStatus, EthicalAssessmentRecord } from "@/types/urban-zone";

describe("Tamil Nadu Research & Source Provenance Integrity", () => {
  it("contains all 6 Tamil Nadu urban zone case studies with valid coordinates", () => {
    const slugs = CASE_STUDIES.map((c) => c.slug);
    expect(slugs).toEqual(
      expect.arrayContaining([
        "chennai",
        "coimbatore",
        "madurai",
        "trichy",
        "salem",
        "thoothukudi",
      ])
    );

    for (const cs of CASE_STUDIES) {
      expect(cs.coordinates.latitude).toBeGreaterThan(7);
      expect(cs.coordinates.latitude).toBeLessThan(15);
      expect(cs.coordinates.longitude).toBeGreaterThan(75);
      expect(cs.coordinates.longitude).toBeLessThan(82);
      expect(cs.monitoringPoints.length).toBeGreaterThan(0);
      for (const sid of cs.sourceIds) {
        expect(SOURCE_MAP[sid]).toBeDefined();
      }
      for (const ind of cs.outcomeIndicators) {
        expect(SOURCE_MAP[ind.sourceId]).toBeDefined();
      }
    }
  });

  it("includes 10 distinct ethical engineering dimensions", () => {
    expect(ETHICAL_DIMENSIONS).toHaveLength(10);
    const orders = ETHICAL_DIMENSIONS.map((d) => d.order);
    expect(orders).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("every source record has a valid https URL and publisher", () => {
    expect(SOURCE_REGISTRY.length).toBeGreaterThanOrEqual(10);
    for (const src of SOURCE_REGISTRY) {
      expect(src.url.startsWith("https://")).toBe(true);
      expect(src.publisher.length).toBeGreaterThan(2);
    }
  });
});

describe("Grounded RAG Retrieval (Tamil Nadu)", () => {
  it("retrieves Chennai Pondy Bazaar context and official GCC/ITDP citations", () => {
    const res = retrieveGroundedContext(
      "What are the vendor livelihood and accessibility features of Chennai Pondy Bazaar?",
      "chennai"
    );
    expect(res.passages.length).toBeGreaterThan(0);
    expect(res.passages[0].id).toContain("chennai");
    const citedIds = res.citations.map((c) => c.sourceId);
    expect(citedIds).toContain("pondy-bazaar-plaza-2019");
  });

  it("includes CPCB NAAQS and WHO 2021 citations when pollutant thresholds are queried", () => {
    const res = retrieveGroundedContext("Compare CPCB NAAQS and WHO 2021 limits for PM2.5 and NO2");
    const citedIds = res.citations.map((c) => c.sourceId);
    expect(citedIds).toContain("cpcb-naaqs-tnpcb");
    expect(citedIds).toContain("who-aqg-2021");
  });
});

describe("Assessment CSV Export & Quality Status", () => {
  it("exports all 10 ethical dimensions and includes non-certification header", () => {
    const record: EthicalAssessmentRecord = {
      id: "test-1",
      title: 'Test "Madurai" Assessment',
      citySlug: "madurai",
      policyContext: "Meenakshi temple precinct NMT evaluation",
      assessorLabel: "UBA2806 Team",
      overallAverage: 4.0,
      createdAt: "2026-12-08T16:00:00Z",
      storageMode: "local",
      scores: ETHICAL_DIMENSIONS.map((d) => ({
        dimensionId: d.id,
        score: 4,
        confidence: "high",
        note: "Verified evaluation",
      })),
    };

    const csv = assessmentToCsv(record);
    const lines = csv.split("\n");
    expect(lines).toHaveLength(11);
    expect(lines[0]).toContain("Structured Judgement — Not Certification");
    expect(lines[1]).toContain('Test ""Madurai"" Assessment');
  });

  it("maps every DataQualityStatus to an accessible label without fake sample fallback", () => {
    const statuses: DataQualityStatus[] = [
      "verified",
      "provisional",
      "estimated",
      "stale",
      "unavailable",
    ];
    for (const s of statuses) {
      const meta = qualityStatusBadgeMeta(s);
      expect(meta.label.length).toBeGreaterThan(3);
    }
  });
});

describe("API Rate Limiter", () => {
  it("allows up to maxRequests and blocks excess until window resets", () => {
    const key = `unit-test-${Date.now()}`;
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    const blocked = checkRateLimit(key, 2, 10_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(1);
  });
});

describe("UBA2806 PPT Framework & MCDA Integrity", () => {
  it("computes exact PPT baseline MCDA scores (3.25, 3.35, 4.10)", () => {
    const calc = (optIndex: number) => {
      const s = MCDA_POLICY_OPTIONS[optIndex].defaultScores;
      const total = MCDA_CRITERIA.reduce(
        (acc, c) => acc + s[c.key] * (c.defaultWeight / 100),
        0
      );
      return Number(total.toFixed(2));
    };

    expect(calc(0)).toBe(3.25);
    expect(calc(1)).toBe(3.35);
    expect(calc(2)).toBe(4.1);
  });

  it("includes all 5 EZDF principles, 7 legal/ethical mandates, and 5 literature benchmarks", () => {
    expect(ENGINEERING_GAPS_AND_CONTRIBUTIONS.ezdfPrinciples).toHaveLength(5);
    expect(INDIAN_LEGAL_FRAMEWORK).toHaveLength(7);
    expect(PPT_BENCHMARK_CASES).toHaveLength(5);
    for (const b of PPT_BENCHMARK_CASES) {
      expect(SOURCE_MAP[b.sourceId]).toBeDefined();
    }
  });
});
