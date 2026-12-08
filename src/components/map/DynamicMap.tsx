"use client";

import dynamic from "next/dynamic";

export const DynamicUrbanZoneMap = dynamic(
  () => import("@/components/map/UrbanZoneMap").then((m) => m.UrbanZoneMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-80 w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-500">
        Loading OpenStreetMap spatial layers...
      </div>
    ),
  }
);
