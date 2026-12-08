"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { TelemetryResponse } from "@/types/urban-zone";
import type { ServiceHealthItem } from "@/app/api/health/route";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase";

interface HealthPayload {
  checkedAt: string;
  activeCount: number;
  totalCount: number;
  services: ServiceHealthItem[];
}

interface TelemetryContextValue {
  telemetry: TelemetryResponse | null;
  health: HealthPayload | null;
  loading: boolean;
  error: string | null;
  range: "24h" | "72h" | "7d";
  setRange: (r: "24h" | "72h" | "7d") => void;
  refreshAll: (force?: boolean) => Promise<void>;
  realtimeState: "connected" | "local_only" | "connecting";
}

const TelemetryContext = createContext<TelemetryContextValue | null>(null);

export function TelemetryProvider({ children }: { children: React.ReactNode }) {
  const [telemetry, setTelemetry] = useState<TelemetryResponse | null>(null);
  const [health, setHealth] = useState<HealthPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [range, setRange] = useState<"24h" | "72h" | "7d">("24h");
  const [realtimeState, setRealtimeState] = useState<
    "connected" | "local_only" | "connecting"
  >(isSupabaseConfigured() ? "connecting" : "local_only");

  const fetchData = useCallback(
    async (selectedRange: "24h" | "72h" | "7d", force = false) => {
      setLoading(true);
      setError(null);
      try {
        const telUrl = `/api/telemetry?range=${selectedRange}${force ? "&refresh=1" : ""}`;
        const [telRes, healthRes] = await Promise.all([
          fetch(telUrl),
          fetch("/api/health"),
        ]);

        if (!telRes.ok) {
          throw new Error(`Telemetry API returned ${telRes.status}`);
        }

        const telData = (await telRes.json()) as TelemetryResponse;
        setTelemetry(telData);

        if (healthRes.ok) {
          const healthData = (await healthRes.json()) as HealthPayload;
          setHealth(healthData);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch urban telemetry."
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    void fetchData(range, false);
  }, [range, fetchData]);

  // Optional Supabase Realtime subscription with clean teardown
  useEffect(() => {
    const sb = getSupabaseBrowserClient();
    if (!sb) {
      setRealtimeState("local_only");
      return;
    }

    setRealtimeState("connecting");
    const channel = sb
      .channel("uba2806-realtime-observations")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "indicator_observations" },
        () => {
          void fetchData(range, true);
        }
      )
      .subscribe((status) => {
        if (status === "SUBSCRIBED") {
          setRealtimeState("connected");
        } else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          setRealtimeState("local_only");
        }
      });

    return () => {
      void sb.removeChannel(channel);
    };
  }, [fetchData, range]);

  const refreshAll = useCallback(
    async (force = true) => {
      await fetchData(range, force);
    },
    [fetchData, range]
  );

  const value = useMemo(
    () => ({
      telemetry,
      health,
      loading,
      error,
      range,
      setRange,
      refreshAll,
      realtimeState,
    }),
    [telemetry, health, loading, error, range, refreshAll, realtimeState]
  );

  return (
    <TelemetryContext.Provider value={value}>
      {children}
    </TelemetryContext.Provider>
  );
}

export function useTelemetry(): TelemetryContextValue {
  const ctx = useContext(TelemetryContext);
  if (!ctx) {
    throw new Error("useTelemetry must be used within TelemetryProvider");
  }
  return ctx;
}
