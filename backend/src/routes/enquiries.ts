import { Router } from "express";
import { z } from "zod";
import { isSupabaseConfigured, supabasePublic } from "../services/supabase.js";

export const enquiriesRouter = Router();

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

export const enquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(150),
  country: z.string().trim().min(2, "Please enter your country").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  treatment_interest: z.string().trim().max(200).optional().or(z.literal("")),
  treatment_id: z.string().uuid().optional().or(z.literal("")),
  message: z.string().trim().max(3000).optional().or(z.literal("")),
  preferred_contact: z.enum(["email", "phone", "whatsapp"]),
  consent: z.literal(true, { errorMap: () => ({ message: "Consent is required" }) }),
  website: z.string().max(0).optional(), // honeypot
});

enquiriesRouter.post("/", async (req, res, next) => {
  try {
    const raw = req.body?.data ? req.body.data : req.body;
    const data = enquirySchema.parse(raw);

    if (data.website) {
      // Silently drop bots
      res.json({ ok: true });
      return;
    }

    const fwd = req.headers["x-forwarded-for"];
    const clientIp = (Array.isArray(fwd) ? fwd[0] : fwd?.split(",")[0])?.trim() || req.ip || "unknown";
    if (isRateLimited(`ip:${clientIp}`) || isRateLimited(`email:${data.email.toLowerCase()}`)) {
      res.status(429).json({ error: "Too many submissions. Please wait a few minutes and try again." });
      return;
    }

    if (!isSupabaseConfigured) {
      res.status(503).json({ error: "Enquiry submission is temporarily unavailable. Please try again later." });
      return;
    }

    const { error } = await supabasePublic.from("enquiries").insert({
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
      console.error("Enquiry insert failed:", error.message);
      res.status(500).json({ error: "We couldn't save your enquiry. Please try again." });
      return;
    }

    res.json({ ok: true });
  } catch (err) {
    if (err instanceof z.ZodError) {
      res.status(400).json({ error: "Invalid form input", details: err.errors });
      return;
    }
    next(err);
  }
});
