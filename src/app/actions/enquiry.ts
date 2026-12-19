"use server";

import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { publicClient } from "@/lib/public-client.server";

export async function submitEnquiry(input: EnquiryInput) {
  const data = enquirySchema.parse(input);
  if (data.website) return { ok: true }; // silently drop bots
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
