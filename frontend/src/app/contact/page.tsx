import { Suspense } from "react";
import { listTreatmentOptions } from "@/lib/api";
import { ContactClient } from "./contact-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Request an Estimate | MedJourney",
  description:
    "Complete an adaptive medical intake or request an estimate from accredited international hospitals.",
  openGraph: {
    title: "Request an Estimate | MedJourney",
    description: "Send a clinical assessment — a coordinator will reply with hospital and price options.",
  },
};

export default async function ContactPage() {
  const treatments = await listTreatmentOptions().catch(() => []);
  return (
    <Suspense fallback={<div className="min-h-screen py-24 text-center">Loading...</div>}>
      <ContactClient treatments={treatments} />
    </Suspense>
  );
}
