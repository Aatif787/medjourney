import { createFileRoute, Link, useNavigate, useLoaderData } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search,
  ArrowRight,
  Check,
  BadgeDollarSign,
  FileText,
  ShieldCheck,
  UserRound,
  Scale,
  Lock,
  MessageCircle,
  Mail,
} from "lucide-react";
import { getHome } from "@/lib/public.functions";
import { safeLoad } from "@/lib/safe-load";
import {
  HospitalCard,
  DoctorCard,
  PostCard,
  EmptyState,
  SectionHead,
  SpecialtyIcon,
  DataNotice,
} from "@/components/site/Cards";
import { PatientIntakeForm } from "@/components/site/PatientIntakeForm";
import { CaseCard, JourneySteps, StartOptions } from "@/components/site/Journey";
import { whatsappHref } from "@/components/site/SiteChrome";

export const Route = createFileRoute("/")({
  loader: () =>
    safeLoad(
      () => getHome(),
      { specialties: [], hospitals: [], doctors: [], posts: [], treatments: [] },
      "home",
    ),
  head: () => ({
    meta: [
      { title: "MedJourney | Medical treatment abroad, planned and priced in writing" },
      {
        name: "description",
        content:
          "Free case review for patients from Africa, Europe and the Americas. Compare accredited hospitals and specialists, book a video consultation and get a written estimate before you travel.",
      },
      {
        property: "og:title",
        content: "MedJourney | Medical treatment abroad, planned and priced in writing",
      },
      {
        property: "og:description",
        content:
          "Hospital options, a specialist consultation and a written estimate before you travel. Free to start.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const FACTS = [
  "Free case review",
  "Reply within 2–4 business hours",
  "Hospital prices, no markup",
  "No commitment",
];

const PROMISES = [
  {
    icon: BadgeDollarSign,
    t: "Prices straight from the hospital",
    d: "Every estimate comes from the hospital's own quotation. We don't add a broker markup on top.",
  },
  {
    icon: FileText,
    t: "Everything in writing",
    d: "Your estimate says what is included and what is not, before you book a flight or pay a deposit.",
  },
  {
    icon: ShieldCheck,
    t: "We show what has been checked",
    d: "Each doctor and hospital profile says whether credentials are verified, pending or not yet checked.",
  },
  {
    icon: UserRound,
    t: "One coordinator, start to finish",
    d: "The same person answers you from the first message until your follow-up at home.",
  },
  {
    icon: Scale,
    t: "Your decision, at your pace",
    d: "Asking costs nothing and commits you to nothing. Medical decisions stay with you and your doctor.",
  },
  {
    icon: Lock,
    t: "Your health details stay private",
    d: "Only authorised staff read your request. Records are asked for only when needed, over a secure channel.",
  },
];

const REGIONS = [
  {
    name: "Africa",
    t: "Care that is hard to get close to home",
    d: "Heart surgery, cancer treatment, joint replacement and specialist diagnostics, planned with a visa invitation letter, a companion's stay and an interpreter if you need one.",
  },
  {
    name: "Europe",
    t: "Shorter waits for planned operations",
    d: "Hip and knee replacement, dental work, eye surgery and IVF, with a clear written price for care you would otherwise wait for or pay for privately.",
  },
  {
    name: "The Americas",
    t: "A fixed estimate for costly care",
    d: "Joint replacement, dental implants, cosmetic and fertility treatment, with a video consultation with the surgeon before you decide to travel.",
  },
];

function Home() {
  const { specialties, hospitals, doctors, posts, treatments, unavailable } = Route.useLoaderData();
  const navigate = useNavigate();
  const { settings } = useLoaderData({ from: "__root__" });
  const wa = whatsappHref(settings?.whatsapp);
  const [q, setQ] = useState("");
  const match = q.trim()
    ? treatments.filter((t) => t.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 5)
    : [];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="border-b bg-background">
        <div className="container-page grid grid-cols-[minmax(0,1fr)] gap-12 py-10 md:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16 lg:py-16">
          <div data-enter>
            <p className="eyebrow">Medical travel coordination</p>
            <h1 className="h-display mt-4">
              Treatment abroad, planned with you and priced in writing.
            </h1>
            <p className="lede mt-6 max-w-xl">
              We help patients from Africa, Europe and the Americas compare accredited hospitals and
              experienced specialists, book a consultation, and organise the trip. Hospital prices
              with no markup, and the first review is free.
            </p>

            <form
              role="search"
              className="relative mt-8 max-w-xl"
              onSubmit={(e) => {
                e.preventDefault();
                if (match[0])
                  navigate({ to: "/treatments/$slug", params: { slug: match[0].slug } });
                else navigate({ to: "/treatments", search: { q: q.trim() || undefined } });
              }}
            >
              <label htmlFor="hero-search" className="sr-only">
                Search treatments
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-input bg-card p-1.5 shadow-soft transition-shadow focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
                <Search className="ml-3 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
                <input
                  id="hero-search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search a treatment, e.g. knee replacement"
                  className="h-11 min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted-foreground"
                  autoComplete="off"
                />
                <button type="submit" className="btn btn-primary shrink-0 !px-4">
                  <span className="hidden sm:inline">Search</span>
                  <ArrowRight className="arrow sm:hidden" aria-label="Search" />
                </button>
              </div>
              {match.length > 0 && (
                <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border bg-card shadow-soft">
                  {match.map((t) => (
                    <li key={t.id}>
                      <Link
                        to="/treatments/$slug"
                        params={{ slug: t.slug }}
                        className="flex items-center justify-between px-4 py-3 text-[0.9375rem] font-medium text-ink hover:bg-surface"
                      >
                        {t.name}
                        <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </form>

            <div className="btn-stack mt-6 flex flex-wrap gap-3">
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
            </div>

            <ul className="mt-8 grid max-w-xl grid-cols-1 gap-x-6 gap-y-2.5 text-[0.9375rem] text-ink min-[400px]:grid-cols-2">
              {FACTS.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div data-enter className="lg:pl-4">
            <CaseCard />
          </div>
        </div>
      </section>

      {unavailable && <DataNotice />}

      {/* ---------- Ways to start ---------- */}
      <section className="section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Start here"
            title="Four ways to start"
            intro="Pick what you need today. Sending a request is free, it goes to a real coordinator, and none of these commits you to treatment."
          />
          <div className="mt-12">
            <StartOptions />
          </div>
        </div>
      </section>

      {/* ---------- Specialties ---------- */}
      <section className="section-y border-y bg-surface">
        <div className="container-page">
          <SectionHead
            eyebrow="Specialties"
            title="What kind of care are you looking for?"
            link={{ to: "/treatments", label: "See all treatments" }}
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((s) => (
              <Link
                key={s.id}
                to="/treatments/category/$slug"
                params={{ slug: s.slug }}
                className="card-link group flex-row items-start gap-4 p-5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                  <SpecialtyIcon name={s.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-semibold text-ink">{s.name}</span>
                    <ArrowRight className="card-arrow h-4 w-4 shrink-0 text-primary" aria-hidden />
                  </span>
                  {s.description && (
                    <span className="mt-1 block text-[0.9375rem] text-muted-foreground">
                      {s.description}
                    </span>
                  )}
                </span>
              </Link>
            ))}
          </div>
          {treatments.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-semibold text-ink">Popular:</span>
              {treatments.slice(0, 8).map((t) => (
                <Link
                  key={t.id}
                  to="/treatments/$slug"
                  params={{ slug: t.slug }}
                  className="rounded-full border bg-card px-3.5 py-1.5 text-sm text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  {t.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------- How booking works ---------- */}
      <section id="how" className="section-y bg-ink text-ink-foreground">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <div className="max-w-2xl">
              <p className="eyebrow !text-[#7fd1c7]">How it works</p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,1.35rem+1.7vw,2.75rem)] font-semibold leading-[1.12] text-white">
                From your first message to follow-up at home
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                Six clear steps. You always know what happens next, who is handling it and what it
                will cost.
              </p>
            </div>
            <Link to="/how-it-works" className="btn btn-on-dark">
              See the full process <ArrowRight className="arrow" aria-hidden />
            </Link>
          </div>
          <div className="mt-14">
            <JourneySteps dark />
          </div>
        </div>
      </section>

      {/* ---------- Why us ---------- */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Why patients trust us</p>
            <h2 className="h-section mt-3">Good care abroad shouldn't be a gamble.</h2>
            <p className="lede mt-5">
              Patients choose us because we are open about prices, about what we have checked and
              about what we haven't. These are the promises we work to on every case.
            </p>
            <Link
              to="/about"
              className="group mt-8 inline-flex items-center gap-1.5 text-[0.9375rem]"
            >
              <span className="link-draw">More about how we work</span>
              <ArrowRight className="h-4 w-4 text-primary" aria-hidden />
            </Link>
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {PROMISES.map((p) => (
              <li key={p.t}>
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                  <p.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">{p.t}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Who we help ---------- */}
      <section className="section-y border-y bg-surface">
        <div className="container-page">
          <SectionHead
            eyebrow="Who we help"
            title="Patients from three continents, one way of working"
            intro="Wherever you live, you get the same coordinator, the same written estimate and the same follow-up. What changes is what you need help with."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {REGIONS.map((r) => (
              <div key={r.name} className="card flex flex-col p-7">
                <p className="font-display text-3xl font-semibold text-primary">{r.name}</p>
                <h3 className="mt-5 text-lg font-semibold text-ink">{r.t}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Hospitals ---------- */}
      <section className="section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Hospitals"
            title="Hospitals we work with"
            intro="Each profile lists facilities, international patient services and accreditation, with what we have verified marked clearly."
            link={{ to: "/hospitals", label: "All hospitals" }}
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {hospitals.length ? (
              hospitals.map((h) => <HospitalCard key={h.id} h={h} />)
            ) : (
              <EmptyState title="Hospital profiles are coming soon" />
            )}
          </div>
        </div>
      </section>

      {/* ---------- Doctors ---------- */}
      <section className="section-y border-t bg-surface">
        <div className="container-page">
          <SectionHead
            eyebrow="Specialists"
            title="Meet the doctors before you travel"
            intro="See qualifications, experience and the languages each specialist speaks, then book a video consultation."
            link={{ to: "/doctors", label: "All doctors" }}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.length ? (
              doctors.map((d) => <DoctorCard key={d.id} d={d} />)
            ) : (
              <EmptyState title="Doctor profiles are coming soon" />
            )}
          </div>
        </div>
      </section>

      {/* ---------- Guides ---------- */}
      {posts.length > 0 && (
        <section className="section-y">
          <div className="container-page">
            <SectionHead
              eyebrow="Patient guides"
              title="Read before you decide"
              link={{ to: "/blog", label: "All guides" }}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {posts.map((p) => (
                <PostCard key={p.id} p={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Request form ---------- */}
      <section id="enquiry" className="section-y border-t bg-surface">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <div>
            <p className="eyebrow">Free case review</p>
            <h2 className="h-section mt-3">Tell us what you need. We'll come back with a plan.</h2>
            <p className="lede mt-5">
              Two minutes now. Within 2 to 4 business hours a coordinator replies with first answers
              and what happens next.
            </p>
            <ul className="mt-8 space-y-4 text-[0.9375rem] text-ink">
              {[
                "Questions that fit your condition, so the right specialist sees it",
                "Hospital prices with no broker markup",
                "Reply by WhatsApp, email or phone, as you prefer",
                "Your details are seen only by authorised staff",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            {(wa || settings?.contact_email) && (
              <div className="mt-10 border-t pt-6">
                <p className="text-sm font-semibold text-ink">Prefer to write to us directly?</p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2"
                    >
                      <MessageCircle className="h-4 w-4 text-primary" aria-hidden />
                      <span className="link-draw">WhatsApp</span>
                    </a>
                  )}
                  {settings?.contact_email && (
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="group inline-flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4 text-primary" aria-hidden />
                      <span className="link-draw">{settings.contact_email}</span>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
          <PatientIntakeForm treatments={treatments.map((t) => ({ id: t.id, name: t.name }))} />
        </div>
      </section>
    </>
  );
}
