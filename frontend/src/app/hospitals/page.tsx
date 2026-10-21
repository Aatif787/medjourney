import { listHospitals } from "@/lib/api";
import { PageHero, HospitalCard, EmptyState, Pager } from "@/components/site/Cards";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hospital Directory | MedJourney",
  description:
    "Browse hospitals abroad by country and specialty. See facilities, international patient services and accreditation information.",
  openGraph: {
    title: "Hospital Directory | MedJourney",
    description: "Browse hospitals abroad by country and specialty.",
  },
};

export default async function HospitalsDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; country?: string; specialty?: string; page?: string }>;
}) {
  const { q, country, specialty, page: pageStr } = await searchParams;
  const page = Math.max(1, parseInt(pageStr || "1", 10) || 1);

  const data = await listHospitals({ q, country, specialty, page }).catch(() => ({
    items: [],
    total: 0,
    page: 1,
    pageSize: 9,
    countries: [],
    specialties: [],
  }));

  return (
    <>
      <PageHero eyebrow="Directory" title="Hospitals">
        Look through the profiles by country or specialty. Check credentials, facilities and
        treatment details directly with the hospital before deciding.
      </PageHero>
      <div className="container-page py-12">
        <form
          role="search"
          method="GET"
          action="/hospitals"
          className="grid gap-3 border-y py-4 md:grid-cols-[minmax(0,1fr)_180px_180px_auto]"
        >
          <label className="sr-only" htmlFor="hq">
            Hospital name
          </label>
          <input
            id="hq"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search by name"
            className="h-10 rounded-md border bg-background px-3 outline-none focus:border-primary"
          />
          <label className="sr-only" htmlFor="hc">
            Country
          </label>
          <select
            id="hc"
            name="country"
            defaultValue={country ?? ""}
            className="h-10 rounded-md border bg-background px-3 outline-none focus:border-primary"
          >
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
          <select
            id="hs"
            name="specialty"
            defaultValue={specialty ?? ""}
            className="h-10 rounded-md border bg-background px-3 outline-none focus:border-primary"
          >
            <option value="">All specialties</option>
            {data.specialties.map((c: any) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <Button type="submit" className="h-10">
            Filter
          </Button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {data.total} hospital{data.total === 1 ? "" : "s"}
        </p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {data.items.length ? (
            data.items.map((h: any) => <HospitalCard key={h.id} h={h} />)
          ) : (
            <EmptyState title="No hospitals match these filters" />
          )}
        </div>
      </div>
    </>
  );
}
