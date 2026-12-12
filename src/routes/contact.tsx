import { createFileRoute, useLoaderData } from "@tanstack/react-router";
import { z } from "zod";
import { Lock, MessageCircle, Mail, Phone, AlertTriangle, Clock } from "lucide-react";
import { listTreatmentOptions } from "@/lib/public.functions";
import { safeLoad } from "@/lib/safe-load";
import { PageHero } from "@/components/site/Cards";
import { PatientIntakeForm, type RequestType } from "@/components/site/PatientIntakeForm";
import { whatsappHref } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({
    treatment: z.string().max(200).optional(),
    type: z.enum(["estimate", "consultation", "second-opinion", "question"]).optional(),
    doctor: z.string().max(200).optional(),
    hospital: z.string().max(200).optional(),
  }),
  loader: () =>
    safeLoad(async () => ({ items: await listTreatmentOptions() }), { items: [] }, "contact"),
  head: () => ({
    meta: [
      { title: "Get a free quote or book a consultation | MedJourney" },
      {
        name: "description",
        content:
          "Request a treatment estimate, book a video consultation with a specialist, or ask for a second opinion. Free, with a reply within 2–4 business hours.",
      },
      { property: "og:title", content: "Get a free quote or book a consultation | MedJourney" },
      {
        property: "og:description",
        content: "A coordinator replies with hospital options and a written estimate.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const TITLES: Record<RequestType, { title: string; lede: string }> = {
  estimate: {
    title: "Get a free treatment quote",
    lede: "Answer a few questions. A coordinator comes back with hospital options and a written estimate from each, with no markup and no commitment.",
  },
  consultation: {
    title: "Book a specialist consultation",
    lede: "Tell us what you need and when you're free. We arrange a video call or visit with a suitable specialist and confirm the time, and any consultation fee, with you before it is booked.",
  },
  "second-opinion": {
    title: "Ask for a second opinion",
    lede: "A specialist reviews your diagnosis and treatment plan. We tell you which reports to send, and how to send them securely, after we reply.",
  },
  question: {
    title: "Ask us a question",
    lede: "Visas, travel with family, recovery, payment or anything else. A coordinator answers in plain words.",
  },
};

function Contact() {
  const { items: treatments } = Route.useLoaderData();
  const { treatment, type, doctor, hospital } = Route.useSearch();
  const { settings } = useLoaderData({ from: "__root__" });
  const wa = whatsappHref(settings?.whatsapp);
  const copy = TITLES[type ?? "estimate"];

  return (
    <>
      <PageHero
        eyebrow="Free to ask · No commitment"
        title={copy.title}
        crumbs={[{ label: "Home", to: "/" }, { label: "Get started" }]}
      >
        {copy.lede}
      </PageHero>
      <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <PatientIntakeForm
          key={type ?? "estimate"}
          treatments={treatments}
          presetTreatment={treatment}
          presetType={type}
          presetDoctor={doctor}
          presetHospital={hospital}
        />
        <aside className="space-y-8 text-[0.9375rem] lg:sticky lg:top-32 lg:self-start">
          <div>
            <p className="font-semibold text-ink">What happens next</p>
            <ol className="mt-4 space-y-4">
              {[
                ["A coordinator replies", "Within 2–4 business hours, the way you chose."],
                ["You get options", "Hospitals, doctors and a written estimate."],
                ["You decide", "Nothing is booked without your yes."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{t}</span>
                    <span className="text-muted-foreground">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {(wa || settings?.contact_email || settings?.contact_phone) && (
            <div className="border-t pt-6">
              <p className="font-semibold text-ink">Rather talk to someone?</p>
              <ul className="mt-3 space-y-2.5">
                {wa && (
                  <li>
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2"
                    >
                      <MessageCircle className="h-4 w-4 text-primary" aria-hidden />
                      <span className="link-draw">WhatsApp {settings?.whatsapp}</span>
                    </a>
                  </li>
                )}
                {settings?.contact_email && (
                  <li>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="group inline-flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4 text-primary" aria-hidden />
                      <span className="link-draw">{settings.contact_email}</span>
                    </a>
                  </li>
                )}
                {settings?.contact_phone && (
                  <li>
                    <a
                      href={`tel:${settings.contact_phone.replace(/\s/g, "")}`}
                      className="group inline-flex items-center gap-2"
                    >
                      <Phone className="h-4 w-4 text-primary" aria-hidden />
                      <span className="link-draw">{settings.contact_phone}</span>
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" aria-hidden /> Replies within 2–4 business hours
              </p>
            </div>
          )}

          <div className="flex gap-3 border-t pt-6 text-muted-foreground">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <p>
              Only authorised staff can read your request. Your details are never shown on the
              website.
            </p>
          </div>
          <div className="flex gap-3 rounded-lg bg-warning/10 p-4 text-warning-foreground">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
            <p>
              This service is not for emergencies. If you need urgent care, contact your local
              emergency services.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
