"use server";

import { headers } from "next/headers";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { publicClient } from "@/lib/public-client.server";

// shortcut: in-memory sliding-window rate limiter per instance, upgrade to Redis for multi-instance deployments
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(key) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  if (rateBuckets.size > 1000) rateBuckets.clear();
  rateBuckets.set(key, recent);
  return false;
}

export async function submitEnquiry(input: EnquiryInput) {
  const data = enquirySchema.parse(input);
  if (data.website) return { ok: true }; // silently drop bots

  const h = await headers();
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip")?.trim() || "unknown";
  if (isRateLimited(`ip:${ip}`) || isRateLimited(`email:${data.email.toLowerCase()}`)) {
    throw new Error("Too many submissions. Please wait a few minutes and try again.");
  }

  const sb = publicClient();
  if (!sb) {
    throw new Error("Enquiry submission is temporarily unavailable. Please try again later.");
  }
  const { error } = await sb.from("enquiries").insert({
    full_name: data.full_name,
    country: data.country,
    email: data.email,
    phone: data.phone || null,
    treatment_interest: data.treatment_interest || null,
    treatment_id: data.treatment_id || null,
    message: data.message || null,
    preferred_contact: data.preferred_contact,
    consent: true,
  });
  if (error) {
    console.error("enquiry insert failed", error.message);
    throw new Error("We couldn't save your enquiry. Please try again.");
  }
  return { ok: true };
}
