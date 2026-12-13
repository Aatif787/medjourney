import { Suspense } from "react";
import { listTreatmentOptions } from "@/lib/api";
import { ContactClient } from "./contact-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Medical Consultation | MedJourney",
  description:
    "Submit your clinical enquiry or medical records for specialist review with accredited international hospitals.",
  openGraph: {
    title: "Medical Consultation & Case Review | MedJourney",
    description: "Send a clinical assessment — an international patient coordinator will reply with hospital and doctor options.",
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
