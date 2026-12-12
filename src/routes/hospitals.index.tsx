import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { listHospitals } from "@/lib/public.functions";
import { safeLoad } from "@/lib/safe-load";
import {
  PageHero,
  HospitalCard,
  EmptyState,
  Pager,
  StartBand,
  DataNotice,
} from "@/components/site/Cards";

const search = z.object({
  q: z.string().max(100).optional(),
  country: z.string().max(100).optional(),
  specialty: z.string().max(120).optional(),
  page: z.number().int().min(1).optional(),
});

export const Route = createFileRoute("/hospitals/")({
  validateSearch: search,
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) =>
    safeLoad(
      () => listHospitals({ data: deps }),
      { items: [], total: 0, page: deps.page ?? 1, pageSize: 9, countries: [], specialties: [] },
      "hospitals",
    ),
  head: () => ({
    meta: [
      { title: "Hospital Directory | MedJourney" },
      {
        name: "description",
        content:
          "Browse hospitals abroad by country and specialty. See facilities, international patient services and accreditation information.",
      },
      { property: "og:title", content: "Hospital Directory | MedJourney" },
      { property: "og:description", content: "Browse hospitals abroad by country and specialty." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/hospitals" }],
  }),
  component: HospitalsPage,
});

function HospitalsPage() {
  const data = Route.useLoaderData();
  const s = Route.useSearch();
  const navigate = useNavigate({ from: "/hospitals/" });
  const filtered = !!(s.q || s.country || s.specialty);
  return (
    <>
      <PageHero
        eyebrow="Hospitals"
        title="Hospitals we work with"
        crumbs={[{ label: "Home", to: "/" }, { label: "Hospitals" }]}
      >
        Compare hospitals by country and specialty. Each profile lists facilities, services for
        international patients and accreditation, with what we have verified marked.
      </PageHero>
      {data.unavailable && <DataNotice />}
      <section className="container-page py-12">
        <form
          role="search"
          className="card grid gap-3 p-3 md:grid-cols-[minmax(0,1fr)_200px_200px_auto]"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const v = (k: string) => f.get(k)?.toString().trim() || undefined;
            navigate({
              search: {
                q: v("q"),
                country: v("country"),
                specialty: v("specialty"),
                page: undefined,
              },
            });
          }}
        >
          <label className="sr-only" htmlFor="hq">
            Hospital name
          </label>
          <input
            id="hq"
            name="q"
            defaultValue={s.q ?? ""}
            placeholder="Search by name"
            className="field"
          />
          <label className="sr-only" htmlFor="hc">
            Country
          </label>
          <select id="hc" name="country" defaultValue={s.country ?? ""} className="field">
            <option value="">All countries</option>
            {data.countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <label className="sr-only" htmlFor="hs">
            Specialty
          </label>
          <select id="hs" name="specialty" defaultValue={s.specialty ?? ""} className="field">
            <option value="">All specialties</option>
            {data.specialties.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">
            Show hospitals
          </button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {data.total} hospital{data.total === 1 ? "" : "s"}
          {filtered && (
            <>
              {" · "}
              <Link to="/hospitals" className="link-draw">
                Clear filters
              </Link>
            </>
          )}
        </p>
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.length ? (
            data.items.map((h) => <HospitalCard key={h.id} h={h} />)
          ) : (
            <EmptyState title="No hospitals match these filters">
              Try fewer filters, or{" "}
              <Link to="/contact" className="text-primary underline">
                ask us to find one for you
              </Link>
              .
            </EmptyState>
          )}
        </div>
        <Pager
          page={data.page}
          total={data.total}
          pageSize={data.pageSize}
          onPage={(p) => navigate({ search: { ...s, page: p } })}
        />
      </section>
      <StartBand
        title="Not sure which hospital to choose?"
        text="Tell us your condition and where you live. A coordinator suggests suitable hospitals and gets a written estimate from each, free."
      />
    </>
  );
}
