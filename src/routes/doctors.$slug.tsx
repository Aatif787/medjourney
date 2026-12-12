import { createFileRoute, Link } from "@tanstack/react-router";
import { GraduationCap, Languages, Briefcase, ArrowRight, Video } from "lucide-react";
import { getDoctor } from "@/lib/public.functions";
import {
  Crumbs,
  HospitalCard,
  EmptyState,
  VerificationBadge,
  Initials,
} from "@/components/site/Cards";

export const Route = createFileRoute("/doctors/$slug")({
  loader: ({ params }) => getDoctor({ data: { slug: params.slug } }),
  head: ({ loaderData, params }) => {
    const d = loaderData?.doctor;
    const title =
      d?.seo_title ||
      (d ? `${d.name}${d.title ? `, ${d.title}` : ""} | MedJourney` : "Doctor | MedJourney");
    const desc =
      d?.seo_description || (d?.profile ? String(d.profile).slice(0, 155) : "Doctor profile.");
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "profile" },
        { name: "twitter:card", content: "summary" },
        ...(d?.photo_url?.startsWith("https://")
          ? [
              { property: "og:image", content: d.photo_url },
              { name: "twitter:image", content: d.photo_url },
            ]
          : []),
        ...(d ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [{ rel: "canonical", href: `/doctors/${params.slug}` }],
      scripts: d
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Physician",
                name: d.name,
                description: desc,
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <div className="container-page py-24">
      <EmptyState title="Doctor not found">
        <Link to="/doctors" className="text-primary underline">
          Back to doctors
        </Link>
      </EmptyState>
    </div>
  ),
  component: DoctorPage,
});

function DoctorPage() {
  const { doctor: d, specialties, hospitals, treatments } = Route.useLoaderData();
  return (
    <>
      <section className="border-b bg-surface">
        <div className="container-page py-12 md:py-14" data-enter>
          <Crumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Doctors", to: "/doctors" },
              { label: d.name },
            ]}
          />
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
            {d.photo_url ? (
              <img
                src={d.photo_url}
                alt={`Portrait of ${d.name}`}
                className="h-28 w-28 shrink-0 rounded-full object-cover md:h-32 md:w-32"
              />
            ) : (
              <Initials name={d.name} className="h-28 w-28 text-4xl md:h-32 md:w-32" />
            )}
            <div>
              <h1 className="h-display !text-[clamp(2.1rem,1.5rem+2vw,3.1rem)]">{d.name}</h1>
              {d.title && <p className="mt-2 text-lg text-muted-foreground">{d.title}</p>}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <VerificationBadge status={d.verification_status} />
                {specialties.map((s: any) => (
                  <Link
                    key={s.slug}
                    to="/treatments/category/$slug"
                    params={{ slug: s.slug }}
                    className="rounded-full border bg-card px-3 py-1 text-sm text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16">
        <div className="min-w-0 space-y-14">
          <section>
            <h2 className="h-card !text-2xl">At a glance</h2>
            <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
              {[
                {
                  icon: Briefcase,
                  k: "Experience",
                  v: d.experience_years != null ? `${d.experience_years}+ years` : "—",
                },
                {
                  icon: Languages,
                  k: "Languages",
                  v: d.languages?.length ? d.languages.join(", ") : "—",
                },
                {
                  icon: GraduationCap,
                  k: "Qualifications",
                  v: d.qualifications?.length ? d.qualifications.join(", ") : "—",
                },
              ].map((x) => (
                <div key={x.k} className="bg-card p-5">
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <x.icon className="h-4 w-4" aria-hidden /> {x.k}
                  </dt>
                  <dd className="mt-2 font-semibold text-ink">{x.v}</dd>
                </div>
              ))}
            </dl>
          </section>
          {d.profile && (
            <section>
              <h2 className="h-card !text-2xl">Profile</h2>
              <p className="mt-4 whitespace-pre-line text-[1.0625rem] leading-relaxed text-foreground/85">
                {d.profile}
              </p>
            </section>
          )}
          {treatments.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Treatments</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {treatments.map((t: any) => (
                  <li key={t.slug}>
                    <Link
                      to="/treatments/$slug"
                      params={{ slug: t.slug }}
                      className="inline-flex items-center gap-1.5 rounded-lg border bg-card px-3.5 py-2 text-[0.9375rem] text-ink transition-colors hover:border-primary hover:text-primary"
                    >
                      {t.name} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {hospitals.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Works at</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {hospitals.map((h: any) => (
                  <HospitalCard key={h.id} h={h} />
                ))}
              </div>
            </section>
          )}
        </div>
        <aside className="-order-1 lg:sticky lg:top-32 lg:order-none lg:self-start">
          <div className="card p-6 shadow-soft">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
              <Video className="h-5 w-5" aria-hidden />
            </span>
            <h2 className="mt-4 font-display text-xl font-semibold text-ink">
              Book a consultation
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {d.consultation_details || "Consultations can be arranged through our coordinators."}
            </p>
            <div className="mt-6 grid gap-2.5">
              <Link
                to="/contact"
                search={{ type: "consultation", doctor: d.name }}
                className="btn btn-primary w-full"
              >
                Request a consultation <ArrowRight className="arrow" aria-hidden />
              </Link>
              <Link
                to="/contact"
                search={{ type: "second-opinion", doctor: d.name }}
                className="btn btn-secondary w-full"
              >
                Ask for a second opinion
              </Link>
            </div>
            <p className="mt-5 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
              We confirm the time with you in your own time zone. Please check credentials directly
              with the hospital as well.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
