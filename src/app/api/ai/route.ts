import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";
import { retrieveGroundedContext } from "@/lib/rag";
import { getAllCitiesTelemetry } from "@/lib/telemetry";
import { getSupabaseServerClient } from "@/lib/supabase";
import type { AiChatResponse } from "@/types/urban-zone";

export const maxDuration = 30;
export const dynamic = "force-dynamic";

const RequestSchema = z.object({
  prompt: z.string().trim().min(3).max(1800),
  citySlug: z.string().trim().max(40).optional(),
  pageContext: z.string().trim().max(240).optional(),
  sessionKey: z.string().trim().max(80).optional(),
});

function buildSystemInstruction(): string {
  return [
    "You are the UBA2806 Urban Sustainability & Ethical Engineering Research Assistant.",
    "Answer questions about car-free zones, pedestrian-priority zones, LEZs, ULEZs, environmental indicators, and ethical trade-offs.",
    "STRICT RULES:",
    "1. Ground factual statements ONLY in the retrieved context and telemetry provided in the user prompt.",
    "2. Separate 'Verified Evidence & Provenance' from 'Analytical Reasoning & Recommendations' using clear headings.",
    "3. Discuss stakeholder groups (residents, disabled people, small traders, outer-suburb commuters, children) and distributional equity.",
    "4. Explicitly note evidence limitations, counterfactual caveats, and never treat correlation as sole proof of causation.",
    "5. Cite ONLY the Source IDs / titles provided in the retrieved context. Never invent URLs, papers, dates, or statistics.",
    "6. State clearly that you are an educational research assistant, not an official legal, medical, or municipal policy authority.",
  ].join("\n");
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";
    const limit = checkRateLimit(`ai:${ip}`, 15, 60_000);

    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Rate limit exceeded. Please wait ${limit.retryAfterSeconds}s before submitting another AI query.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = RequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Prompt must be between 3 and 1,800 characters." },
        { status: 400 }
      );
    }

    const { prompt, citySlug, pageContext, sessionKey } = parsed.data;
    const { passages, citations } = retrieveGroundedContext(prompt, citySlug, 6);

    // Optional live telemetry grounding when city or air quality is queried
    let telemetrySummary = "";
    try {
      const tel = await getAllCitiesTelemetry("24h");
      const relevantCities = citySlug
        ? tel.cities.filter((c) => c.citySlug === citySlug)
        : tel.cities;
      telemetrySummary = relevantCities
        .map(
          (c) =>
            `${c.cityName} (${c.qualityStatus}, observed ${c.observedAt}, provider ${c.providerName}): NO2=${c.latest.nitrogen_dioxide ?? "N/A"} µg/m³, PM2.5=${c.latest.pm2_5 ?? "N/A"} µg/m³, PM10=${c.latest.pm10 ?? "N/A"} µg/m³`
        )
        .join("\n");
    } catch {
      telemetrySummary = "Live telemetry snapshot unavailable.";
    }

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    const openAiKey = process.env.OPENAI_API_KEY?.trim();

    if (!geminiKey && !openAiKey) {
      const fallbackText = [
        "AI LLM provider key is not configured on this deployment (`GEMINI_API_KEY` or `OPENAI_API_KEY`).",
        "",
        "Below are the **grounded research passages** retrieved from our verified UBA2806 registry for your query—no synthetic AI answer was fabricated:",
        "",
        ...passages.slice(0, 3).map((p) => `### ${p.title}\n${p.content}`),
      ].join("\n");

      const payload: AiChatResponse = {
        answer: fallbackText,
        citations,
        retrievedContextCount: passages.length,
        provider: "Unconfigured (RAG Excerpts Only)",
        model: "none",
        configured: false,
        notice:
          "AI provider unconfigured. Set GEMINI_API_KEY (free at Google AI Studio) or OPENAI_API_KEY in server environment variables to enable full synthesis.",
      };
      return NextResponse.json(payload, { status: 200 });
    }

    const contextBlock = passages
      .map(
        (p, i) =>
          `[Context ${i + 1}] ${p.title}\nSources: ${p.sourceIds.join(", ")}\n${p.content}`
      )
      .join("\n\n");

    const userMessage = [
      pageContext ? `Current Page Context: ${pageContext}` : "",
      `User Question: ${prompt}`,
      "",
      "--- RETRIEVED VERIFIED CONTEXT ---",
      contextBlock,
      "",
      "--- LATEST TELEMETRY SNAPSHOT (MODELLED / LABELLED) ---",
      telemetrySummary,
    ]
      .filter(Boolean)
      .join("\n");

    let answer = "";
    let providerName = "";
    let modelName = "";

    if (geminiKey) {
      const candidateModels = Array.from(
        new Set(
          [
            process.env.GEMINI_MODEL?.trim(),
            "gemini-3.5-flash-lite",
            "gemini-flash-latest",
            "gemini-3-flash-preview",
            "gemini-2.5-flash",
          ].filter((m): m is string => Boolean(m))
        )
      );

      let lastStatus = 502;
      for (const candidate of candidateModels) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
          candidate
        )}:generateContent`;

        const res = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: buildSystemInstruction() }],
            },
            contents: [{ role: "user", parts: [{ text: userMessage }] }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 1100,
            },
          }),
        });

        lastStatus = res.status;
        if (res.ok) {
          const json = (await res.json()) as {
            candidates?: Array<{
              content?: { parts?: Array<{ text?: string }> };
            }>;
          };
          answer =
            json.candidates?.[0]?.content?.parts
              ?.map((p) => p.text ?? "")
              .join("")
              .trim() || "";
          if (answer) {
            modelName = candidate;
            providerName = "Google Gemini";
            break;
          }
        }
        // Try next candidate model on 404 (deprecated/unavailable) or 503 (temporary capacity spike)
        if (res.status !== 404 && res.status !== 503) {
          break;
        }
      }

      if (!answer && !openAiKey) {
        return NextResponse.json(
          {
            error: `AI upstream returned status ${lastStatus}. Please check server key, model name, and quota.`,
          },
          { status: 502 }
        );
      }
    }

    if (!answer && openAiKey) {
      const baseUrl = (
        process.env.OPENAI_BASE_URL?.trim() || "https://api.openai.com/v1"
      ).replace(/\/$/, "");
      modelName = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
      providerName = "OpenAI-Compatible";

      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: modelName,
          temperature: 0.3,
          max_tokens: 1100,
          messages: [
            { role: "system", content: buildSystemInstruction() },
            { role: "user", content: userMessage },
          ],
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: `AI upstream returned status ${res.status}. Please check server key and quota.` },
          { status: 502 }
        );
      }

      const json = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      answer = json.choices?.[0]?.message?.content?.trim() || "";
    }

    if (!answer) {
      return NextResponse.json(
        { error: "AI provider returned an empty response." },
        { status: 502 }
      );
    }

    // Optional Supabase conversation logging (server-side service role only)
    const sb = getSupabaseServerClient();
    if (sb && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      try {
        await sb.from("ai_conversations").insert({
          session_key: sessionKey || "anonymous-session",
          user_prompt: prompt,
          assistant_response: answer,
          cited_source_ids: citations.map((c) => c.sourceId),
          provider: `${providerName}:${modelName}`,
        });
      } catch {
        // Non-blocking audit log failure
      }
    }

    const payload: AiChatResponse = {
      answer,
      citations,
      retrievedContextCount: passages.length,
      provider: providerName,
      model: modelName,
      configured: true,
      notice:
        "AI-generated synthesis grounded in retrieved UBA2806 sources. Verify primary citations before academic or policy citation.",
    };

    return NextResponse.json(payload, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process AI request safely." },
      { status: 500 }
    );
  }
}
