import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Globe, Phone, Mail, Check, ArrowRight } from "lucide-react";
import { getHospital } from "@/lib/public.functions";
import {
  Crumbs,
  DoctorCard,
  TreatmentCard,
  EmptyState,
  VerificationBadge,
  StartBand,
} from "@/components/site/Cards";
import { editorialImage } from "@/lib/editorial-images";

export const Route = createFileRoute("/hospitals/$slug")({
  loader: ({ params }) => getHospital({ data: { slug: params.slug } }),
  head: ({ loaderData, params }) => {
    const h = loaderData?.hospital;
    const title =
      h?.seo_title ||
      (h
        ? `${h.name} — ${[h.city, h.country].filter(Boolean).join(", ")} | MedJourney`
        : "Hospital | MedJourney");
    const desc =
      h?.seo_description || (h?.overview ? String(h.overview).slice(0, 155) : "Hospital profile.");
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(h?.cover_url?.startsWith("https://")
          ? [
              { property: "og:image", content: h.cover_url },
              { name: "twitter:image", content: h.cover_url },
            ]
          : []),
        ...(h ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [{ rel: "canonical", href: `/hospitals/${params.slug}` }],
      scripts: h
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Hospital",
                name: h.name,
                description: desc,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: h.address,
                  addressLocality: h.city,
                  addressCountry: h.country,
                },
                url: h.website || undefined,
                telephone: h.phone || undefined,
              }),
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <div className="container-page py-24">
      <EmptyState title="Hospital not found">
        <Link to="/hospitals" className="text-primary underline">
          Back to directory
        </Link>
      </EmptyState>
    </div>
  ),
  component: HospitalPage,
});

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-ink">
          <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
          {i}
        </li>
      ))}
    </ul>
  );
}

function HospitalPage() {
  const { hospital: h, specialties, treatments, doctors } = Route.useLoaderData();
  const accreditations: { name: string; status: string }[] = Array.isArray(h.accreditations)
    ? h.accreditations
    : [];
  const image = editorialImage(h.cover_url);
  const gallery = (h.gallery ?? []).filter(
    (source: string) => !editorialImage(source)?.illustrative,
  );
  const place = [h.city, h.country].filter(Boolean).join(", ");
  return (
    <>
      <section className="border-b bg-surface">
        <div className="container-page grid gap-10 py-12 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div data-enter>
            <Crumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Hospitals", to: "/hospitals" },
                { label: h.name },
              ]}
            />
            <div className="mt-8 flex items-center gap-4">
              {h.logo_url && (
                <img
                  src={h.logo_url}
                  alt={`${h.name} logo`}
                  className="h-14 w-14 rounded-lg border bg-card object-contain"
                />
              )}
              {place && (
                <p className="flex items-center gap-1.5 text-[0.9375rem] text-muted-foreground">
                  <MapPin className="h-4 w-4" aria-hidden />
                  {place}
                </p>
              )}
            </div>
            <h1 className="h-display mt-3 !text-[clamp(2.1rem,1.5rem+2vw,3.1rem)]">{h.name}</h1>
            {specialties.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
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
            )}
            <div className="btn-stack mt-8 flex flex-wrap gap-3">
              <Link to="/contact" search={{ hospital: h.name }} className="btn btn-primary btn-lg">
                Get a quote from this hospital <ArrowRight className="arrow" aria-hidden />
              </Link>
              <Link
                to="/contact"
                search={{ type: "consultation", hospital: h.name }}
                className="btn btn-secondary btn-lg"
              >
                Book a consultation
              </Link>
            </div>
          </div>
          <div data-enter>
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-muted">
              {image && (
                <img
                  src={image.url}
                  alt={image.alt ?? `${h.name} building`}
                  className="h-full w-full object-cover"
                />
              )}
              {image?.illustrative && (
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink">
                  Illustrative photo · not this hospital
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16">
        <div className="min-w-0 space-y-14">
          {h.overview && (
            <section>
              <h2 className="h-card !text-2xl">Overview</h2>
              <p className="mt-4 whitespace-pre-line text-[1.0625rem] leading-relaxed text-foreground/85">
                {h.overview}
              </p>
            </section>
          )}
          {gallery.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Photos</h2>
              <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
                {gallery.map((g: string, i: number) => (
                  <img
                    key={i}
                    src={g}
                    alt={`${h.name} photo ${i + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-lg object-cover"
                  />
                ))}
              </div>
            </section>
          )}
          {h.facilities?.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Facilities</h2>
              <List items={h.facilities} />
            </section>
          )}
          {h.international_services?.length > 0 && (
            <section className="rounded-xl bg-surface p-6 md:p-8">
              <h2 className="h-card !text-2xl">For international patients</h2>
              <List items={h.international_services} />
            </section>
          )}
          {treatments.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Treatments</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {treatments.map((t: any) => (
                  <TreatmentCard key={t.id} t={t} />
                ))}
              </div>
            </section>
          )}
          {doctors.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Doctors at this hospital</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {doctors.map((d: any) => (
                  <DoctorCard key={d.id} d={d} />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
          <div className="card p-6">
            <h2 className="text-base font-semibold text-ink">Accreditation</h2>
            {accreditations.length ? (
              <ul className="mt-4 space-y-4">
                {accreditations.map((a, i) => (
                  <li key={i}>
                    <p className="text-[0.9375rem] text-ink">{a.name}</p>
                    <VerificationBadge status={a.status} className="mt-1.5" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                No accreditation information provided yet.
              </p>
            )}
            <p className="mt-5 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
              “Verified” means our team has checked the claim with the accrediting body. Please also
              confirm it independently.
            </p>
          </div>
          {(h.phone || h.email || h.website) && (
            <div className="card p-6 text-[0.9375rem]">
              <h2 className="text-base font-semibold text-ink">Hospital contact</h2>
              <ul className="mt-4 space-y-2.5 text-muted-foreground">
                {h.phone && (
                  <li className="flex items-center gap-2">
                    <Phone className="h-4 w-4 shrink-0" aria-hidden />
                    {h.phone}
                  </li>
                )}
                {h.email && (
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden />
                    {h.email}
                  </li>
                )}
                {h.website && (
                  <li className="flex items-center gap-2">
                    <Globe className="h-4 w-4 shrink-0" aria-hidden />
                    <a
                      href={h.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-draw"
                    >
                      Hospital website
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-4 border-t pt-4 text-xs text-muted-foreground">
                Your coordinator can contact the hospital for you and ask for a written estimate.
              </p>
            </div>
          )}
        </aside>
      </div>
      <StartBand
        title={`Thinking about treatment at ${h.name.replace(/^\[DEMO\]\s*/, "")}?`}
        text="We ask the hospital for a written estimate and arrange a consultation with the right specialist. Free, with no commitment."
      />
    </>
  );
}
