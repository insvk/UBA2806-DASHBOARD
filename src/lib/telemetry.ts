import { z } from "zod";
import { CASE_STUDIES } from "@/data/case-studies";
import { getSupabaseServerClient } from "@/lib/supabase";
import type {
  CityTelemetry,
  OpenAqStationReading,
  TelemetryHourlyPoint,
  TelemetryResponse,
  WeatherSnapshot,
} from "@/types/urban-zone";

const AirQualitySchema = z.object({
  hourly: z.object({
    time: z.array(z.string()),
    pm2_5: z.array(z.number().nullable()).optional(),
    pm10: z.array(z.number().nullable()).optional(),
    nitrogen_dioxide: z.array(z.number().nullable()).optional(),
    ozone: z.array(z.number().nullable()).optional(),
    european_aqi: z.array(z.number().nullable()).optional(),
  }),
});

const WeatherSchema = z.object({
  current: z
    .object({
      time: z.string(),
      temperature_2m: z.number().nullable().optional(),
      relative_humidity_2m: z.number().nullable().optional(),
      wind_speed_10m: z.number().nullable().optional(),
    })
    .optional(),
});

interface CacheEntry {
  expiresAt: number;
  payload: TelemetryResponse;
}

const telemetryCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 3 * 60 * 1000;

function formatIstHourLabel(isoGmt: string): string {
  const dt = new Date(`${isoGmt}Z`);
  if (Number.isNaN(dt.getTime())) return isoGmt;
  return dt.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  });
}

function buildUnavailableTelemetry(
  citySlug: string,
  retrievedAt: string,
  reason: string
): CityTelemetry {
  const study = CASE_STUDIES.find((c) => c.slug === citySlug) ?? CASE_STUDIES[0];
  return {
    citySlug: study.slug,
    cityName: study.city,
    country: study.country,
    region: study.region,
    code: study.code,
    latitude: study.coordinates.latitude,
    longitude: study.coordinates.longitude,
    geographicScope: "Live upstream unavailable",
    latest: {
      nitrogen_dioxide: null,
      pm2_5: null,
      pm10: null,
      ozone: null,
      european_aqi: null,
    },
    hourly: [],
    weather: {
      temperatureC: null,
      windSpeedKmh: null,
      relativeHumidityPct: null,
      observedAt: null,
      sourceName: "Open-Meteo Weather API",
      qualityStatus: "unavailable",
    },
    openaqStations: [],
    observedAt: null,
    retrievedAt,
    providerName: "Live Upstream Unreachable",
    providerUrl: "https://open-meteo.com/en/docs/air-quality-api",
    qualityStatus: "unavailable",
    caveat: `Real-time telemetry could not be retrieved (${reason}). No static fallback values are substituted.`,
  };
}

