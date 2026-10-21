import { createClient } from "@supabase/supabase-js";
import { ENV } from "../config/env.js";
import type { Database } from "../types/supabase.js";

function createSupabaseFetch(supabaseKey: string): typeof fetch {
  return (input, init) => {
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
    return fetch(input, { ...init, headers });
  };
}

/** Public Supabase client (RLS-enforced) */
export const supabasePublic = createClient<Database>(
  ENV.SUPABASE_URL,
  ENV.SUPABASE_PUBLISHABLE_KEY,
  {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: createSupabaseFetch(ENV.SUPABASE_PUBLISHABLE_KEY),
    },
  },
);

/** Admin Supabase client (service role, bypasses RLS) if configured */
export const supabaseAdmin = ENV.SUPABASE_SERVICE_ROLE_KEY
  ? createClient<Database>(ENV.SUPABASE_URL, ENV.SUPABASE_SERVICE_ROLE_KEY, {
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
