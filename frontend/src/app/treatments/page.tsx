import Link from "@/components/ui/link";
import { listTreatmentsPage } from "@/lib/api";
import { PageHero, TreatmentCard, EmptyState } from "@/components/site/Cards";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Treatments & Specialties | MedJourney",
  description:
    "Find treatment overviews, answers to common questions, and related hospital and doctor profiles.",
  openGraph: {
    title: "Treatments & Specialties | MedJourney",
    description: "Browse specialties and treatments with plain-language overviews.",
  },
};

export default async function TreatmentsCatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const data = await listTreatmentsPage(q).catch(() => ({ categories: [], treatments: [] }));
  const { categories = [], treatments = [] } = data;

  return (
    <>
      <PageHero eyebrow="Treatments" title="Treatments & specialties">
        Read about the treatments you're considering and the questions you may want to ask your
        doctor. These pages are not medical advice.
      </PageHero>
      <div className="container-page py-12">
        <form role="search" method="GET" action="/treatments" className="flex max-w-lg gap-2">
          <label htmlFor="tq" className="sr-only">
            Search treatments
          </label>
          <input
            id="tq"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search treatments"
            className="h-10 flex-1 rounded-md border bg-card px-3 outline-none focus:border-primary"
          />
          <Button type="submit">Search</Button>
        </form>

        <h2 className="mt-12 text-2xl font-semibold">Specialties</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/treatments/category/${c.slug}`}
              className="rounded-full border bg-card px-4 py-2 text-sm hover:border-primary hover:text-primary transition-colors"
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
