import Link from "@/components/ui/link";
import {
  Stethoscope,
  Video,
  FileText,
  Plane,
  Building2,
  Languages,
  HeartHandshake,
  ShieldCheck,
  Stamp,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/site/Cards";
import { Button } from "@/components/ui/button";
import { PATIENT_SERVICES } from "@/lib/medical-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "International Patient Services | MedJourney",
  description:
    "Free medical opinions, video consultations, visa assistance, airport transfers, accommodation, interpreters, and post-treatment follow-up.",
};

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  stethoscope: Stethoscope,
  video: Video,
  "file-text": FileText,
  passport: Stamp,
  plane: Plane,
  hotel: Building2,
  languages: Languages,
  "heart-handshake": HeartHandshake,
  "shield-check": ShieldCheck,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Patient Desk" title="International Patient Services">
        End-to-end medical travel assistance with zero agency markup.
      </PageHero>

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PATIENT_SERVICES.map((svc) => {
            const Icon = SERVICE_ICONS[svc.iconName] ?? Stethoscope;
            return (
              <article
                key={svc.id}
                id={svc.slug}
                className="scroll-mt-28 flex flex-col justify-between rounded-xl border border-sky-200/80 bg-white p-5 shadow-2xs transition-all hover:border-primary/50 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-primary">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h2 className="font-display text-base font-bold text-ink">{svc.title}</h2>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    {svc.shortDesc}
                  </p>
                  <ul className="mt-3 space-y-1.5 border-t border-sky-100 pt-3">
                    {svc.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-ink/90">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="w-full border-primary/30 text-primary hover:bg-primary hover:text-white"
                  >
                    <Link href={`/contact?service=${encodeURIComponent(svc.id)}`}>
                      Request Service <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact CTA Banner */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-ink p-7 text-white">
          <div>
            <h2 className="font-display text-xl font-bold md:text-2xl">
              Need a Free Medical Opinion or Visa Letter?
            </h2>
            <p className="mt-1 text-sm text-sky-100/85">
              Our coordinators reply within 2–4 hours via WhatsApp or Email.
            </p>
          </div>
          <Button asChild size="lg" className="bg-sky-300 text-ink font-bold hover:bg-sky-200">
            <Link href="/contact?service=second-opinion">Get Free Opinion</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
