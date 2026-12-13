import { notFound } from "next/navigation";
import Link from "@/components/ui/link";
import { CheckCircle2, Info } from "lucide-react";
import { getTreatment } from "@/lib/api";
import { PageHero, HospitalCard, DoctorCard, Crumbs } from "@/components/site/Cards";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ProcedureDetailView } from "@/components/site/ProcedureDetailView";
import { getProcedureDetailBySlug } from "@/lib/procedure-details";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const procedure = getProcedureDetailBySlug(slug);
  if (procedure) {
    return {
      title: `${procedure.title} | MedJourney`,
      description: procedure.summary,
      openGraph: {
        title: `${procedure.title} | MedJourney`,
        description: procedure.summary,
        type: "article",
      },
    };
  }
  const data = await getTreatment(slug).catch(() => null);
  const t = data?.treatment;
  const title = t?.seo_title || (t ? `${t.name} Abroad | MedJourney` : "Treatment | MedJourney");
  const desc = t?.seo_description || t?.summary || "Treatment overview, procedures and FAQs.";

  return {
    title,
    description: desc,
    openGraph: {
      title,
      description: desc,
      type: "article",
    },
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const procedure = getProcedureDetailBySlug(slug);
  if (procedure) {
    return <ProcedureDetailView detail={procedure} />;
  }
  const data = await getTreatment(slug).catch(() => null);

  if (!data || !data.treatment) {
    notFound();
  }

  const { treatment: t, hospitals = [], doctors = [] } = data;
  const faqs: { q: string; a: string }[] = Array.isArray(t.faqs) ? t.faqs : [];

  return (
    <>
      <PageHero eyebrow={t.category?.name ?? "Treatment"} title={t.name}>
        {t.summary}
      </PageHero>
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_320px]">
        <div>
          <Crumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Treatments", to: "/treatments" },
              ...(t.category
                ? [
                    {
                      label: t.category.name,
                      to: `/treatments/category/${t.category.slug}`,
                    },
                  ]
                : []),
              { label: t.name },
            ]}
          />
          {t.overview && (
            <section className="mt-8">
              <h2 className="text-2xl font-semibold">Overview</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
                {t.overview}
              </p>
            </section>
          )}
          {t.procedures?.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">What it may involve</h2>
              <ul className="mt-4 space-y-2">
                {t.procedures.map((p: string) => (
                  <li key={p} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
              <Accordion type="single" collapsible className="mt-4">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`f${i}`}>
                    <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}
          {hospitals.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Hospitals offering this treatment</h2>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {hospitals.map((h: any) => (
                  <HospitalCard key={h.id} h={h} />
                ))}
              </div>
            </section>
          )}
          {doctors.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Related specialists</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {doctors.map((d: any) => (
                  <DoctorCard key={d.id} d={d} />
                ))}
              </div>
            </section>
          )}
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-card p-6 shadow-soft">
            <h3 className="font-display text-lg font-semibold text-ink">Treatment Consultation</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Speak directly with an international medical coordinator to receive specialized opinions
              and treatment plans from accredited hospital networks.
            </p>
            <Button asChild className="mt-5 w-full">
              <Link href={`/contact?treatment=${encodeURIComponent(t.name)}`}>
                Request Free Consultation
              </Link>
            </Button>
          </div>
          <div className="flex gap-3 rounded-2xl bg-surface p-5 text-sm text-muted-foreground">
            <Info className="h-5 w-5 shrink-0" aria-hidden />
            <p>{t.disclaimer || "This page is general information only and not medical advice."}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