async function fetchOpenAqStations(
  lat: number,
  lon: number
): Promise<OpenAqStationReading[]> {
  const apiKey = process.env.OPENAQ_API_KEY?.trim();
  if (!apiKey || apiKey.length < 10) return [];

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const locUrl = new URL("https://api.openaq.org/v3/locations");
    locUrl.searchParams.set("coordinates", `${lat},${lon}`);
    locUrl.searchParams.set("radius", "25000");
    locUrl.searchParams.set("limit", "2");

    const locRes = await fetch(locUrl.toString(), {
      headers: { "X-API-Key": apiKey },
      signal: controller.signal,
      cache: "no-store",
    });
    if (!locRes.ok) return [];
    const locJson = (await locRes.json()) as {
      results?: Array<{
        id: number;
        name: string;
        sensors?: Array<{ id: number; parameter: { name: string; units: string } }>;
      }>;
    };

    const readings: OpenAqStationReading[] = [];
    for (const loc of locJson.results ?? []) {
      const latestRes = await fetch(
        `https://api.openaq.org/v3/locations/${loc.id}/latest`,
        {
          headers: { "X-API-Key": apiKey },
          signal: controller.signal,
          cache: "no-store",
        }
      );
      if (!latestRes.ok) continue;
      const latestJson = (await latestRes.json()) as {
        results?: Array<{
          sensorsId: number;
          value: number;
          datetime?: { utc?: string };
        }>;
      };
      for (const m of latestJson.results ?? []) {
        const sensorMeta = loc.sensors?.find((s) => s.id === m.sensorsId);
        if (!sensorMeta) continue;
        readings.push({
          locationId: loc.id,
          locationName: loc.name,
          parameter: sensorMeta.parameter.name,
          value: Number(m.value.toFixed(1)),
          unit: sensorMeta.parameter.units,
          observedAt: m.datetime?.utc ?? new Date().toISOString(),
        });
      }
    }
    return readings.slice(0, 6);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCityLive(
  slug: string,
  range: "24h" | "72h" | "7d",
  retrievedAt: string
): Promise<CityTelemetry> {
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) throw new Error(`Unknown city slug: ${slug}`);

  const pastDays = range === "24h" ? 1 : range === "72h" ? 3 : 7;
  const maxPoints = range === "24h" ? 24 : range === "72h" ? 72 : 168;

  const aqUrl = new URL("https://air-quality-api.open-meteo.com/v1/air-quality");
  aqUrl.searchParams.set("latitude", String(study.coordinates.latitude));
  aqUrl.searchParams.set("longitude", String(study.coordinates.longitude));
  aqUrl.searchParams.set(
    "hourly",
    "pm2_5,pm10,nitrogen_dioxide,ozone,european_aqi"
  );
  aqUrl.searchParams.set("past_days", String(pastDays));
  aqUrl.searchParams.set("forecast_days", "1");
  aqUrl.searchParams.set("timezone", "GMT");

  const wxUrl = new URL("https://api.open-meteo.com/v1/forecast");
  wxUrl.searchParams.set("latitude", String(study.coordinates.latitude));
  wxUrl.searchParams.set("longitude", String(study.coordinates.longitude));
  wxUrl.searchParams.set(
    "current",
    "temperature_2m,relative_humidity_2m,wind_speed_10m"
  );
  wxUrl.searchParams.set("timezone", "GMT");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);

  try {
    const [aqRes, wxRes, openaqStations] = await Promise.all([
      fetch(aqUrl.toString(), { signal: controller.signal, cache: "no-store" }),
      fetch(wxUrl.toString(), { signal: controller.signal, cache: "no-store" }),
      fetchOpenAqStations(
        study.coordinates.latitude,
        study.coordinates.longitude
      ),
    ]);

    if (!aqRes.ok) {
      throw new Error(`Open-Meteo AQ HTTP ${aqRes.status}`);
    }

    const aqParsed = AirQualitySchema.parse(await aqRes.json());
    const wxJson = wxRes.ok ? WeatherSchema.safeParse(await wxRes.json()) : null;

    const nowMs = Date.now();
    const allTimes = aqParsed.hourly.time;
    const points: TelemetryHourlyPoint[] = [];

    for (let i = 0; i < allTimes.length; i++) {
      const ts = allTimes[i];
      const tsMs = Date.parse(`${ts}Z`);
      if (!Number.isNaN(tsMs) && tsMs <= nowMs) {
        points.push({
          timestamp: ts,
          label: formatIstHourLabel(ts),
          nitrogen_dioxide: aqParsed.hourly.nitrogen_dioxide?.[i] ?? null,
          pm2_5: aqParsed.hourly.pm2_5?.[i] ?? null,
          pm10: aqParsed.hourly.pm10?.[i] ?? null,
          ozone: aqParsed.hourly.ozone?.[i] ?? null,
          european_aqi: aqParsed.hourly.european_aqi?.[i] ?? null,
        });
      }
    }

    const trimmed = points.slice(-maxPoints);
    const latestPoint = trimmed[trimmed.length - 1];

    const weather: WeatherSnapshot =
      wxJson?.success && wxJson.data.current
        ? {
            temperatureC: wxJson.data.current.temperature_2m ?? null,
            windSpeedKmh: wxJson.data.current.wind_speed_10m ?? null,
            relativeHumidityPct: wxJson.data.current.relative_humidity_2m ?? null,
            observedAt: `${wxJson.data.current.time}Z`,
            sourceName: "Open-Meteo Weather API",
            qualityStatus: "provisional",
          }
        : {
            temperatureC: null,
            windSpeedKmh: null,
            relativeHumidityPct: null,
            observedAt: null,
            sourceName: "Open-Meteo Weather API",
            qualityStatus: "unavailable",
          };

    return {
      citySlug: study.slug,
      cityName: study.city,
      country: study.country,
      region: study.region,
      code: study.code,
      latitude: study.coordinates.latitude,
      longitude: study.coordinates.longitude,
      geographicScope: `CAMS Global ~10 m surface grid (${study.coordinates.latitude.toFixed(2)}, ${study.coordinates.longitude.toFixed(2)})`,
      latest: {
        nitrogen_dioxide: latestPoint?.nitrogen_dioxide ?? null,
        pm2_5: latestPoint?.pm2_5 ?? null,
        pm10: latestPoint?.pm10 ?? null,
        ozone: latestPoint?.ozone ?? null,
        european_aqi: latestPoint?.european_aqi ?? null,
      },
      hourly: trimmed,
      weather,
      openaqStations,
      observedAt: latestPoint ? `${latestPoint.timestamp}Z` : retrievedAt,
      retrievedAt,
      providerName:
        openaqStations.length > 0
          ? "Open-Meteo CAMS + OpenAQ (TNPCB/CPCB)"
          : "Open-Meteo / Copernicus CAMS Global",
      providerUrl: "https://open-meteo.com/en/docs/air-quality-api",
      qualityStatus: "provisional",
      caveat:
        "Live Copernicus CAMS modelled surface background for Tamil Nadu coordinates; roadside traffic & industrial hotspots (e.g., Manali, SIDCO) may exceed grid averages.",
    };
  } finally {
    clearTimeout(timer);
  }
}

