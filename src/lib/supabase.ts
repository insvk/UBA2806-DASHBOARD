import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const isConfiguredUrl = (val?: string): val is string =>
  Boolean(val && val.startsWith("https://") && !val.includes("your-project-id"));

const isConfiguredKey = (val?: string): val is string =>
  Boolean(val && val.length > 20 && !val.includes("your-supabase"));

export function isSupabaseConfigured(): boolean {
  return (
    isConfiguredUrl(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    isConfiguredKey(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

let browserClient: SupabaseClient | null = null;

export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (typeof window === "undefined") return null;

  if (!browserClient) {
    browserClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        realtime: {
          params: { eventsPerSecond: 2 },
        },
      }
    );
  }
  return browserClient;
}

export function getSupabaseServerClient(): SupabaseClient | null {
  if (!isConfiguredUrl(process.env.NEXT_PUBLIC_SUPABASE_URL)) return null;

  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const key = isConfiguredKey(serviceKey)
    ? serviceKey
    : isConfiguredKey(anonKey)
    ? anonKey
    : null;

  if (!key) return null;

  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
