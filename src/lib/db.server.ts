import postgres from "postgres";

/** ISO 8601 like Supabase returned, so `<time dateTime>` and `new Date()` keep working. */
const toIso = (v: string) => v.replace(" ", "T").replace(/([+-]\d\d)$/, "$1:00");

let client: postgres.Sql | null = null;

/**
 * Shared PostgreSQL client for server functions. Reads DATABASE_URL (Neon, a VPS or local).
 * Created on first use so a missing variable fails the query, not the whole server.
 */
export function db(): postgres.Sql {
  if (client) return client;
  const url = process.env["DATABASE_URL"];
  if (!url) throw new Error("DATABASE_URL is not set");
  client = postgres(url, {
    max: 5,
    prepare: false, // required behind Neon's pgbouncer pooler
    connect_timeout: 8,
    idle_timeout: 20,
    types: {
      timestamptz: { to: 1184, from: [1184], serialize: (x: unknown) => x, parse: toIso },
    },
  });
  return client;
}
