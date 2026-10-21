import { getHome, getSettings } from "@/lib/api";
import { HomeClient } from "./home-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MedJourney | Specialized Medical Care & Treatments",
  description:
    "Find information about treatments, accredited hospitals, and expert doctors. Connect with a patient coordinator to discuss your options.",
  openGraph: {
    title: "MedJourney | Specialized Medical Care & Treatments",
    description: "Treatment information and personalized guidance for your medical journey.",
    type: "website",
  },
};

export default async function HomePage() {
  const [data, settings] = await Promise.all([
    getHome().catch(() => ({
      specialties: [],
      hospitals: [],
      doctors: [],
      posts: [],
      treatments: [],
    })),
    getSettings().catch(() => null),
  ]);

  return <HomeClient data={data} settings={settings} />;
}
