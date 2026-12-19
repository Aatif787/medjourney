import "server-only";
import { headers } from "next/headers";

export async function getRequestOrigin(): Promise<string> {
  const h = await headers();
  const fwdHost = h.get("x-forwarded-host");
  const host = fwdHost || h.get("host");
  if (!host) return "http://localhost:3000";
  const proto = h.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}
