import Link from "@/components/ui/link";
import { listDoctors } from "@/lib/api";
import { PageHero, DoctorCard, EmptyState } from "@/components/site/Cards";
import { Button } from "@/components/ui/button";
import { MEDICAL_SPECIALTIES } from "@/lib/medical-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Doctors & Specialists | MedJourney",
  description:
    "Browse specialist profiles including qualifications, experience, languages and hospital affiliations.",
  openGraph: {
    title: "Doctors & Specialists | MedJourney",
    description: "Browse specialist profiles, qualifications and hospital affiliations.",
  },
};

export default async function DoctorsDirectoryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; specialty?: string; page?: string }>;
}) {
  const { q, specialty, page: pageStr } = await searchParams;
  const page = Math.max(1, parseInt(pageStr || "1", 10) || 1);

  const data = await listDoctors({ q, specialty, page }).catch(() => ({
    items: [],
    total: 0,
    page: 1,
    pageSize: 9,
    specialties: [],
  }));

  return (
    <>
      <PageHero eyebrow="Directory" title="Doctors">
        Get to know the specialists, their experience and the languages they speak. Please confirm
        their credentials directly with the hospital.
      </PageHero>
      <div className="container-page py-12">
        <form
          role="search"
          method="GET"
          action="/doctors"
          className="grid gap-3 border-y py-4 md:grid-cols-[minmax(0,1fr)_220px_auto]"
        >
          <label className="sr-only" htmlFor="dq">
            Doctor name
          </label>
          <input
            id="dq"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search by name"
            className="h-10 rounded-md border bg-background px-3 outline-none focus:border-primary"
          />
          <label className="sr-only" htmlFor="ds">
            Specialty
          </label>
          <select
            id="ds"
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
          {data.total} doctor{data.total === 1 ? "" : "s"}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {MEDICAL_SPECIALTIES.map((spec) => (
            <Link
              key={spec.id}
              href={`/contact?specialty=${encodeURIComponent(spec.id)}`}
              className="rounded-full border border-sky-200 bg-sky-50/70 px-3 py-1 text-xs font-semibold text-ink hover:border-primary hover:bg-primary hover:text-white transition-colors"
            >
              {spec.doctorType}
            </Link>
          ))}
        </div>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {data.items.length ? (
            data.items.map((d: any) => <DoctorCard key={d.id} d={d} />)
          ) : (
            <EmptyState title="No doctors match these filters" />
          )}
        </div>
      </div>
    </>
  );
}
