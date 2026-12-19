import type { Metadata } from "next";
import { Suspense } from "react";
import { listHospitals } from "@/lib/public-data.server";
import { PageHero, HospitalCard, EmptyState } from "@/components/site/Cards";
import { DirectoryPager, HospitalsFilterForm } from "@/components/site/DirectoryControls";

export const metadata: Metadata = {
  title: "Hospital Directory | MedJourney",
  description:
    "Browse hospitals abroad by country and specialty. See facilities, international patient services and accreditation information.",
  openGraph: {
    title: "Hospital Directory | MedJourney",
    description: "Browse hospitals abroad by country and specialty.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/hospitals",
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

export default async function HospitalsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = strParam(sp.q, 100);
  const country = strParam(sp.country, 100);
  const specialty = strParam(sp.specialty, 120);
  const page = pageParam(sp.page);
  const data = await listHospitals({ q, country, specialty, page });

  return (
    <>
      <PageHero eyebrow="Directory" title="Hospitals">
        Look through the profiles by country or specialty. Check credentials, facilities and
        treatment details directly with the hospital before deciding.
      </PageHero>
      <div className="container-page py-12">
        <HospitalsFilterForm
          q={q}
          country={country}
          specialty={specialty}
          countries={data.countries}
          specialties={data.specialties}
        />
        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          {data.total} hospital{data.total === 1 ? "" : "s"}
        </p>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {data.items.length ? (
            data.items.map((h) => <HospitalCard key={h.id} h={h} />)
          ) : (
            <EmptyState title="No hospitals match these filters" />
          )}
        </div>
        <Suspense fallback={null}>
          <DirectoryPager page={data.page} total={data.total} pageSize={data.pageSize} />
        </Suspense>
      </div>
    </>
  );
}
