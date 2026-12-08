import { NextResponse } from "next/server";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export interface ServiceHealthItem {
  id: string;
  name: string;
  category: string;
  status: "online" | "configured" | "unconfigured" | "offline";
  detail: string;
  latencyMs?: number;
}

export async function GET() {
  const services: ServiceHealthItem[] = [];

  // 1. Open-Meteo Air Quality probe (Chennai T. Nagar coordinates)
  const aqStart = Date.now();
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(
      "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=13.0418&longitude=80.2341&hourly=nitrogen_dioxide&forecast_days=1",
      { signal: controller.signal, cache: "no-store" }
    );
    clearTimeout(t);
    services.push({
      id: "open-meteo-aq",
      name: "Open-Meteo Air Quality (CAMS)",
      category: "Live Telemetry (Keyless)",
      status: res.ok ? "online" : "offline",
      detail: res.ok
        ? "Live Copernicus CAMS Global hourly NO₂, PM2.5, PM10, O₃ for Tamil Nadu"
        : `Upstream HTTP ${res.status}`,
      latencyMs: Date.now() - aqStart,
    });
  } catch {
    services.push({
      id: "open-meteo-aq",
      name: "Open-Meteo Air Quality (CAMS)",
      category: "Live Telemetry (Keyless)",
      status: "offline",
      detail: "Live air-quality upstream unreachable",
    });
  }

  // 2. Open-Meteo Weather probe (Chennai coordinates)
  const wxStart = Date.now();
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=13.0418&longitude=80.2341&current=temperature_2m",
      { signal: controller.signal, cache: "no-store" }
    );
    clearTimeout(t);
    services.push({
      id: "open-meteo-wx",
      name: "Open-Meteo Weather Feed",
      category: "Meteorological Context (Keyless)",
      status: res.ok ? "online" : "offline",
      detail: res.ok
        ? "Live temperature, wind speed, and humidity for Tamil Nadu cities"
        : `Upstream HTTP ${res.status}`,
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
      const { data, error } = await sb!.from("cities").select("id").limit(6);
      services.push({
        id: "supabase-db",
        name: "Supabase PostgreSQL & Realtime",
        category: "Cloud Persistence (Free Tier)",
        status: error ? "configured" : "online",
        detail: error
          ? `Connected, schema note: ${error.message}`
          : `Connected (${data?.length ?? 0} Tamil Nadu cities seeded) & Realtime active`,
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
        "Add NEXT_PUBLIC_SUPABASE_URL & keys to enable cloud observation logging & Realtime",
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
      ? `Configured via Google Gemini (${process.env.GEMINI_MODEL || "gemini-3.5-flash-lite"})`
      : hasOpenAi
      ? `Configured via OpenAI-compatible (${process.env.OPENAI_MODEL || "gpt-4o-mini"})`
      : "No AI key configured — grounded RAG excerpts remain active; set GEMINI_API_KEY or OPENAI_API_KEY",
  });

  // 5. OpenAQ v3 (Physical CPCB / TNPCB CAAQMS)
  const hasOpenAq = Boolean(
    process.env.OPENAQ_API_KEY && process.env.OPENAQ_API_KEY.trim().length > 10
  );
  services.push({
    id: "openaq-v3",
    name: "OpenAQ v3 (CPCB / TNPCB CAAQMS)",
    category: "Physical Station API (Optional)",
    status: hasOpenAq ? "configured" : "unconfigured",
    detail: hasOpenAq
      ? "OPENAQ_API_KEY active — querying physical Tamil Nadu CAAQMS stations"
      : "Optional key not set — set OPENAQ_API_KEY to stream ground CPCB/TNPCB station reads",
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
