"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  BarChart3,
  BookOpen,
  FileCheck2,
  Globe2,
  Home,
  Info,
  LayoutDashboard,
  MapPin,
  Menu,
  Radio,
  RefreshCw,
  Scale,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTelemetry } from "@/components/providers/TelemetryProvider";
import { CASE_STUDIES } from "@/data/case-studies";
import { ETHICAL_DIMENSIONS, GLOSSARY_TERMS } from "@/data/framework";
import { ACADEMIC_METADATA, INDIAN_LEGAL_FRAMEWORK } from "@/data/ppt-framework";
import { SOURCE_REGISTRY } from "@/data/sources";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        href: "/",
        icon: <LayoutDashboard className="h-4 w-4" />,
      },
      {
        label: "Live Dashboard",
        href: "/live",
        icon: <Activity className="h-4 w-4" />,
      },
      {
        label: "Comparisons",
        href: "/compare",
        icon: <BarChart3 className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "URBAN ZONES",
    items: [
      {
        label: "Case Studies",
        href: "/case-studies",
        icon: <MapPin className="h-4 w-4" />,
        badge: "6",
      },
      {
        label: "Learn: Challenge",
        href: "/learn",
        icon: <BookOpen className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      {
        label: "AI Research",
        href: "/ai",
        icon: <Sparkles className="h-4 w-4" />,
        badge: "AI",
      },
      {
        label: "EZDF & Policy Lab",
        href: "/ezdf",
        icon: <ShieldCheck className="h-4 w-4" />,
        badge: "NEW",
      },
      {
        label: "Ethical Framework",
        href: "/framework",
        icon: <Scale className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "RESEARCH & CLOUD",
    items: [
      {
        label: "Methodology",
        href: "/methodology",
        icon: <FileCheck2 className="h-4 w-4" />,
      },
      {
        label: "API & Cloud Status",
        href: "/status",
        icon: <Server className="h-4 w-4" />,
      },
      {
        label: "About Project",
        href: "/about",
        icon: <Info className="h-4 w-4" />,
      },
    ],
  },
];

interface SearchEntry {
  id: string;
  kind: "City Case" | "Framework" | "Glossary" | "Source" | "Route";
  title: string;
  subtitle: string;
  href: string;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { telemetry, loading, refreshAll } = useTelemetry();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchIndex = useMemo<SearchEntry[]>(() => {
    const entries: SearchEntry[] = [];
    for (const cs of CASE_STUDIES) {
      entries.push({
        id: `cs-${cs.slug}`,
        kind: "City Case",
        title: `${cs.city} (${cs.country}) — ${cs.policyName}`,
        subtitle: `${cs.interventionType} · ${cs.summary.slice(0, 85)}...`,
        href: `/case-studies/${cs.slug}`,
      });
    }
    for (const dim of ETHICAL_DIMENSIONS) {
      entries.push({
        id: `dim-${dim.id}`,
        kind: "Framework",
        title: `${dim.order}. ${dim.title}`,
        subtitle: dim.summary.slice(0, 85),
        href: `/framework#${dim.id}`,
      });
    }
    for (const g of GLOSSARY_TERMS) {
      entries.push({
        id: `gl-${g.term}`,
        kind: "Glossary",
        title: g.term,
        subtitle: g.definition.slice(0, 85),
        href: `/learn#glossary`,
      });
    }
    for (const law of INDIAN_LEGAL_FRAMEWORK) {
      entries.push({
        id: `law-${law.id}`,
        kind: "Framework",
        title: law.title,
        subtitle: `${law.authority} — ${law.role.slice(0, 75)}...`,
        href: `/ezdf`,
      });
    }
    for (const src of SOURCE_REGISTRY) {
      entries.push({
        id: `src-${src.id}`,
        kind: "Source",
        title: src.title,
        subtitle: `${src.publisher} (${src.publishedDate})`,
        href: `/methodology#sources`,
      });
    }
    return entries;
  }, []);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 8);
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, searchIndex]);

  const isLive = telemetry?.upstreamStatus === "live";
  const isPartial = telemetry?.upstreamStatus === "partial";

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0b0f14] text-slate-300 select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between border-b border-[#1c2430] px-4 py-4">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-emerald-400/30 bg-white p-0.5 shadow-sm">
            <Image
              src="https://images.squarespace-cdn.com/content/v1/6268bb18d74de925d9ff1bb9/afb1eaa4-6ab6-4d8a-b4f7-6ccd0a0776d9/Saveetha+simats.png"
              alt="SIMATS Saveetha Engineering Logo"
              width={40}
              height={40}
              unoptimized
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold tracking-tight text-white">
              UrbanZone
            </div>
            <div className="truncate text-[10px] font-medium uppercase tracking-[0.08em] text-slate-400">
              UBA2806 · TAMIL NADU
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Categorized Navigation */}
      <nav
        aria-label="Primary navigation"
        className="flex-1 space-y-5 overflow-y-auto px-3 py-4"
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <div className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              {group.title}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors",
                        isActive
                          ? "border border-emerald-500/25 bg-[#102a1f] text-emerald-400"
                          : "border border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-100"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            isActive ? "text-emerald-400" : "text-slate-500"
                          )}
                        >
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </span>

                      {item.badge && (
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 text-[10px] font-bold uppercase",
                            item.badge === "AI"
                              ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
                              : "bg-slate-800 text-slate-300"
                          )}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Facility / Cloud Cards matching ParkFlow template */}
      <div className="space-y-2.5 border-t border-[#1c2430] p-3">
        <div className="rounded-lg border border-[#1c2430] bg-[#121821] px-3 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-400">
              <Home className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-white">
                {ACADEMIC_METADATA.institution}
              </div>
              <div className="truncate text-[11px] text-slate-400">
                {ACADEMIC_METADATA.studentName} · {ACADEMIC_METADATA.registerNo}
              </div>
            </div>
          </div>
        </div>

        <Link
          href="/status"
          onClick={() => setMobileOpen(false)}
          className={cn(
            "flex items-center gap-2 rounded-lg border px-3 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors",
            isLive
              ? "border-emerald-500/30 bg-emerald-950/40 text-emerald-400 hover:bg-emerald-950/60"
              : isPartial
              ? "border-teal-500/30 bg-teal-950/40 text-teal-300"
              : "border-rose-500/30 bg-rose-950/30 text-rose-400"
          )}
        >
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              isLive
                ? "bg-emerald-400"
                : isPartial
                ? "bg-teal-400"
                : "bg-rose-400"
            )}
            aria-hidden="true"
          />
          {loading
            ? "SYNCING FEEDS..."
            : isLive
            ? "CONNECTED · LIVE"
            : isPartial
            ? "PARTIAL TELEMETRY"
            : "FEED UNAVAILABLE"}
        </Link>

        <div className="px-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-600">
          URBANZONE CONTROL · V1.0
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-[#1c2430] lg:block lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-[80vw]">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top White Utility Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3 flex-1 max-w-xl">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex w-full max-w-md items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-left text-xs text-slate-400 transition-colors hover:border-slate-300 hover:bg-white"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                <span className="truncate">
                  Search cities, policies, ethical dimensions, or sources...
                </span>
              </span>
              <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 sm:inline-block">
                ⌘ K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/live"
              className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-700 hover:bg-slate-100 sm:inline-flex"
            >
              <Radio
                className={cn(
                  "h-3 w-3",
                  isLive ? "text-emerald-600" : "text-amber-500"
                )}
              />
              {isLive ? "LIVE MONITORING" : "FEED UNAVAILABLE"}
            </Link>

            <button
              type="button"
              onClick={() => void refreshAll(true)}
              disabled={loading}
              title="Refresh live urban feeds"
              aria-label="Refresh live urban feeds"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", loading && "animate-spin")}
              />
            </button>

            <Link
              href="/about"
              title="About UBA2806 Capstone"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
            >
              UZ
            </Link>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1360px]">{children}</div>
        </main>

        {/* Grounded Research Footer */}
        <footer className="border-t border-slate-200/80 bg-white px-4 py-4 text-xs text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Globe2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>
                <strong>{ACADEMIC_METADATA.institution} · {ACADEMIC_METADATA.courseCode}</strong> — {ACADEMIC_METADATA.projectTitle} ({ACADEMIC_METADATA.studentName}, {ACADEMIC_METADATA.registerNo}; Guide: {ACADEMIC_METADATA.guideName}).
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/methodology" className="hover:text-slate-900 underline-offset-2 hover:underline">
                Sources &amp; Provenance
              </Link>
              <Link href="/status" className="hover:text-slate-900 underline-offset-2 hover:underline">
                Cloud Status
              </Link>
              <Link href="/about" className="hover:text-slate-900 underline-offset-2 hover:underline">
                Licensing &amp; Scope
              </Link>
            </div>
          </div>
        </footer>
      </div>

      {/* Command Palette Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 p-4 pt-20 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Global search"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 border-b border-slate-200 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a city, policy, ethical dimension, glossary term, or citation..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded border border-slate-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-500 hover:bg-slate-50"
              >
                ESC
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
              {filteredResults.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  No matching research records for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filteredResults.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                      router.push(entry.href);
                    }}
                    className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-slate-900">
                        {entry.title}
                      </div>
                      <div className="truncate text-xs text-slate-500">
                        {entry.subtitle}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-600">
                      {entry.kind}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
