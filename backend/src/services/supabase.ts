import { createClient } from "@supabase/supabase-js";
import { ENV } from "../config/env.js";
import type { Database } from "../types/supabase.js";

const SUPABASE_FETCH_TIMEOUT_MS = 4000;

export const isSupabaseConfigured = Boolean(ENV.SUPABASE_URL && ENV.SUPABASE_PUBLISHABLE_KEY);

function createSupabaseFetch(supabaseKey: string): typeof fetch {
  return (input, init) => {
    if (!isSupabaseConfigured) {
      return Promise.reject(new Error("Database is not configured"));
    }
    const headers = new Headers(
      typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined,
    );

    if (init?.headers) {
      new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    }

    if (
      (supabaseKey.startsWith("sb_publishable_") || supabaseKey.startsWith("sb_secret_")) &&
      headers.get("Authorization") === `Bearer ${supabaseKey}`
    ) {
      headers.delete("Authorization");
    }

    headers.set("apikey", supabaseKey);
    const signal =
      init?.signal ??
      (typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
        ? AbortSignal.timeout(SUPABASE_FETCH_TIMEOUT_MS)
        : undefined);
    return fetch(input, { ...init, headers, signal });
  };
}

const effectiveUrl = ENV.SUPABASE_URL || "http://127.0.0.1:0";
const effectiveKey = ENV.SUPABASE_PUBLISHABLE_KEY || "unconfigured";

/** Public Supabase client (RLS-enforced) */
export const supabasePublic = createClient<Database>(effectiveUrl, effectiveKey, {
  auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
  global: {
    fetch: createSupabaseFetch(effectiveKey),
  },
});

/** Admin Supabase client (service role, bypasses RLS) if configured */
export const supabaseAdmin =
  isSupabaseConfigured && ENV.SUPABASE_SERVICE_ROLE_KEY
    ? createClient<Database>(effectiveUrl, ENV.SUPABASE_SERVICE_ROLE_KEY, {
        auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
        global: {
          fetch: createSupabaseFetch(ENV.SUPABASE_SERVICE_ROLE_KEY),
        },
      })
    : supabasePublic;

export function must<T>(res: { data: T; error: { message: string } | null }): NonNullable<T> {
  if (res.error) throw new Error(res.error.message);
  return res.data as NonNullable<T>;
}
