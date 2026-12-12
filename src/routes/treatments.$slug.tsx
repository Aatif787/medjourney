import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, ArrowRight, Check } from "lucide-react";
import { getTreatment } from "@/lib/public.functions";
import { PageHero, HospitalCard, DoctorCard, EmptyState, StartBand } from "@/components/site/Cards";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/treatments/$slug")({
  loader: ({ params }) => getTreatment({ data: { slug: params.slug } }),
  head: ({ loaderData, params }) => {
    const t = loaderData?.treatment;
    const title = t?.seo_title || (t ? `${t.name} Abroad | MedJourney` : "Treatment | MedJourney");
    const desc = t?.seo_description || t?.summary || "Treatment overview, procedures and FAQs.";
    const faqs: { q: string; a: string }[] = Array.isArray(t?.faqs) ? t.faqs : [];
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(t ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [{ rel: "canonical", href: `/treatments/${params.slug}` }],
      scripts: t
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "MedicalProcedure",
                name: t.name,
                description: desc,
              }),
            },
            ...(faqs.length
              ? [
                  {
                    type: "application/ld+json",
                    children: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "FAQPage",
                      mainEntity: faqs.map((f) => ({
                        "@type": "Question",
                        name: f.q,
                        acceptedAnswer: { "@type": "Answer", text: f.a },
                      })),
                    }),
                  },
                ]
              : []),
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <div className="container-page py-24">
      <EmptyState title="Treatment not found">
        <Link to="/treatments" className="text-primary underline">
          Browse treatments
        </Link>
      </EmptyState>
    </div>
  ),
  component: TreatmentPage,
});

function TreatmentPage() {
  const { treatment: t, hospitals, doctors } = Route.useLoaderData();
  const faqs: { q: string; a: string }[] = Array.isArray(t.faqs) ? t.faqs : [];
  const hasPrice = t.show_price && t.price_from != null;
  return (
    <>
      <PageHero
        eyebrow={t.category?.name ?? "Treatment"}
        title={t.name}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Treatments", to: "/treatments" },
          ...(t.category
            ? [
                {
                  label: t.category.name,
                  to: "/treatments/category/$slug",
                  params: { slug: t.category.slug },
                },
              ]
            : []),
          { label: t.name },
        ]}
      >
        {t.summary}
      </PageHero>

      <div className="container-page grid gap-12 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16">
        <div className="min-w-0 space-y-14">
          {t.overview && (
            <section>
              <h2 className="h-card !text-2xl">Overview</h2>
              <p className="mt-4 whitespace-pre-line text-[1.0625rem] leading-relaxed text-foreground/85">
                {t.overview}
              </p>
            </section>
          )}
          {t.procedures?.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">What it may involve</h2>
              <ol className="mt-5 divide-y rounded-xl border bg-card">
                {t.procedures.map((p: string, i: number) => (
                  <li key={p} className="flex items-center gap-4 px-5 py-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                      {i + 1}
                    </span>
                    <span className="text-ink">{p}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
          {faqs.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Frequently asked questions</h2>
              <Accordion type="single" collapsible className="mt-4 border-t">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`f${i}`}>
                    <AccordionTrigger className="py-5 text-left text-base font-semibold text-ink hover:no-underline">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}
          {hospitals.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Hospitals offering this treatment</h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {hospitals.map((h: any) => (
                  <HospitalCard key={h.id} h={h} />
                ))}
              </div>
            </section>
          )}
          {doctors.length > 0 && (
            <section>
              <h2 className="h-card !text-2xl">Specialists for this treatment</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {doctors.map((d: any) => (
                  <DoctorCard key={d.id} d={d} />
                ))}
              </div>
            </section>
          )}
          <div className="flex gap-3 rounded-xl bg-surface p-5 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <p>{t.disclaimer || "This page is general information only and not medical advice."}</p>
          </div>
        </div>

        <aside className="-order-1 lg:sticky lg:top-32 lg:order-none lg:self-start">
          <div className="card p-6 shadow-soft">
            {hasPrice ? (
              <>
                <p className="text-sm text-muted-foreground">Indicative starting price</p>
                <p className="mt-1 font-display text-4xl font-semibold text-ink">
                  {t.price_currency ?? "USD"} {Number(t.price_from).toLocaleString()}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {t.price_note ||
                    "Indicative only. Your final price depends on your medical assessment and the hospital's written quotation."}
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-xl font-semibold text-ink">Get your price</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  The cost depends on your medical assessment. Request a written estimate from the
                  hospital, free and without commitment.
                </p>
              </>
            )}
            <div className="mt-6 grid gap-2.5">
              <Link to="/contact" search={{ treatment: t.name }} className="btn btn-primary w-full">
                Get a free quote <ArrowRight className="arrow" aria-hidden />
              </Link>
              <Link
                to="/contact"
                search={{ type: "consultation", treatment: t.name }}
                className="btn btn-secondary w-full"
              >
                Book a consultation
              </Link>
            </div>
            <ul className="mt-6 space-y-2.5 border-t pt-5 text-sm text-ink">
              {[
                "Reply within 2–4 business hours",
                "Hospital prices, no markup",
                "No records needed to start",
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
      <StartBand treatment={t.name} title={`Considering ${t.name.replace(/\s*\(.*\)$/, "")}?`} />
    </>
  );
}
