"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { CASE_STUDIES } from "@/data/case-studies";
import type { AiChatResponse } from "@/types/urban-zone";

interface ChatTurn {
  id: string;
  prompt: string;
  citySlug?: string;
  response?: AiChatResponse;
  error?: string;
  createdAt: string;
}

const PROMPT_SUGGESTIONS = [
  "Compare Chennai Pondy Bazaar Pedestrian Plaza and Coimbatore Race Course Model Road on vendor livelihoods and spatial equity.",
  "How does Madurai's Meenakshi Temple Precinct pedestrianisation balance pilgrim accessibility, trader deliveries, and summer heat?",
  "Why does Chennai's North-South industrial vs NMT divide (Manali/Kodungaiyur vs T. Nagar) matter for environmental justice?",
  "Suggest 6 public consultation questions before launching an NMT pedestrian plaza in a busy Tamil Nadu market street.",
  "Explain the difference between India CPCB NAAQS limits and WHO 2021 air-quality guidelines for NO₂ and PM2.5.",
];

const CHAT_STORAGE_KEY = "uba2806_ai_history_v1";

function AiAssistantContent() {
  const searchParams = useSearchParams();
  const [prompt, setPrompt] = useState("");
  const [citySlug, setCitySlug] = useState<string>("");
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const qPrompt = searchParams.get("prompt");
    const qCity = searchParams.get("city");
    if (qPrompt) setPrompt(qPrompt);
    if (qCity) setCitySlug(qCity);
  }, [searchParams]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) {
        setTurns(JSON.parse(raw) as ChatTurn[]);
      }
    } catch {}
  }, []);

  const persistTurns = (next: ChatTurn[]) => {
    setTurns(next);
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(next.slice(0, 15)));
    } catch {}
  };

  const submitQuery = async (customPrompt?: string) => {
    const activePrompt = (customPrompt ?? prompt).trim();
    if (activePrompt.length < 3 || submitting) return;

    setSubmitting(true);
    const turnId = `turn-${Date.now()}`;

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: activePrompt,
          citySlug: citySlug || undefined,
          pageContext: "UBA2806 AI Research Assistant",
          sessionKey: "browser-session",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const failedTurn: ChatTurn = {
          id: turnId,
          prompt: activePrompt,
          citySlug: citySlug || undefined,
          error: data.error || "AI request failed.",
          createdAt: new Date().toISOString(),
        };
        persistTurns([failedTurn, ...turns]);
      } else {
        const okTurn: ChatTurn = {
          id: turnId,
          prompt: activePrompt,
          citySlug: citySlug || undefined,
          response: data as AiChatResponse,
          createdAt: new Date().toISOString(),
        };
        persistTurns([okTurn, ...turns]);
        if (!customPrompt) setPrompt("");
      }
    } catch {
      const netTurn: ChatTurn = {
        id: turnId,
        prompt: activePrompt,
        citySlug: citySlug || undefined,
        error: "Network error reaching /api/ai endpoint.",
        createdAt: new Date().toISOString(),
      };
      persistTurns([netTurn, ...turns]);
    } finally {
      setSubmitting(false);
    }
  };

  const copyAnswer = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {}
  };

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb="INTELLIGENCE / AI RESEARCH ASSISTANT"
        title="Grounded AI Research Assistant"
        subtitle="Ask questions grounded in verified case studies, WHO 2021 air-quality guidelines, and live telemetry—with explicit citations and evidence caveats."
        icon={<Sparkles className="h-5 w-5" />}
        ctaLabel="Clear History"
        onCtaClick={() => persistTurns([])}
      />

      {/* Grounding & Guardrails Notice */}
      <div className="flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-3 text-xs text-teal-950">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
        <div>
          <strong>AI-generated; verify sources:</strong> Queries are processed server-side with retrieval-augmented grounding (RAG) over UBA2806&apos;s verified registry. When no LLM API key (`GEMINI_API_KEY` or `OPENAI_API_KEY`) is configured on the server, the assistant returns retrieved cited passages directly without fabricating synthesis. Not legal, medical, or municipal authority advice.
        </div>
      </div>

      {/* Prompt Composer */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitQuery();
          }}
          className="space-y-3"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label
              htmlFor="ai-prompt"
              className="text-xs font-bold uppercase tracking-wider text-slate-600"
            >
              Research Query
            </label>
            <div className="flex items-center gap-2">
              <label
                htmlFor="ai-city-scope"
                className="text-[11px] font-medium text-slate-500"
              >
                Focus city (optional):
              </label>
              <select
                id="ai-city-scope"
                value={citySlug}
                onChange={(e) => setCitySlug(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-800"
              >
                <option value="">All 6 Cities &amp; Framework</option>
                {CASE_STUDIES.map((cs) => (
                  <option key={cs.slug} value={cs.slug}>
                    {cs.city} ({cs.interventionType})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <textarea
            id="ai-prompt"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask to compare case studies, critique a proposed LEZ policy, identify stakeholder burdens, or explain air-quality indicators..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400">
              Server-side rate limit: 15 requests/min · Max 1,800 chars
            </span>
            <button
              type="submit"
              disabled={submitting || prompt.trim().length < 3}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? "Retrieving & Analyzing..." : "Run Grounded Query"}
            </button>
          </div>
        </form>

        {/* Prompt Suggestion Chips */}
        <div className="mt-4 border-t border-slate-100 pt-3">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Suggested Research Prompts
          </div>
          <div className="flex flex-wrap gap-2">
            {PROMPT_SUGGESTIONS.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setPrompt(s);
                  void submitQuery(s);
                }}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-left text-[11px] font-medium text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50/50"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Conversation History */}
      <section className="space-y-4">
        {turns.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 p-8 text-center text-xs text-slate-500">
            Submit a question or click a suggested research prompt above to inspect grounded analysis and source citations.
          </div>
        ) : (
          turns.map((turn) => (
            <article
              key={turn.id}
              className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                    Research Query {turn.citySlug ? `· Focus: ${turn.citySlug}` : ""}
                  </span>
                  <h2 className="mt-0.5 text-sm font-bold text-slate-900">
                    {turn.prompt}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  {turn.response && (
                    <button
                      type="button"
                      onClick={() =>
                        void copyAnswer(turn.id, turn.response!.answer)
                      }
                      className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50"
                    >
                      {copiedId === turn.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      persistTurns(turns.filter((t) => t.id !== turn.id))
                    }
                    aria-label="Remove query from history"
                    className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {turn.error ? (
                <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                  {turn.error}
                </div>
              ) : turn.response ? (
                <div className="mt-4 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-semibold text-slate-700">
                      Provider: {turn.response.provider}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
                      Retrieved Passages: {turn.response.retrievedContextCount}
                    </span>
                    <span className="text-amber-700 font-medium">
                      {turn.response.notice}
                    </span>
                  </div>

                  <div className="whitespace-pre-wrap rounded-lg bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-800">
                    {turn.response.answer}
                  </div>

                  {turn.response.citations.length > 0 && (
                    <div>
                      <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Retrieved Citations Used
                      </div>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {turn.response.citations.map((c) => (
                          <a
                            key={c.sourceId}
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs hover:border-emerald-300"
                          >
                            <div className="min-w-0">
                              <div className="truncate font-semibold text-slate-900">
                                {c.title}
                              </div>
                              <div className="truncate text-[11px] text-slate-500">
                                {c.publisher} ({c.publishedDate})
                              </div>
                            </div>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : null}
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default function AiResearchPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-xs text-slate-500">
          Loading Grounded AI Research Assistant...
        </div>
      }
    >
      <AiAssistantContent />
    </Suspense>
  );
}
