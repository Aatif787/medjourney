import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Minus, Video, Receipt, FileSearch } from "lucide-react";
import { PageHero, SectionHead, StartBand } from "@/components/site/Cards";
import { JourneySteps, StartOptions } from "@/components/site/Journey";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "Do I need to send my medical records to start?",
    a: "No. A short description of your condition is enough for the first request. If a specialist needs reports or scans, your coordinator tells you exactly which ones and how to send them securely.",
  },
  {
    q: "Does asking for a quote commit me to anything?",
    a: "No. Requesting an estimate, a consultation or a second opinion does not commit you to treatment, and any fee is confirmed with you before anything is booked. You decide whether to go ahead, and nothing is booked without your agreement.",
  },
  {
    q: "How quickly will someone reply?",
    a: "A coordinator replies within 2 to 4 business hours, by WhatsApp, email or phone, whichever you chose.",
  },
  {
    q: "Can I talk to the doctor before I travel?",
    a: "Yes. We arrange a video or phone consultation with the specialist so you can ask your questions before deciding. In-person consultations at the hospital can also be arranged.",
  },
  {
    q: "Who can see my information?",
    a: "Only authorised staff, through a secured system. We share your details only with hospitals you agree to be introduced to, and only to prepare options and estimates for you.",
  },
  {
    q: "When is it safe to fly home after treatment?",
    a: "Your treating surgeon decides when you are fit to fly. Your coordinator plans your stay and return flight around that advice and arranges follow-up once you are home.",
  },
  {
    q: "Can I use MedJourney in an emergency?",
    a: "No. This service is for planned treatment. If you need urgent care, contact your local emergency services.",
  },
];

const COMPARE = [
  [
    "Choosing a hospital",
    "Searching websites and reviews on your own",
    "A shortlist matched to your condition, with what we have verified marked",
  ],
  [
    "Knowing the price",
    "Quotes in different formats, extras found late",
    "Written estimates from the hospital in one layout, no markup",
  ],
  [
    "Talking to the doctor",
    "Emails that may go unanswered",
    "A consultation booked at a time that suits your time zone",
  ],
  [
    "Travel and stay",
    "Visa, transfers and language on your own",
    "Invitation letter, pickup, interpreter and accommodation arranged with you",
  ],
  [
    "After you return",
    "Follow-up left to you",
    "Your coordinator checks in and keeps your reports together",
  ],
];

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How booking works | MedJourney" },
      {
        name: "description",
        content:
          "How a quote, a specialist consultation and a booking work with MedJourney, step by step, from your first message to follow-up at home.",
      },
      { property: "og:title", content: "How booking works | MedJourney" },
      {
        property: "og:description",
        content: "Six steps from first message to follow-up at home.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: HowItWorks,
});

function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="How a quote, a consultation and a booking work"
        crumbs={[{ label: "Home", to: "/" }, { label: "How it works" }]}
        actions={
          <>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Get a free quote <ArrowRight className="arrow" aria-hidden />
            </Link>
            <Link
              to="/contact"
              search={{ type: "consultation" }}
              className="btn btn-secondary btn-lg"
            >
              Book a consultation
            </Link>
          </>
        }
      >
        One coordinator guides you through six steps. You always know what happens next, and nothing
        is booked until you say yes.
      </PageHero>

      <section className="section-y">
        <div className="container-page">
          <SectionHead eyebrow="The process" title="Six steps from first message to home" />
          <div className="mt-12">
            <JourneySteps />
          </div>
        </div>
      </section>

      {/* Three detail blocks */}
      <section className="section-y border-y bg-surface">
        <div className="container-page">
          <SectionHead
            eyebrow="In detail"
            title="What each request gets you"
            intro="Sending a request costs nothing. Any fee for a consultation or report review is confirmed with you before it is booked."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {[
              {
                icon: Receipt,
                t: "A treatment quote",
                you: ["The treatment or diagnosis", "Your country and timing"],
                get: [
                  "Two or three suitable hospitals",
                  "A written estimate from each: fees, nights in hospital, implants and medicines, tests",
                  "What is not included, stated plainly",
                ],
                cta: { label: "Request a quote", search: {} },
              },
              {
                icon: Video,
                t: "A specialist consultation",
                you: ["What you'd like to discuss", "When you're free, in your time zone"],
                get: [
                  "A suitable specialist, or the doctor you chose",
                  "A video call, phone call or visit at the hospital",
                  "A coordinator on hand for interpreting and notes",
                ],
                cta: { label: "Book a consultation", search: { type: "consultation" } },
              },
              {
                icon: FileSearch,
                t: "A second opinion",
                you: ["Your diagnosis and proposed plan", "Reports, once we ask for them"],
                get: [
                  "A review by a specialist in your condition",
                  "A written summary of your options",
                  "A consultation to talk it through, if you want one",
                ],
                cta: { label: "Ask for a review", search: { type: "second-opinion" } },
              },
            ].map((b) => (
              <div key={b.t} className="card flex flex-col p-7">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                  <b.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="h-card mt-5">{b.t}</h3>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                  You tell us
                </p>
                <ul className="mt-2 space-y-1.5 text-[0.9375rem] text-ink">
                  {b.you.map((x) => (
                    <li key={x} className="flex gap-2">
                      <Minus className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                  You receive
                </p>
                <ul className="mt-2 space-y-1.5 text-[0.9375rem] text-ink">
                  {b.get.map((x) => (
                    <li key={x} className="flex gap-2">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  search={b.cta.search as any}
                  className="btn btn-secondary mt-auto self-start"
                  style={{ marginTop: "2rem" }}
                >
                  {b.cta.label} <ArrowRight className="arrow" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="The difference"
            title="Arranging it yourself, or with a coordinator"
          />
          <div className="mt-12 overflow-hidden rounded-xl border bg-card">
            <div className="hidden grid-cols-[1fr_1.2fr_1.4fr] border-b bg-surface text-sm font-semibold text-ink md:grid">
              <div className="px-6 py-4" />
              <div className="px-6 py-4 text-muted-foreground">On your own</div>
              <div className="px-6 py-4 text-primary">With MedJourney</div>
            </div>
            {COMPARE.map(([topic, alone, us]) => (
              <div
                key={topic}
                className="grid gap-2 border-b px-6 py-5 last:border-b-0 md:grid-cols-[1fr_1.2fr_1.4fr] md:gap-0 md:p-0"
              >
                <div className="font-display text-lg font-semibold text-ink md:px-6 md:py-5">
                  {topic}
                </div>
                <div className="flex gap-2 text-[0.9375rem] text-muted-foreground md:px-6 md:py-5">
                  <Minus className="mt-1 h-4 w-4 shrink-0" aria-hidden />
                  {alone}
                </div>
                <div className="flex gap-2 text-[0.9375rem] text-ink md:bg-secondary/40 md:px-6 md:py-5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {us}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Start options */}
      <section className="section-y border-y bg-surface">
        <div className="container-page">
          <SectionHead eyebrow="Start here" title="Choose how you'd like to begin" />
          <div className="mt-12">
            <StartOptions />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="h-section mt-3">Common questions about booking</h2>
            <p className="lede mt-4">
              Don't see yours?{" "}
              <Link to="/contact" search={{ type: "question" }} className="link-draw">
                Ask a coordinator
              </Link>
              .
            </p>
          </div>
          <Accordion type="single" collapsible className="border-t">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`f${i}`}>
                <AccordionTrigger className="py-5 text-left font-display text-lg font-semibold text-ink hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[0.9375rem] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <StartBand />
    </>
  );
}
