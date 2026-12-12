import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { listTreatmentsPage } from "@/lib/public.functions";
import { safeLoad } from "@/lib/safe-load";
import { Search, ArrowRight } from "lucide-react";
import {
  PageHero,
  TreatmentCard,
  EmptyState,
  SpecialtyIcon,
  StartBand,
  DataNotice,
} from "@/components/site/Cards";

export const Route = createFileRoute("/treatments/")({
  validateSearch: z.object({ q: z.string().max(100).optional() }),
  loaderDeps: ({ search }) => ({ q: search.q }),
  loader: ({ deps }) =>
    safeLoad(
      () => listTreatmentsPage({ data: { q: deps.q } }),
      { categories: [], treatments: [] },
      "treatments",
    ),
  head: () => ({
    meta: [
      { title: "Treatments & Specialties | MedJourney" },
      {
        name: "description",
        content:
          "Find treatment overviews, answers to common questions, and related hospital and doctor profiles.",
      },
      { property: "og:title", content: "Treatments & Specialties | MedJourney" },
      {
        property: "og:description",
        content: "Browse specialties and treatments with plain-language overviews.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/treatments" }],
  }),
  component: TreatmentsPage,
});

function TreatmentsPage() {
  const { categories, treatments, unavailable } = Route.useLoaderData();
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/treatments/" });
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Treatments and specialties"
        crumbs={[{ label: "Home", to: "/" }, { label: "Treatments" }]}
        actions={
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const v = new FormData(e.currentTarget).get("q")?.toString().trim();
              navigate({ search: { q: v || undefined } });
            }}
            className="flex w-full max-w-xl items-center gap-2 rounded-xl border border-input bg-card p-1.5 focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10"
          >
            <label htmlFor="tq" className="sr-only">
              Search treatments
            </label>
            <Search className="ml-3 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
            <input
              id="tq"
              name="q"
              defaultValue={q ?? ""}
              placeholder="Search a treatment"
              className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
            <button type="submit" className="btn btn-primary shrink-0">
              Search
            </button>
          </form>
        }
      >
        Plain-language overviews of the treatments you may be considering, with the questions worth
        asking your doctor. These pages are general information, not medical advice.
      </PageHero>

      {unavailable && <DataNotice />}
      <section className="container-page py-14">
        <h2 className="h-card !text-2xl">Browse by specialty</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c: any) => (
            <Link
              key={c.id}
              to="/treatments/category/$slug"
              params={{ slug: c.slug }}
              className="card-link group flex-row items-center gap-4 p-4"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                <SpecialtyIcon name={c.icon} className="h-5 w-5" />
              </span>
              <span className="flex-1 font-semibold text-ink">{c.name}</span>
              <ArrowRight className="card-arrow h-4 w-4 text-primary" aria-hidden />
            </Link>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="h-card !text-2xl">{q ? `Results for “${q}”` : "All treatments"}</h2>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {treatments.length} treatment{treatments.length === 1 ? "" : "s"}
            {q && (
              <>
                {" · "}
                <Link to="/treatments" className="link-draw">
                  Clear search
                </Link>
              </>
            )}
          </p>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.length ? (
            treatments.map((t: any) => <TreatmentCard key={t.id} t={t} />)
          ) : (
            <EmptyState title="No treatments match that search">
              Try a different word, or{" "}
              <Link to="/contact" search={{ type: "question" }} className="text-primary underline">
                ask a coordinator
              </Link>
              . We can help with treatments not listed here.
            </EmptyState>
          )}
        </div>
      </section>
      <StartBand />
    </>
  );
}
