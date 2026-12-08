import { NextResponse } from "next/server";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";

export interface ServiceHealthItem {
  id: string;
  name: string;
  category: string;
  status: "online" | "configured" | "fallback" | "unconfigured" | "offline";
  detail: string;
  latencyMs?: number;
}

export async function GET() {
  const services: ServiceHealthItem[] = [];

  // 1. Open-Meteo Air Quality probe
  const aqStart = Date.now();
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=51.5074&longitude=-0.1278&hourly=nitrogen_dioxide&forecast_days=1",
      { signal: controller.signal, cache: "no-store" }
    );
    clearTimeout(t);
    services.push({
      id: "open-meteo-aq",
      name: "Open-Meteo Air Quality (CAMS)",
      category: "Live Telemetry (Keyless)",
      status: res.ok ? "online" : "offline",
      detail: res.ok
        ? "Copernicus CAMS hourly NO₂, PM2.5, PM10, O₃ active"
        : `HTTP ${res.status}`,
      latencyMs: Date.now() - aqStart,
    });
  } catch {
    services.push({
      id: "open-meteo-aq",
      name: "Open-Meteo Air Quality (CAMS)",
      category: "Live Telemetry (Keyless)",
      status: "fallback",
      detail: "Upstream unreachable — deterministic sample fallback available",
    });
  }

  // 2. Open-Meteo Weather probe
  const wxStart = Date.now();
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=51.5074&longitude=-0.1278&current=temperature_2m",
      { signal: controller.signal, cache: "no-store" }
    );
    clearTimeout(t);
    services.push({
      id: "open-meteo-wx",
      name: "Open-Meteo Weather Feed",
      category: "Meteorological Context (Keyless)",
      status: res.ok ? "online" : "offline",
      detail: res.ok
        ? "Temperature, wind speed, and humidity context active"
        : `HTTP ${res.status}`,
      latencyMs: Date.now() - wxStart,
    });
  } catch {
    services.push({
      id: "open-meteo-wx",
      name: "Open-Meteo Weather Feed",
      category: "Meteorological Context (Keyless)",
      status: "offline",
      detail: "Weather upstream unreachable",
    });
  }

  // 3. Supabase Cloud DB + Realtime
  const sbConfigured = isSupabaseConfigured();
  if (sbConfigured) {
    const sb = getSupabaseServerClient();
    const sbStart = Date.now();
    try {
      const { error } = await sb!.from("cities").select("id").limit(1);
      services.push({
        id: "supabase-db",
        name: "Supabase PostgreSQL & Realtime",
        category: "Cloud Persistence (Free Tier)",
        status: error ? "configured" : "online",
        detail: error
          ? `Connected, schema check note: ${error.message}`
          : "Connected to cloud PostgreSQL & Realtime channels",
        latencyMs: Date.now() - sbStart,
      });
    } catch {
      services.push({
        id: "supabase-db",
        name: "Supabase PostgreSQL & Realtime",
        category: "Cloud Persistence (Free Tier)",
        status: "configured",
        detail: "Credentials present; awaiting schema migration or network",
      });
    }
  } else {
    services.push({
      id: "supabase-db",
      name: "Supabase PostgreSQL & Realtime",
      category: "Cloud Persistence (Free Tier)",
      status: "unconfigured",
      detail:
        "Optional env vars not set — using local browser storage + verified seed registry",
    });
  }

  // 4. AI Research Engine
  const hasGemini = Boolean(
    process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 10
  );
  const hasOpenAi = Boolean(
    process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim().length > 10
  );

  services.push({
    id: "ai-assistant",
    name: "Grounded AI Research Engine",
    category: "Server-Side LLM + RAG",
    status: hasGemini || hasOpenAi ? "online" : "unconfigured",
    detail: hasGemini
      ? `Configured via Google Gemini (${process.env.GEMINI_MODEL || "gemini-2.5-flash"})`
      : hasOpenAi
      ? `Configured via OpenAI-compatible (${process.env.OPENAI_MODEL || "gpt-4o-mini"})`
      : "No AI key configured — grounded RAG excerpts remain active; set GEMINI_API_KEY or OPENAI_API_KEY",
  });

  // 5. OpenAQ v3 (Optional)
  const hasOpenAq = Boolean(
    process.env.OPENAQ_API_KEY && process.env.OPENAQ_API_KEY.trim().length > 10
  );
  services.push({
    id: "openaq-v3",
    name: "OpenAQ v3 Station Network",
    category: "Physical Station API (Optional)",
    status: hasOpenAq ? "configured" : "unconfigured",
    detail: hasOpenAq
      ? "OPENAQ_API_KEY configured on server"
      : "Optional key not set — Open-Meteo CAMS provides primary keyless air quality",
  });

  const activeCount = services.filter(
    (s) => s.status === "online" || s.status === "configured"
  ).length;

  return NextResponse.json({
    checkedAt: new Date().toISOString(),
    activeCount,
    totalCount: services.length,
    services,
  });
}
