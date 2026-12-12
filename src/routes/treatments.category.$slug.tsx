import { createFileRoute, Link } from "@tanstack/react-router";
import { getSpecialty } from "@/lib/public.functions";
import { ArrowRight } from "lucide-react";
import {
  PageHero,
  TreatmentCard,
  HospitalCard,
  DoctorCard,
  EmptyState,
  StartBand,
} from "@/components/site/Cards";

export const Route = createFileRoute("/treatments/category/$slug")({
  loader: ({ params }) => getSpecialty({ data: { slug: params.slug } }),
  head: ({ loaderData, params }) => {
    const name = loaderData?.category.name ?? "Specialty";
    const desc =
      loaderData?.category.description ?? `Treatments, hospitals and doctors for ${name}.`;
    return {
      meta: [
        { title: `${name} Treatment Abroad | MedJourney` },
        { name: "description", content: desc },
        { property: "og:title", content: `${name} | MedJourney` },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [{ rel: "canonical", href: `/treatments/category/${params.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="container-page py-24">
      <EmptyState title="Specialty not found">
        <Link to="/treatments" className="text-primary underline">
          Browse all treatments
        </Link>
      </EmptyState>
    </div>
  ),
  component: SpecialtyPage,
});

function SpecialtyPage() {
  const { category, treatments, hospitals, doctors } = Route.useLoaderData();
  return (
    <>
      <PageHero
        eyebrow="Specialty"
        title={category.name}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Treatments", to: "/treatments" },
          { label: category.name },
        ]}
        actions={
          <>
            <Link
              to="/contact"
              search={{ treatment: category.name }}
              className="btn btn-primary btn-lg"
            >
              Get a {category.name.toLowerCase()} quote <ArrowRight className="arrow" aria-hidden />
            </Link>
            <Link
              to="/contact"
              search={{ type: "consultation", treatment: category.name }}
              className="btn btn-secondary btn-lg"
            >
              Book a consultation
            </Link>
          </>
        }
      >
        {category.description}
      </PageHero>

      <section className="container-page py-14">
        <h2 className="h-section">Treatments</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.length ? (
            treatments.map((t: any) => <TreatmentCard key={t.id} t={t} />)
          ) : (
            <EmptyState title="No treatments listed yet">
              <Link
                to="/contact"
                search={{ treatment: category.name }}
                className="text-primary underline"
              >
                Ask us about {category.name.toLowerCase()}
              </Link>
            </EmptyState>
          )}
        </div>
      </section>

      {hospitals.length > 0 && (
        <section className="border-t bg-surface py-14">
          <div className="container-page">
            <h2 className="h-section">Hospitals for {category.name.toLowerCase()}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {hospitals.map((h: any) => (
                <HospitalCard key={h.id} h={h} />
              ))}
            </div>
          </div>
        </section>
      )}

      {doctors.length > 0 && (
        <section className="container-page py-14">
          <h2 className="h-section">Specialists</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((d: any) => (
              <DoctorCard key={d.id} d={d} />
            ))}
          </div>
        </section>
      )}

      <StartBand
        title={`Questions about ${category.name.toLowerCase()} treatment?`}
        treatment={category.name}
      />
    </>
  );
}
