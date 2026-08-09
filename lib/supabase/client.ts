import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase client for use in Client Components ("use client").
 * Only ever uses the public URL + anon key — safe to ship to the browser.
 * Row Level Security policies (see supabase/migrations/0002_policies.sql)
 * are what actually enforce access control, not this client.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
