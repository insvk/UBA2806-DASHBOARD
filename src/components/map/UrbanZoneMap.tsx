"use client";

import React, { useEffect, useRef, useState } from "react";
import type L from "leaflet";
import type { CaseStudy, CityTelemetry } from "@/types/urban-zone";
import { DataQualityBadge } from "@/components/ui/DataQualityBadge";
import { formatUtcShort } from "@/lib/utils";

interface UrbanZoneMapProps {
  study: CaseStudy;
  telemetry?: CityTelemetry;
}

export function UrbanZoneMap({ study, telemetry }: UrbanZoneMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  const [showConceptualScope, setShowConceptualScope] = useState(true);
  const [showStations, setShowStations] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      if (!containerRef.current) return;
      const leaflet = (await import("leaflet")).default;
      if (cancelled || !containerRef.current) return;

      if (!mapRef.current) {
        const map = leaflet.map(containerRef.current, {
          center: [study.coordinates.latitude, study.coordinates.longitude],
          zoom: study.coordinates.zoom,
          scrollWheelZoom: false,
        });

        leaflet
          .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 18,
          })
          .addTo(map);

        mapRef.current = map;
        layerGroupRef.current = leaflet.layerGroup().addTo(map);
      } else {
        mapRef.current.setView(
          [study.coordinates.latitude, study.coordinates.longitude],
          study.coordinates.zoom
        );
      }

      const group = layerGroupRef.current;
      if (!group) return;
      group.clearLayers();

      if (showConceptualScope) {
        leaflet
          .circle([study.coordinates.latitude, study.coordinates.longitude], {
            radius: study.conceptualZoneRadiusKm * 1000,
            color: "#0d9488",
            weight: 2,
            dashArray: "6 6",
            fillColor: "#10b981",
            fillOpacity: 0.08,
          })
          .bindPopup(
            `<strong>Illustrative Corridor Focus (${study.city}, Tamil Nadu)</strong><br/>Radius: ~${study.conceptualZoneRadiusKm} km<br/><em>Not an official legal boundary polygon.</em>`
          )
          .addTo(group);
      }

      if (showStations) {
        for (const pt of study.monitoringPoints) {
          const no2Text =
            telemetry?.latest.nitrogen_dioxide != null
              ? `${telemetry.latest.nitrogen_dioxide} µg/m³`
              : "Unavailable";
          const pm25Text =
            telemetry?.latest.pm2_5 != null
              ? `${telemetry.latest.pm2_5} µg/m³`
              : "Unavailable";

          leaflet
            .circleMarker([pt.latitude, pt.longitude], {
              radius: 8,
              color: "#0f172a",
              weight: 2,
              fillColor:
                telemetry?.qualityStatus === "unavailable"
                  ? "#f43f5e"
                  : "#10b981",
              fillOpacity: 0.9,
            })
            .bindPopup(
              `<div style="min-width:210px">
                <strong>${pt.name}</strong><br/>
                <span style="color:#475569;font-size:11px;">Type: ${pt.stationType.replace(/_/g, " ").toUpperCase()}</span><br/>
                <hr style="margin:6px 0;border-color:#e2e8f0"/>
                <div>Live Grid NO₂: <strong>${no2Text}</strong></div>
                <div>Live Grid PM2.5: <strong>${pm25Text}</strong></div>
                <div style="font-size:11px;color:#64748b;margin-top:4px;">
                  Source: ${telemetry?.providerName ?? "Live Cloud Feed"}<br/>
                  Observed (IST): ${formatUtcShort(telemetry?.observedAt)}
                </div>
                <div style="font-size:11px;color:#475569;margin-top:4px;">${pt.notes}</div>
              </div>`
            )
            .addTo(group);
        }
      }
    }

    void initMap();
    return () => {
      cancelled = true;
    };
  }, [study, telemetry, showConceptualScope, showStations]);

  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            <input
              type="checkbox"
              checked={showStations}
              onChange={(e) => setShowStations(e.target.checked)}
              className="accent-emerald-600"
            />
            CAAQMS &amp; Reference Points ({study.monitoringPoints.length})
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
            <input
              type="checkbox"
              checked={showConceptualScope}
              onChange={(e) => setShowConceptualScope(e.target.checked)}
              className="accent-emerald-600"
            />
            Conceptual Corridor Circle (Illustrative)
          </label>
        </div>

        {telemetry && <DataQualityBadge status={telemetry.qualityStatus} />}
      </div>

      <div
        ref={containerRef}
        className="h-80 w-full rounded-xl border border-slate-200 bg-slate-100"
        aria-label={`Interactive map for ${study.city} monitoring coordinates`}
      />

      <p className="rounded-lg border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-xs text-amber-900">
        <strong>Geospatial Provenance Note:</strong> {study.boundaryDataNote}
      </p>

      {/* Accessible Non-Visual Coordinate & Telemetry Table Alternative */}
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-xs">
          <caption className="sr-only">
            Accessible reference table of {study.city} monitoring coordinates and live telemetry context
          </caption>
          <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-3 py-2.5">Reference / CAAQMS Point</th>
              <th className="px-3 py-2.5">Classification</th>
              <th className="px-3 py-2.5">Coordinates</th>
              <th className="px-3 py-2.5">Live Grid NO₂</th>
              <th className="px-3 py-2.5">Context Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {study.monitoringPoints.map((pt) => (
              <tr key={pt.id}>
                <td className="px-3 py-2.5 font-semibold text-slate-900">
                  {pt.name}
                </td>
                <td className="px-3 py-2.5 uppercase text-slate-600">
                  {pt.stationType.replace(/_/g, " ")}
                </td>
                <td className="px-3 py-2.5 font-mono text-slate-600">
                  {pt.latitude.toFixed(4)}, {pt.longitude.toFixed(4)}
                </td>
                <td className="px-3 py-2.5 font-semibold text-slate-900 tabular-nums">
                  {telemetry?.latest.nitrogen_dioxide != null
                    ? `${telemetry.latest.nitrogen_dioxide} µg/m³`
                    : "Unavailable"}
                </td>
                <td className="px-3 py-2.5 text-slate-600">{pt.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
