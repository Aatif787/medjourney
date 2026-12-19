import type { Metadata } from "next";
import { listTreatmentOptions } from "@/lib/public-data.server";
import { ContactView } from "@/components/site/DirectoryControls";

export const metadata: Metadata = {
  title: "Contact & Request an Estimate | MedJourney",
  description:
    "Complete an adaptive medical intake or request an estimate from accredited international hospitals.",
  openGraph: {
    title: "Request an Estimate | MedJourney",
    description: "Send a clinical assessment — a coordinator will reply with hospital and price options.",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ treatment?: string }>;
}) {
  const sp = await searchParams;
  const treatment = typeof sp.treatment === "string" ? sp.treatment.slice(0, 200) : undefined;
  const treatments = await listTreatmentOptions();
  return <ContactView treatments={treatments} presetTreatment={treatment} />;
}
