import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Hourglass, MessageSquareText } from "lucide-react";
import { PageHero, StartBand } from "@/components/site/Cards";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | MedJourney" },
      {
        name: "description",
        content:
          "What MedJourney does, how enquiries are handled, and why treatment decisions belong with you and your doctor.",
      },
      { property: "og:title", content: "About Us | MedJourney" },
      {
        property: "og:description",
        content: "Learn about our coordination service for treatment abroad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero
        eyebrow="About MedJourney"
        title="Help with the practical side of treatment abroad"
        crumbs={[{ label: "Home", to: "/" }, { label: "About" }]}
      >
        Choosing care in another country brings a lot of questions. Our role is to help you find
        information, speak with hospitals and organise the trip. Your doctor remains the right
        person to advise you about treatment.
      </PageHero>

      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 className="h-section mt-3">A coordinator on your side, not a hospital's</h2>
          </div>
          <div className="space-y-5 text-[1.0625rem] leading-relaxed text-foreground/85">
            <p>
              MedJourney is a patient coordination service for people from Africa, Europe and the
              Americas who are considering planned treatment in another country. We are not a
              hospital and we do not give medical advice.
            </p>
            <p>
              We help you compare hospitals and specialists, request written estimates, arrange a
              consultation with the doctor before you decide, and plan the practical side of the
              trip: dates, travel, accommodation, language support and follow-up once you are home.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-y bg-surface">
        <div className="container-page">
          <p className="eyebrow">How we work</p>
          <h2 className="h-section mt-3 max-w-2xl">Three things we hold to on every case</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                t: "Know what has been checked",
                d: "Profiles show whether credentials or accreditation details have been checked. You should also confirm them directly with the hospital.",
              },
              {
                icon: Hourglass,
                t: "Take your time",
                d: "Asking a question or requesting an estimate does not commit you to treatment. You decide whether to go ahead.",
              },
              {
                icon: MessageSquareText,
                t: "Start with a simple enquiry",
                d: "Tell us what you're considering and how to reach you. There is no need to send medical records at this stage.",
              },
            ].map((x) => (
              <div key={x.t} className="card p-7">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                  <x.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="h-card mt-5">{x.t}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="btn-stack mt-12 flex flex-wrap gap-3">
            <Link to="/contact" search={{ type: "question" }} className="btn btn-primary btn-lg">
              Talk to a coordinator <ArrowRight className="arrow" aria-hidden />
            </Link>
            <Link to="/how-it-works" className="btn btn-secondary btn-lg">
              See how booking works
            </Link>
          </div>
        </div>
      </section>
      <StartBand />
    </>
  );
}
