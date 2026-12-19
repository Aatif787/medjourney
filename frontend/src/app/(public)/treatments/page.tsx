import type { Metadata } from "next";
import Link from "next/link";
import { listTreatmentsPage } from "@/lib/public-data.server";
import { PageHero, TreatmentCard, EmptyState } from "@/components/site/Cards";
import { TreatmentsSearchForm } from "@/components/site/DirectoryControls";

export const metadata: Metadata = {
  title: "Treatments & Specialties | MedJourney",
  description:
    "Find treatment overviews, answers to common questions, and related hospital and doctor profiles.",
  openGraph: {
    title: "Treatments & Specialties | MedJourney",
    description: "Browse specialties and treatments with plain-language overviews.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/treatments",
  },
};

export default async function TreatmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.slice(0, 100) || undefined : undefined;
  const { categories, treatments } = await listTreatmentsPage({ q });

  return (
    <>
      <PageHero eyebrow="Treatments" title="Treatments & specialties">
        Read about the treatments you're considering and the questions you may want to ask your
        doctor. These pages are not medical advice.
      </PageHero>
      <div className="container-page py-12">
        <TreatmentsSearchForm q={q} />

        <h2 className="mt-12 text-2xl font-semibold">Specialties</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/treatments/category/${c.slug}`}
              className="rounded-full border bg-card px-4 py-2 text-sm hover:border-primary hover:text-primary"
            >
              {c.name}
            </Link>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-semibold">
          {q ? `Results for “${q}”` : "All treatments"}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {treatments.length ? (
            treatments.map((t: any) => <TreatmentCard key={t.id} t={t} />)
          ) : (
            <EmptyState title="No treatments found">
              Try a different search, or{" "}
              <Link href="/contact" className="text-primary underline">
                ask a coordinator
              </Link>
              .
            </EmptyState>
          )}
        </div>
      </div>
    </>
  );
}