async function persistLiveToSupabase(cities: CityTelemetry[]): Promise<number> {
  const sb = getSupabaseServerClient();
  if (!sb || !process.env.SUPABASE_SERVICE_ROLE_KEY) return 0;

  const rows: Array<{
    city_id: string;
    indicator_id: string;
    value: number;
    unit: string;
    geographic_scope: string;
    observed_at: string;
    retrieved_at: string;
    source_id: string;
    quality_status: string;
  }> = [];

  for (const c of cities) {
    if (!c.observedAt || c.qualityStatus === "unavailable") continue;
    const pairs: Array<[string, number | null, string]> = [
      ["nitrogen_dioxide", c.latest.nitrogen_dioxide, "µg/m³"],
      ["pm2_5", c.latest.pm2_5, "µg/m³"],
      ["pm10", c.latest.pm10, "µg/m³"],
      ["ozone", c.latest.ozone, "µg/m³"],
    ];
    for (const [indicatorId, val, unit] of pairs) {
      if (val !== null) {
        rows.push({
          city_id: c.citySlug,
          indicator_id: indicatorId,
          value: val,
          unit,
          geographic_scope: c.geographicScope,
          observed_at: c.observedAt,
          retrieved_at: c.retrievedAt,
          source_id: "open-meteo-aq-api",
          quality_status: c.qualityStatus,
        });
      }
    }
  }

  if (rows.length === 0) return 0;

  try {
    const { error } = await sb
      .from("indicator_observations")
      .upsert(rows, { onConflict: "city_id,indicator_id,observed_at" });
    return error ? 0 : rows.length;
  } catch {
    return 0;
  }
}

export async function getAllCitiesTelemetry(
  range: "24h" | "72h" | "7d" = "24h",
  forceRefresh = false
): Promise<TelemetryResponse> {
  const cached = telemetryCache.get(range);
  if (!forceRefresh && cached && cached.expiresAt > Date.now()) {
    return cached.payload;
  }

  const retrievedAt = new Date().toISOString();
  const results = await Promise.allSettled(
    CASE_STUDIES.map((cs) => fetchCityLive(cs.slug, range, retrievedAt))
  );

  let liveCount = 0;
  const cities: CityTelemetry[] = results.map((res, idx) => {
    const slug = CASE_STUDIES[idx].slug;
    if (res.status === "fulfilled") {
      liveCount++;
      return res.value;
    }
    return buildUnavailableTelemetry(
      slug,
      retrievedAt,
      res.reason instanceof Error ? res.reason.message : "Upstream timeout"
    );
  });

  const supabaseSyncedCount = await persistLiveToSupabase(cities);

  const upstreamStatus: TelemetryResponse["upstreamStatus"] =
    liveCount === CASE_STUDIES.length
      ? "live"
      : liveCount > 0
      ? "partial"
      : "unavailable";

  const openaqConfigured = Boolean(
    process.env.OPENAQ_API_KEY && process.env.OPENAQ_API_KEY.trim().length > 10
  );

  const payload: TelemetryResponse = {
    cities,
    range,
    retrievedAt,
    upstreamStatus,
    openaqConfigured,
    supabaseSyncedCount,
    notice:
      upstreamStatus === "live"
        ? "100% Live cloud telemetry active via Open-Meteo Copernicus CAMS (IST timestamps) — zero static fallback numbers."
        : upstreamStatus === "partial"
        ? "Partial live telemetry: unavailable cities display N/A rather than static fallback values."
        : "Live telemetry upstream unreachable. Values shown as Unavailable rather than synthetic placeholders.",
  };

  if (liveCount > 0) {
    telemetryCache.set(range, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload,
    });
  }

  return payload;
}
