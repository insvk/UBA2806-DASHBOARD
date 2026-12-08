import { z } from "zod";
import { CASE_STUDIES } from "@/data/case-studies";
import type {
  CityTelemetry,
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
const CACHE_TTL_MS = 5 * 60 * 1000;

// Deterministic clearly-labelled sample fallback ONLY used if upstream Open-Meteo is unreachable.
const STATIC_SAMPLE_BASELINES: Record<
  string,
  { no2: number; pm25: number; pm10: number; o3: number; eaqi: number; temp: number; wind: number; hum: number }
> = {
  london: { no2: 24.5, pm25: 9.8, pm10: 16.4, o3: 48.0, eaqi: 29, temp: 10.2, wind: 14.5, hum: 76 },
  madrid: { no2: 29.1, pm25: 10.4, pm10: 19.2, o3: 54.0, eaqi: 33, temp: 12.8, wind: 9.2, hum: 62 },
  barcelona: { no2: 26.8, pm25: 11.2, pm10: 21.0, o3: 56.5, eaqi: 35, temp: 14.6, wind: 11.4, hum: 68 },
  oslo: { no2: 11.4, pm25: 6.1, pm10: 11.8, o3: 52.0, eaqi: 21, temp: 3.1, wind: 12.8, hum: 79 },
  ghent: { no2: 19.6, pm25: 9.4, pm10: 16.1, o3: 47.0, eaqi: 26, temp: 9.4, wind: 16.0, hum: 80 },
  paris: { no2: 25.3, pm25: 10.6, pm10: 18.0, o3: 49.5, eaqi: 31, temp: 10.8, wind: 13.1, hum: 74 },
};

function formatHourLabel(iso: string): string {
  const parts = iso.split("T");
  if (parts.length === 2) {
    return `${parts[0].slice(5)} ${parts[1].slice(0, 5)}`;
  }
  return iso;
}

function buildSampleCityTelemetry(
  citySlug: string,
  range: "24h" | "72h" | "7d",
  retrievedAt: string
): CityTelemetry {
  const study = CASE_STUDIES.find((c) => c.slug === citySlug) ?? CASE_STUDIES[0];
  const base = STATIC_SAMPLE_BASELINES[study.slug] ?? STATIC_SAMPLE_BASELINES.london;
  const hoursCount = range === "24h" ? 24 : range === "72h" ? 72 : 168;
  const now = new Date(retrievedAt);

  // Deterministic diurnal curve (NO random numbers)
  const hourly: TelemetryHourlyPoint[] = [];
  for (let i = hoursCount - 1; i >= 0; i--) {
    const dt = new Date(now.getTime() - i * 3600 * 1000);
    const iso = dt.toISOString().slice(0, 16);
    const hour = dt.getUTCHours();
    // Deterministic rush-hour offset pattern
    const diurnalFactor = hour >= 7 && hour <= 9 ? 1.18 : hour >= 17 && hour <= 19 ? 1.22 : hour >= 1 && hour <= 5 ? 0.78 : 1.0;
    hourly.push({
      timestamp: iso,
      label: formatHourLabel(iso),
      nitrogen_dioxide: Number((base.no2 * diurnalFactor).toFixed(1)),
      pm2_5: Number((base.pm25 * (0.95 + 0.08 * (diurnalFactor - 1))).toFixed(1)),
      pm10: Number((base.pm10 * (0.95 + 0.08 * (diurnalFactor - 1))).toFixed(1)),
      ozone: Number((base.o3 * (2 - diurnalFactor * 0.9)).toFixed(1)),
      european_aqi: Math.round(base.eaqi * diurnalFactor),
    });
  }

  const latest = hourly[hourly.length - 1];

  return {
    citySlug: study.slug,
    cityName: study.city,
    country: study.country,
    code: study.code,
    latitude: study.coordinates.latitude,
    longitude: study.coordinates.longitude,
    geographicScope: "City centre illustrative baseline (sample fallback)",
    latest: {
      nitrogen_dioxide: latest?.nitrogen_dioxide ?? null,
      pm2_5: latest?.pm2_5 ?? null,
      pm10: latest?.pm10 ?? null,
      ozone: latest?.ozone ?? null,
      european_aqi: latest?.european_aqi ?? null,
    },
    hourly,
    weather: {
      temperatureC: base.temp,
      windSpeedKmh: base.wind,
      relativeHumidityPct: base.hum,
      observedAt: retrievedAt,
      sourceName: "Sample Fallback Profile",
      qualityStatus: "sample",
    },
    observedAt: retrievedAt,
    retrievedAt,
    providerName: "Static Sample Fallback (Upstream Unavailable)",
    providerUrl: "https://open-meteo.com/en/docs/air-quality-api",
    qualityStatus: "sample",
    caveat:
      "SAMPLE FALLBACK DATA: Live Open-Meteo API request could not complete. Values reflect a static illustrative baseline rather than live measurements.",
  };
}

async function fetchCityFromOpenMeteo(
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
  const timer = setTimeout(() => controller.abort(), 7000);

  try {
    const [aqRes, wxRes] = await Promise.all([
      fetch(aqUrl.toString(), { signal: controller.signal, next: { revalidate: 300 } }),
      fetch(wxUrl.toString(), { signal: controller.signal, next: { revalidate: 300 } }),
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
          label: formatHourLabel(ts),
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

    const weather: WeatherSnapshot = wxJson?.success && wxJson.data.current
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
      code: study.code,
      latitude: study.coordinates.latitude,
      longitude: study.coordinates.longitude,
      geographicScope: `CAMS ~10 m surface grid (${study.coordinates.latitude.toFixed(2)}, ${study.coordinates.longitude.toFixed(2)})`,
      latest: {
        nitrogen_dioxide: latestPoint?.nitrogen_dioxide ?? null,
        pm2_5: latestPoint?.pm2_5 ?? null,
        pm10: latestPoint?.pm10 ?? null,
        ozone: latestPoint?.ozone ?? null,
        european_aqi: latestPoint?.european_aqi ?? null,
      },
      hourly: trimmed,
      weather,
      observedAt: latestPoint ? `${latestPoint.timestamp}Z` : retrievedAt,
      retrievedAt,
      providerName: "Open-Meteo / Copernicus CAMS",
      providerUrl: "https://open-meteo.com/en/docs/air-quality-api",
      qualityStatus: "provisional",
      caveat:
        "Modelled regional surface grid (~10 m) via Copernicus CAMS; kerbside arterial hotspots can exceed grid-cell averages.",
    };
  } finally {
    clearTimeout(timer);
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
    CASE_STUDIES.map((cs) => fetchCityFromOpenMeteo(cs.slug, range, retrievedAt))
  );

  let liveCount = 0;
  const cities: CityTelemetry[] = results.map((res, idx) => {
    const slug = CASE_STUDIES[idx].slug;
    if (res.status === "fulfilled") {
      liveCount++;
      return res.value;
    }
    return buildSampleCityTelemetry(slug, range, retrievedAt);
  });

  const upstreamStatus: TelemetryResponse["upstreamStatus"] =
    liveCount === CASE_STUDIES.length
      ? "live"
      : liveCount > 0
      ? "partial"
      : "sample_fallback";

  const openaqConfigured = Boolean(
    process.env.OPENAQ_API_KEY && process.env.OPENAQ_API_KEY.trim().length > 10
  );

  const payload: TelemetryResponse = {
    cities,
    range,
    retrievedAt,
    upstreamStatus,
    openaqConfigured,
    notice:
      upstreamStatus === "live"
        ? "Live hourly Copernicus CAMS surface data fetched via Open-Meteo (urban background grid; not kerbside sensors)."
        : upstreamStatus === "partial"
        ? "Partial live data: some cities fell back to clearly labelled sample profiles due to upstream timeout."
        : "Sample fallback active: live Open-Meteo upstream could not be reached. Displayed values are static illustrative baselines.",
  };

  telemetryCache.set(range, {
    expiresAt: Date.now() + CACHE_TTL_MS,
    payload,
  });

  return payload;
}
