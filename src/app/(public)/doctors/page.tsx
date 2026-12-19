import type { Metadata } from "next";
import { Suspense } from "react";
import { listDoctors } from "@/lib/public-data.server";
import { PageHero, DoctorCard, EmptyState } from "@/components/site/Cards";
import { DirectoryPager, DoctorsFilterForm } from "@/components/site/DirectoryControls";

export const metadata: Metadata = {
  title: "Doctors & Specialists | MedJourney",
  description:
    "Browse specialist profiles including qualifications, experience, languages and hospital affiliations.",
  openGraph: {
    title: "Doctors & Specialists | MedJourney",
    description: "Browse specialist profiles, qualifications and hospital affiliations.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/doctors",
  },
};

function strParam(v: string | string[] | undefined, max: number) {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined;
}

function pageParam(v: string | string[] | undefined) {
  if (typeof v !== "string") return undefined;
  const n = Number.parseInt(v, 10);
  return Number.isInteger(n) && n >= 1 && n <= 500 ? n : undefined;
}

export default async function DoctorsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = strParam(sp.q, 100);
  const specialty = strParam(sp.specialty, 120);
  const page = pageParam(sp.page);
  const data = await listDoctors({ q, specialty, page });

  return (
    <>
      <PageHero eyebrow="Directory" title="Doctors">
        Get to know the specialists, their experience and the languages they speak. Please confirm
        their credentials directly with the hospital.
      </PageHero>
      <div className="container-page py-12">
        <DoctorsFilterForm q={q} specialty={specialty} specialties={data.specialties} />
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {data.total} doctor{data.total === 1 ? "" : "s"}
        </p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {data.items.length ? (
            data.items.map((d) => <DoctorCard key={d.id} d={d} />)
          ) : (
            <EmptyState title="No doctors match these filters" />
          )}
        </div>
        <Suspense fallback={null}>
          <DirectoryPager page={data.page} total={data.total} pageSize={data.pageSize} />
        </Suspense>
      </div>
    </>
  );
}
