import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { ENV } from "../config/env.js";

let _db: ReturnType<typeof drizzle> | null = null;

export function getDb() {
  if (!ENV.DATABASE_URL) {
    return null;
  }
  if (!_db) {
    const client = postgres(ENV.DATABASE_URL);
    _db = drizzle(client);
  }
  return _db;
}
