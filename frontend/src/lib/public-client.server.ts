import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const SUPABASE_FETCH_TIMEOUT_MS = 4000;

/** Server-side publishable client for public (RLS-limited) reads and enquiry inserts; null when unconfigured. */
export function publicClient() {
  const url =
    process.env["SUPABASE_URL"] ||
    process.env["NEXT_PUBLIC_SUPABASE_URL"] ||
    process.env["VITE_SUPABASE_URL"];
  const key =
    process.env["SUPABASE_PUBLISHABLE_KEY"] ||
    process.env["NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"] ||
    process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

  if (!url || !key) return null;

  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
          h.delete("Authorization");
        h.set("apikey", key);
        const signal =
          init?.signal ??
          (typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
            ? AbortSignal.timeout(SUPABASE_FETCH_TIMEOUT_MS)
            : undefined);
        return fetch(input, { ...init, headers: h, signal });
      },
    },
  });
}
