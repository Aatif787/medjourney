import { TreatmentsClient } from "./treatments-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Treatments & Procedures | MedJourney",
  description:
    "Explore comprehensive surgical and medical procedures across 22+ specialties including Cardiology, Oncology, Neurology, Orthopaedics, and Organ Transplants in India.",
  openGraph: {
    title: "Treatments & Procedures | MedJourney",
    description: "Browse medical procedures across all major specialties with leading Indian doctors.",
  },
};

export default async function TreatmentsCatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return <TreatmentsClient initialQuery={q ?? ""} />;
}
