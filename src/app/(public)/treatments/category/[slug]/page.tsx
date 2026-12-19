import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSpecialty } from "@/lib/public-data.server";
import {
  PageHero,
  TreatmentCard,
  HospitalCard,
  DoctorCard,
  EmptyState,
  Crumbs,
} from "@/components/site/Cards";
import { Button } from "@/components/ui/button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getSpecialty(slug);
  const name = data?.category.name ?? "Specialty";
  const desc = data?.category.description ?? `Treatments, hospitals and doctors for ${name}.`;
  return {
    title: `${name} Treatment Abroad | MedJourney`,
    description: desc,
    openGraph: {
      title: `${name} | MedJourney`,
      description: desc,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
    },
    alternates: {
      canonical: `/treatments/category/${slug}`,
    },
    ...(data ? {} : { robots: { index: false } }),
  };
}

export default async function SpecialtyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getSpecialty(slug);
  if (!data) notFound();

  const { category, treatments, hospitals, doctors } = data;
  return (
    <>
      <PageHero eyebrow="Specialty" title={category.name}>
        {category.description}
      </PageHero>
      <div className="container-page py-12">
        <Crumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Treatments", href: "/treatments" },
            { label: category.name },
          ]}
        />
        <h2 className="mt-10 text-2xl font-semibold">Treatments</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.length ? (
            treatments.map((t: any) => <TreatmentCard key={t.id} t={t} />)
          ) : (
            <EmptyState title="No treatments listed yet" />
          )}
        </div>
        {hospitals.length > 0 && (
          <>
            <h2 className="mt-14 text-2xl font-semibold">
              Hospitals offering {category.name.toLowerCase()}
            </h2>
            <div className="mt-5 grid gap-6 md:grid-cols-3">
              {hospitals.map((h: any) => (
                <HospitalCard key={h.id} h={h} />
              ))}
            </div>
          </>
        )}
        {doctors.length > 0 && (
          <>
            <h2 className="mt-14 text-2xl font-semibold">Specialists</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {doctors.map((d: any) => (
                <DoctorCard key={d.id} d={d} />
              ))}
            </div>
          </>
        )}
        <div className="mt-14">
          <Button asChild>
            <Link href={`/contact?treatment=${encodeURIComponent(category.name)}`}>
              Ask about {category.name}
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
