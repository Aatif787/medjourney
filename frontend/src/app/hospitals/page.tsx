import { HospitalsClient } from "./hospitals-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hospitals in India | Partner Hospital Directory | MedJourney",
  description:
    "Explore 80+ JCI and NABH accredited partner hospitals across India including Max, Fortis, Apollo, Medanta, Artemis, Shalby Sanar, Metro Heart, Marengo Asia, and Yatharth Hospitals.",
  openGraph: {
    title: "Accredited Partner Hospitals in India | MedJourney",
    description:
      "Browse accredited Indian super-speciality hospitals by city, network, and clinical expertise.",
  },
};

export default async function HospitalsDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; city?: string; group?: string }>;
}) {
  const { q, city, group } = await searchParams;
  return (
    <HospitalsClient
      initialQuery={q ?? ""}
      initialCity={city ?? "All"}
      initialGroup={group ?? "All"}
    />
  );
}
