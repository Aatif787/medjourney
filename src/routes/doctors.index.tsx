import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { listDoctors } from "@/lib/public.functions";
import { safeLoad } from "@/lib/safe-load";
import {
  PageHero,
  DoctorCard,
  EmptyState,
  Pager,
  StartBand,
  DataNotice,
} from "@/components/site/Cards";

const search = z.object({
  q: z.string().max(100).optional(),
  specialty: z.string().max(120).optional(),
  page: z.number().int().min(1).optional(),
});

export const Route = createFileRoute("/doctors/")({
  validateSearch: search,
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) =>
    safeLoad(
      () => listDoctors({ data: deps }),
      { items: [], total: 0, page: deps.page ?? 1, pageSize: 9, specialties: [] },
      "doctors",
    ),
  head: () => ({
    meta: [
      { title: "Doctors & Specialists | MedJourney" },
      {
        name: "description",
        content:
          "Browse specialist profiles including qualifications, experience, languages and hospital affiliations.",
      },
      { property: "og:title", content: "Doctors & Specialists | MedJourney" },
      {
        property: "og:description",
        content: "Browse specialist profiles, qualifications and hospital affiliations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/doctors" }],
  }),
  component: DoctorsPage,
});

function DoctorsPage() {
  const data = Route.useLoaderData();
  const s = Route.useSearch();
  const navigate = useNavigate({ from: "/doctors/" });
  const filtered = !!(s.q || s.specialty);
  return (
    <>
      <PageHero
        eyebrow="Doctors"
        title="Specialists you can talk to before you travel"
        crumbs={[{ label: "Home", to: "/" }, { label: "Doctors" }]}
      >
        See each doctor's experience, qualifications and languages, then book a video consultation.
        Verification status is shown on every profile.
      </PageHero>
      {data.unavailable && <DataNotice />}
      <section className="container-page py-12">
        <form
          role="search"
          className="card grid gap-3 p-3 md:grid-cols-[minmax(0,1fr)_240px_auto]"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            navigate({
              search: {
                q: f.get("q")?.toString().trim() || undefined,
                specialty: f.get("specialty")?.toString() || undefined,
                page: undefined,
              },
            });
          }}
        >
          <label className="sr-only" htmlFor="dq">
            Doctor name
          </label>
          <input
            id="dq"
            name="q"
            defaultValue={s.q ?? ""}
            placeholder="Search by name"
            className="field"
          />
          <label className="sr-only" htmlFor="ds">
            Specialty
          </label>
          <select id="ds" name="specialty" defaultValue={s.specialty ?? ""} className="field">
            <option value="">All specialties</option>
            {data.specialties.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">
            Show doctors
          </button>
        </form>
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {data.total} doctor{data.total === 1 ? "" : "s"}
          {filtered && (
            <>
              {" · "}
              <Link to="/doctors" className="link-draw">
                Clear filters
              </Link>
            </>
          )}
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.length ? (
            data.items.map((d) => <DoctorCard key={d.id} d={d} />)
          ) : (
            <EmptyState title="No doctors match these filters" />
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
        title="Want us to suggest a specialist?"
        text="Describe your condition and we'll propose a suitable doctor and arrange a consultation at a time that works in your time zone."
      />
    </>
  );
}
