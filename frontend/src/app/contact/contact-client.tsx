"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "@/components/ui/link";
import { CheckCircle2, Lock } from "lucide-react";
import { PageHero } from "@/components/site/Cards";
import { Button } from "@/components/ui/button";
import { PatientIntakeForm } from "@/components/site/PatientIntakeForm";

export function ContactClient({
  treatments,
}: {
  treatments: { id: string; name: string }[];
}) {
  const searchParams = useSearchParams();
  const treatment = searchParams?.get("treatment") || undefined;
  const specialty = searchParams?.get("specialty") || undefined;
  const service = searchParams?.get("service") || undefined;
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="container-page max-w-xl py-24 text-center" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-primary" aria-hidden />
        <h1 className="mt-6 text-3xl font-semibold text-ink">Thank you for getting in touch.</h1>
        <p className="mt-3 text-muted-foreground">
          We&apos;ve received your assessment. An international patient coordinator will reply via
          your chosen channel within 2–4 hours.
        </p>
        <Button asChild variant="outline" className="mt-8">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <PageHero eyebrow="Free Medical Consultation" title="Get a Free Specialist Opinion &amp; Quote">
        Tell us about your medical condition or required patient service. Our clinical coordinators
        will evaluate your case and prepare options with accredited Indian hospitals.
      </PageHero>
      <div className="container-page max-w-3xl py-12">
        <div className="rounded-2xl border border-sky-200 bg-card p-6 shadow-sm md:p-10">
          <PatientIntakeForm
            treatments={treatments}
            presetTreatment={treatment}
            presetSpecialty={specialty}
            presetService={service}
            onDone={() => setDone(true)}
          />
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Lock className="h-3.5 w-3.5 text-primary" aria-hidden /> We do not sell your data. Your
          assessment is shared only with requested accredited hospitals.
        </p>
      </div>
    </>
  );
}
