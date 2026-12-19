import type { Metadata } from "next";
import Link from "next/link";
import {
  HeartPulse,
  Bone,
  Ribbon,
  Baby,
  Eye,
  Smile,
  Stethoscope,
  FileText,
  Plane,
  HeartHandshake,
  ArrowRight,
  Check,
} from "lucide-react";
import { getHome, getSettings } from "@/lib/public-data.server";
import { HospitalCard, DoctorCard, PostCard, EmptyState } from "@/components/site/Cards";
import { HeroSearchForm } from "@/components/site/DirectoryControls";
import { PatientIntakeForm } from "@/components/site/PatientIntakeForm";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "MedJourney | Specialized Medical Care & Treatments",
  description:
    "Find information about treatments, accredited hospitals, and expert doctors. Connect with a patient coordinator to discuss your options.",
  openGraph: {
    title: "MedJourney | Specialized Medical Care & Treatments",
    description: "Treatment information and personalized guidance for your medical journey.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/",
  },
};

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: HeartPulse,
  bone: Bone,
  ribbon: Ribbon,
  baby: Baby,
  eye: Eye,
  smile: Smile,
};

export default async function HomePage() {
  const [{ specialties, hospitals, doctors, posts, treatments }, settings] = await Promise.all([
    getHome(),
    getSettings(),
  ]);

  return (
    <>
      {/* Hero: Full-Screen Responsive Cover Image with CSS clamp() */}
      <section className="home-hero border-b border-border/40">
        <img
          src="/images/hero.jpg"
          alt="MedJourney Healthcare Center"
          width={1920}
          height={1080}
          className="home-hero-image"
          fetchPriority="high"
        />
        <div className="container-page relative z-10 w-full hero-door-container">
          <div className="home-hero-panel relative overflow-hidden">
            <div className="aurora-orb -top-16 -right-16 h-64 w-64 bg-primary/20" aria-hidden />
            <span className="eyebrow-pill">
              <span className="pulse-dot" /> Medical Care & Treatments
            </span>
            <h1 className="home-hero-title mt-3.5 font-bold">
              {settings?.site_name || BRAND.name}
            </h1>
            <p className="home-hero-subtitle mt-3 font-display leading-snug">
              A conversation is a good place to start.
            </p>
            <p className="home-hero-text mt-3 leading-relaxed">
              Explore accredited hospitals, certified specialists, and verified treatment options.
              Ask your questions and receive clear, personalized guidance tailored to your needs.
            </p>
            <HeroSearchForm treatments={treatments} />
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#enquiry"
                className="hyper-button inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-primary-foreground shadow-sm transition-all"
              >
                Start Free Medical Assessment ↓
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-800 underline-offset-4 hover:underline hover:text-primary transition-colors"
              >
                Ask a coordinator <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="container-page relative py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="fade-up">
          <div>
            <span className="eyebrow-pill">
              <span className="pulse-dot" /> Care Specialties
            </span>
            <h2 className="mt-3 text-3xl font-medium text-ink md:text-4xl">
              What kind of care are you looking for?
            </h2>
          </div>
          <Link href="/treatments" className="text-sm font-medium text-primary hover:underline">
            All treatments →
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {specialties.map((s) => {
            const Icon = ICONS[s.icon ?? ""] ?? Stethoscope;
            return (
              <Link
                key={s.id}
                href={`/treatments/category/${s.slug}`}
                className="motion-card group flex gap-4 rounded-xl border border-border/50 bg-card p-5 shadow-xs transition-all hover:border-primary/40 hover:bg-card"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <span className="block font-display text-lg font-semibold group-hover:text-primary transition-colors">
                    {s.name}
                  </span>
                  {s.description && (
                    <span className="mt-1 block text-sm text-muted-foreground line-clamp-2">
                      {s.description}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Hospitals */}
      <section className="relative bg-surface py-20 overflow-hidden">
        <div className="aurora-orb -top-24 -left-24 h-80 w-80 bg-primary/15" aria-hidden />
        <div className="container-page relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="fade-up">
            <div>
              <span className="eyebrow-pill">
                <span className="pulse-dot" /> Accredited Hospitals
              </span>
              <h2 className="mt-3 text-3xl font-medium text-ink md:text-4xl">
                Get to know the hospitals
              </h2>
            </div>
            <Link href="/hospitals" className="text-sm font-medium text-primary hover:underline">
              Hospital directory →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3" data-stagger>
            {hospitals.length ? (
              hospitals.map((h) => <HospitalCard key={h.id} h={h} />)
            ) : (
              <EmptyState title="No hospitals listed yet" />
            )}
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="container-page relative py-20">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="fade-up">
          <div>
            <span className="eyebrow-pill">
              <span className="pulse-dot" /> Expert Specialists
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-ink md:text-4xl">Doctors</h2>
          </div>
          <Link href="/doctors" className="text-sm font-medium text-primary hover:underline">
            All doctors →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
          {doctors.length ? (
            doctors.map((d) => <DoctorCard key={d.id} d={d} />)
          ) : (
            <EmptyState title="No doctor profiles yet" />
          )}
        </div>
      </section>

      {/* Support */}
      <section className="relative bg-ink py-20 text-ink-foreground overflow-hidden">
        <div className="aurora-orb -bottom-20 -right-20 h-96 w-96 bg-primary/30" aria-hidden />
        <div className="container-page relative z-10">
          <div data-reveal="fade-up">
            <span className="eyebrow-pill !bg-white/10 !text-white/90 !border-white/20">
              <span className="pulse-dot !bg-[#99d9d9]" /> Patient Support
            </span>
            <h2 className="mt-3 max-w-2xl text-3xl font-medium md:text-4xl">
              From your first question to your return home
            </h2>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-4" data-stagger>
            {[
              {
                icon: FileText,
                t: "Tell us what you need",
                d: "A few details about the treatment you're considering are enough to begin. You don't need to send medical records.",
              },
              {
                icon: Stethoscope,
                t: "Talk through the options",
                d: "Discuss hospital and specialist options with a coordinator. Medical decisions stay with you and your doctor.",
              },
              {
                icon: HeartHandshake,
                t: "Understand the costs",
                d: "Ask for a hospital estimate and check what is included before making any plans.",
              },
              {
                icon: Plane,
                t: "Plan your time away",
                d: "Discuss travel, language support and follow-up. Check with your treating doctor when it is safe to travel.",
              },
            ].map((s, i) => (
              <li
                key={s.t}
                className="motion-card group rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 p-6 backdrop-blur-xs transition-all duration-400 hover:border-ink-foreground/30 hover:bg-ink-foreground/10"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-ink-foreground/30 bg-ink-foreground/10 transition-transform duration-500 group-hover:scale-110">
                  <s.icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink-foreground/60">
                  Step 0{i + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-foreground/80">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Articles */}
      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal="fade-up">
          <div>
            <span className="eyebrow-pill">
              <span className="pulse-dot" /> Patient Guides
            </span>
            <h2 className="mt-3 text-3xl font-medium text-ink md:text-4xl">
              A little reading before you decide
            </h2>
          </div>
          <Link href="/blog" className="text-sm font-medium text-primary hover:underline">
            All guides →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3" data-stagger>
          {posts.length ? (
            posts.map((p) => <PostCard key={p.id} p={p} />)
          ) : (
            <EmptyState title="No articles yet" />
          )}
        </div>
      </section>

      {/* Patient Intake Assessment Section */}
      <section className="relative bg-surface py-20 overflow-hidden" id="enquiry">
        <div className="aurora-orb -top-20 -right-20 h-80 w-80 bg-primary/15" aria-hidden />
        <div
          className="container-page relative z-10 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-start door-container"
          data-scroll-doors
        >
          <div className="door-panel door-left">
            <span className="eyebrow-pill">
              <span className="pulse-dot" /> Adaptive Triage
            </span>
            <h2 className="mt-3 text-3xl font-medium text-ink md:text-4xl">
              Tell us about your medical needs.
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">
              Complete our adaptive clinical assessment in 2 minutes. Our hospital liaisons will
              review your condition and return customized medical estimates from accredited
              facilities.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-muted-foreground">
              {[
                "Condition-specific clinical triage tailored to your procedure.",
                "Direct hospital pricing without broker markups.",
                "Coordinator response within 2–4 hours via WhatsApp or Email.",
                "Strict health data confidentiality & 256-bit encryption.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="door-panel door-right">
            <PatientIntakeForm treatments={treatments.map((t) => ({ id: t.id, name: t.name }))} />
          </div>
        </div>
      </section>
    </>
  );
}
