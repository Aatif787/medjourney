"use client";

import { useState } from "react";
import Link from "@/components/ui/link";
import {
  ChevronRight,
  HeartPulse,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Activity,
  Building2,
  Loader2,
  MapPin,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { submitEnquiry } from "@/lib/api";
import { PARTNER_HOSPITALS, PARTNER_HOSPITAL_CITIES } from "@/lib/partner-hospitals";
import type { ProcedureDetail } from "@/lib/procedure-details";

const FEATURED_PARTNER_IDS = [
  "fortis-escorts-okhla",
  "apollo-indraprastha",
  "max-saket",
  "medanta-gurugram",
  "artemis-gurugram",
  "metro-heart-faridabad",
];

const QUICK_CITIES = PARTNER_HOSPITAL_CITIES.slice(0, 10);

const SIDEBAR_LINKS = [
  { label: "CABG Heart Bypass", slug: "coronary-artery-bypass-grafting-cabg-surgery" },
  { label: "Heart Transplant", slug: "heart-transplant" },
  { label: "TAVR Valve Replacement", slug: "tavr-transcatheter-aortic-valve-replacement" },
  { label: "Robotic Knee Replacement", slug: "robotic-total-knee-replacement-tkr" },
  { label: "Living Donor Liver Transplant", slug: "living-donor-liver-transplant" },
  { label: "Living Donor Kidney Transplant", slug: "living-donor-kidney-transplant" },
  { label: "Deep Brain Stimulation (DBS)", slug: "deep-brain-stimulation-dbs-for-parkinson-s" },
  { label: "Bone Marrow Transplant", slug: "allogeneic-bone-marrow-transplant" },
  { label: "Robotic Prostate Surgery", slug: "robotic-radical-prostatectomy" },
  { label: "Cochlear Implant", slug: "pediatric-adult-cochlear-implant" },
];

export function ProcedureDetailView({ detail }: { detail: ProcedureDetail }) {
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const [hoveredSpot, setHoveredSpot] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "",
    city: "",
    phone: "",
    age: "",
    dob: "",
    issue: "",
  });

  const featuredHospitals = PARTNER_HOSPITALS.filter((h) => FEATURED_PARTNER_IDS.includes(h.id));
  const displayedHospitals =
    selectedCity === "All"
      ? featuredHospitals
      : PARTNER_HOSPITALS.filter((h) => h.city === selectedCity).slice(0, 6);

  function handleCitySelect(city: string) {
    setSelectedCity(city);
    const el = document.getElementById("top-hospitals");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.country.trim() || !form.phone.trim() || !form.issue.trim()) {
      setFormError("Please fill in all required fields (*).");
      return;
    }
    setFormStatus("submitting");
    setFormError("");
    try {
      const res = await submitEnquiry({
        data: {
          full_name: form.name.trim(),
          email: form.email.trim() || "patient@medjourney.org",
          country: form.country.trim(),
          phone: form.phone.trim(),
          treatment_interest: detail.title,
          preferred_contact: "whatsapp",
          consent: true,
          message: [
            `[TREATMENT CONSULTATION: ${detail.title}]`,
            `• Department: ${detail.departmentTitle}`,
            `• City: ${form.city || "Not specified"}`,
            `• Patient Age: ${form.age || "Not specified"}`,
            `• Date of Birth: ${form.dob || "Not specified"}`,
            `• Medical Issue: ${form.issue.trim()}`,
          ].join("\n"),
        },
      });
      if (res?.ok) {
        setFormStatus("success");
      } else {
        throw new Error("Could not save your request. Please try again.");
      }
    } catch (err) {
      setFormStatus("error");
      setFormError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    }
  }

  return (
    <>
      {/* Top Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-ink via-primary to-ink py-14 text-center text-white md:py-16">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(125,211,252,0.2),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {detail.shortTitle}
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-sky-100/90"
          >
            <Link href="/" className="font-semibold text-white hover:text-sky-200 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <Link
              href="/treatments"
              className="font-semibold text-white hover:text-sky-200 transition-colors"
            >
              Treatments &amp; Procedures
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span className="text-sky-100">{detail.shortTitle}</span>
          </nav>
        </div>
      </section>

      {/* Main 2-Column Layout */}
      <div className="container-page py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:items-start">
          {/* Left Sticky Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            {/* By City */}
            <div className="rounded-xl border border-sky-200/80 bg-sky-50/60 p-5">
              <h2 className="font-display text-base font-bold text-ink">By City</h2>
              <ul className="mt-3 space-y-1.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleCitySelect("All")}
                    className={`w-full text-left transition-colors cursor-pointer ${
                      selectedCity === "All"
                        ? "font-bold text-primary"
                        : "text-sky-800 hover:text-primary"
                    }`}
                  >
                    All Top Cities
                  </button>
                </li>
                {QUICK_CITIES.map((city) => (
                  <li key={city}>
                    <button
                      type="button"
                      onClick={() => handleCitySelect(city)}
                      className={`w-full text-left transition-colors cursor-pointer ${
                        selectedCity === city
                          ? "font-bold text-primary"
                          : "text-sky-800 hover:text-primary"
                      }`}
                    >
                      {city}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Treatments */}
            <div className="rounded-xl border border-sky-200/80 bg-sky-50/60 p-5">
              <h2 className="font-display text-base font-bold text-ink">Popular Treatments</h2>
              <ul className="mt-3 max-h-64 space-y-1.5 overflow-y-auto pr-1 text-xs sm:text-sm">
                {SIDEBAR_LINKS.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/treatments/${item.slug}`}
                      className={`block transition-colors ${
                        item.slug === detail.slug
                          ? "font-bold text-primary"
                          : "text-sky-800 hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Free Opinion CTA */}
            <div className="rounded-xl bg-primary p-5 text-white shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-200">
                Free Doctor Opinion
              </p>
              <p className="mt-1.5 font-display text-base font-bold">Share Your Medical Reports</p>
              <p className="mt-1 text-xs text-sky-100/85">
                Get specialist treatment plans from accredited Indian hospitals in 24–48 hours.
              </p>
              <a
                href="#procedure-consultation-form"
                className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-sky-300 px-3 py-2 text-xs font-bold text-ink transition-colors hover:bg-sky-200"
              >
                Book Free Consult <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>

          {/* Right Main Content Column */}
          <div className="space-y-12">
            {/* 1. Plain-English Overview + Futuristic 3D Sci-Fi Glass HUD */}
            <section id="overview" className="scroll-mt-24" data-reveal="fade-up">
              <span className="eyebrow-pill">
                <span className="pulse-dot" /> {detail.eyebrow}
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-primary sm:text-3xl">
                {detail.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {detail.summary}
              </p>

              {/* Futuristic 3D Interactive Visualizer with 100% Glassmorphic Sci-Fi Popups */}
              <div className="mt-6 overflow-visible rounded-2xl border border-sky-200/90 bg-gradient-to-b from-white via-sky-50/35 to-white shadow-md">
                {/* Top HUD Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/70 bg-sky-50/80 px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                      {detail.diagramTitle}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-700">
                    Interactive 3D HUD · Hover Nodes
                  </span>
                </div>

                {/* 16:9 3D Visual + Hotspots */}
                <div className="relative bg-white px-4 pt-5 pb-3 sm:px-6">
                  <div className="mb-2 grid grid-cols-3 text-center">
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-ink/80">
                      {detail.stageLabels[0]}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-sky-700">
                      {detail.stageLabels[1]}
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary">
                      {detail.stageLabels[2]}
                    </span>
                  </div>

                  <div className="relative mx-auto overflow-visible rounded-xl border border-sky-200/80 bg-white">
                    <img
                      src={detail.diagramImage}
                      alt={`3D Medical Illustration for ${detail.shortTitle}`}
                      className="mx-auto max-h-[420px] w-full rounded-xl object-contain select-none"
                    />

                    {/* Pulsing Sci-Fi Hotspots */}
                    {detail.hotspots.map((spot) => {
                      const isOpen = hoveredSpot === spot.id;
                      const dotColor =
                        spot.tone === "alert"
                          ? "bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.85)]"
                          : spot.tone === "emerald"
                            ? "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.85)]"
                            : "bg-sky-500 shadow-[0_0_12px_rgba(14,165,233,0.85)]";
                      const ringColor =
                        spot.tone === "alert"
                          ? "border-rose-400/80"
                          : spot.tone === "emerald"
                            ? "border-emerald-400/80"
                            : "border-sky-400/80";
                      const badgeColor =
                        spot.tone === "alert"
                          ? "text-rose-600 bg-rose-500/15 border-rose-400/40"
                          : spot.tone === "emerald"
                            ? "text-emerald-800 bg-emerald-500/15 border-emerald-400/40"
                            : "text-sky-800 bg-sky-500/15 border-sky-400/40";

                      const popupPosition =
                        spot.align === "right"
                          ? "left-7 top-1/2 -translate-y-1/2"
                          : spot.align === "left"
                            ? "right-7 top-1/2 -translate-y-1/2"
                            : "left-1/2 -translate-x-1/2 bottom-8";

                      return (
                        <div
                          key={spot.id}
                          style={{ left: spot.left, top: spot.top }}
                          className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                          onMouseEnter={() => setHoveredSpot(spot.id)}
                          onMouseLeave={() => setHoveredSpot(null)}
                        >
                          <button
                            type="button"
                            onClick={() => setHoveredSpot(isOpen ? null : spot.id)}
                            aria-label={`${spot.title}: ${spot.desc}`}
                            className="relative flex h-6 w-6 items-center justify-center rounded-full cursor-pointer focus:outline-none"
                          >
                            <span
                              className={`absolute inset-0 rounded-full border-2 ${ringColor} animate-ping opacity-75`}
                            />
                            <span
                              className={`relative flex h-4 w-4 items-center justify-center rounded-full border border-white/90 bg-white/30 backdrop-blur-xs transition-transform duration-200 ${
                                isOpen ? "scale-125" : "hover:scale-115"
                              }`}
                            >
                              <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                            </span>
                          </button>

                          {/* 100% Translucent Glassmorphic Sci-Fi Popup */}
                          {isOpen && (
                            <div
                              role="tooltip"
                              className={`pointer-events-none absolute ${popupPosition} z-40 w-56 sm:w-64 rounded-xl border border-sky-300/70 bg-white/30 p-3.5 text-left shadow-[0_12px_36px_rgba(7,46,30,0.18)] backdrop-blur-xl transition-all duration-200 animate-in fade-in zoom-in-95`}
                            >
                              <span className="absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l-2 border-t-2 border-primary/80 rounded-tl-xs" />
                              <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r-2 border-t-2 border-sky-500/80 rounded-tr-xs" />
                              <span className="absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b-2 border-l-2 border-sky-500/80 rounded-bl-xs" />
                              <span className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-primary/80 rounded-br-xs" />

                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[9px] font-bold tracking-widest text-ink/80">
                                  {spot.code}
                                </span>
                                <span
                                  className={`rounded-full border px-1.5 py-0.5 font-mono text-[9px] font-bold ${badgeColor}`}
                                >
                                  {spot.status}
                                </span>
                              </div>
                              <p className="mt-1.5 font-display text-sm font-bold text-ink">
                                {spot.title}
                              </p>
                              <p className="mt-1 text-[11px] font-medium leading-snug text-ink/90">
                                {spot.desc}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-widest text-sky-700/80">
                    Hover or tap any glowing node to inspect the anatomy
                  </p>
                </div>

                {/* 4-Column At-a-Glance Strip (Zero Prices) */}
                <div className="grid gap-3 border-t border-sky-200/70 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { icon: Clock, label: "Procedure Time", val: detail.stats.duration },
                    { icon: Building2, label: "Hospital Stay", val: detail.stats.stay },
                    { icon: HeartPulse, label: "Clinical Standard", val: detail.stats.outcome },
                    { icon: Activity, label: "Fit to Travel", val: detail.stats.travel },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center gap-2.5 rounded-lg border border-sky-100 bg-sky-50/50 px-3 py-2.5"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-sky-100 text-primary">
                        <stat.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                          {stat.label}
                        </p>
                        <p className="text-xs font-bold text-ink">{stat.val}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 2. When Doctors Recommend It */}
            <section className="scroll-mt-24" data-reveal="fade-up">
              <h2 className="font-display text-xl font-bold text-primary sm:text-2xl">
                When Is {detail.shortTitle} Needed?
              </h2>
              <p className="mt-2 text-sm text-slate-600">{detail.indicationsIntro}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2" data-stagger>
                {detail.indications.map((item) => (
                  <div
                    key={item.t}
                    className="motion-card rounded-xl border border-sky-200/80 bg-white p-4 shadow-2xs"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <h3 className="text-sm font-bold text-ink">{item.t}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.d}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. How It Is Done / Approaches */}
            <section className="scroll-mt-24" data-reveal="fade-up">
              <h2 className="font-display text-xl font-bold text-primary sm:text-2xl">
                {detail.techniquesTitle}
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3" data-stagger>
                {detail.techniques.map((type) => (
                  <div
                    key={type.title}
                    className="motion-card flex flex-col justify-between rounded-xl border border-sky-200/80 bg-sky-50/40 p-5"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
                        {type.tag}
                      </span>
                      <h3 className="mt-2.5 font-display text-base font-bold text-ink">
                        {type.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">{type.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Safety & Recovery Timeline */}
            <section className="scroll-mt-24" data-reveal="fade-up">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-sky-200/80 bg-white p-6 shadow-2xs">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                    <h2 className="font-display text-lg font-bold">Patient Safety</h2>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {detail.safetyText}
                  </p>
                </div>

                <div className="rounded-xl border border-sky-200/80 bg-sky-50/60 p-6 shadow-2xs">
                  <div className="flex items-center gap-2 text-primary">
                    <Stethoscope className="h-5 w-5" />
                    <h2 className="font-display text-lg font-bold">Recovery Timeline</h2>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-ink/90 sm:text-sm">
                    {detail.recoverySteps.map((step) => (
                      <li key={step.label} className="flex gap-2">
                        <span className="font-bold text-primary shrink-0">{step.label}</span>
                        <span>{step.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 5. Top Accredited Partner Hospitals */}
            <section id="top-hospitals" className="scroll-mt-24" data-reveal="fade-up">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-primary sm:text-2xl">
                  Top Partner Hospitals{" "}
                  {selectedCity !== "All" ? `in ${selectedCity}` : "in India"}
                </h2>
                {selectedCity !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCity("All")}
                    className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
                  >
                    Show All Cities
                  </button>
                )}
              </div>

              <div className="mt-6 divide-y divide-sky-100 rounded-xl border border-sky-200 bg-white shadow-xs">
                {displayedHospitals.map((h) => (
                  <article
                    key={h.id}
                    className="grid gap-5 p-5 transition-colors hover:bg-sky-50/30 sm:grid-cols-[200px_1fr] sm:items-center"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-sky-100 bg-sky-50">
                      <img
                        src={h.image}
                        alt={h.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <span className="absolute right-2 top-2 rounded-full bg-primary/90 px-2 py-0.5 text-[10px] font-bold text-white">
                        {h.accreditation}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-primary sm:text-lg">
                        <Link
                          href={`/hospitals/${h.slug}`}
                          className="hover:text-sky-700 transition-colors"
                        >
                          {h.name}
                        </Link>
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-sky-700">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {h.locality} · {h.city} · {h.beds}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {h.description}
                      </p>
                      <div className="mt-4 flex flex-wrap justify-end gap-2.5">
                        <Link
                          href={`/hospitals/${h.slug}`}
                          className="rounded-md bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-900"
                        >
                          View Details
                        </Link>
                        <a
                          href="#procedure-consultation-form"
                          className="rounded-md bg-sky-700 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-800"
                        >
                          Book Appointment
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 6. Practical Patient FAQs */}
            <section id="faqs" className="scroll-mt-24" data-reveal="fade-up">
              <h2 className="font-display text-xl font-bold text-primary sm:text-2xl">
                Frequently Asked Questions
              </h2>
              <Accordion
                type="single"
                collapsible
                className="mt-4 rounded-xl border border-sky-200 bg-white px-5"
              >
                {detail.faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`faq-${idx}`}>
                    <AccordionTrigger className="text-left text-sm font-semibold text-ink">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-xs sm:text-sm text-slate-600">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            {/* 7. Inline Consultation Form */}
            <section
              id="procedure-consultation-form"
              className="scroll-mt-24 rounded-2xl bg-ink p-6 text-white shadow-xl sm:p-10"
              data-reveal="fade-up"
            >
              <div className="text-center">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Need help choosing the right hospital?
                </h2>
                <p className="mt-2 text-sm text-sky-200">
                  Get a free treatment plan for {detail.shortTitle} from our medical coordinators.
                </p>
              </div>

              {formStatus === "success" ? (
                <div className="mt-8 rounded-xl border border-sky-300/30 bg-white/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-sky-300" />
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    Consultation Request Received
                  </h3>
                  <p className="mt-1 text-sm text-sky-100">
                    Our medical coordinator will reply within 2–4 hours with specialist hospital
                    options.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="mt-7 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="proc-name" className="block text-xs font-semibold text-sky-100">
                        Name<span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="proc-name"
                        required
                        placeholder="Patient Name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="mt-1.5 h-10 w-full rounded-md bg-white px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="proc-email" className="block text-xs font-semibold text-sky-100">
                        Email
                      </label>
                      <input
                        id="proc-email"
                        type="email"
                        placeholder="Enter email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="mt-1.5 h-10 w-full rounded-md bg-white px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="proc-country" className="block text-xs font-semibold text-sky-100">
                        Country<span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="proc-country"
                        required
                        placeholder="e.g. Nigeria, Kenya, Ghana, India"
                        value={form.country}
                        onChange={(e) => setForm({ ...form, country: e.target.value })}
                        className="mt-1.5 h-10 w-full rounded-md bg-white px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="proc-city" className="block text-xs font-semibold text-sky-100">
                        City<span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="proc-city"
                        required
                        placeholder="Enter City"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="mt-1.5 h-10 w-full rounded-md bg-white px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="proc-phone" className="block text-xs font-semibold text-sky-100">
                        Phone / WhatsApp Number<span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="proc-phone"
                        required
                        placeholder="Your Phone number"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="mt-1.5 h-10 w-full rounded-md bg-white px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                    <div>
                      <label htmlFor="proc-age" className="block text-xs font-semibold text-sky-100">
                        Patient Age<span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="proc-age"
                        required
                        placeholder="Patient Age"
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        className="mt-1.5 h-10 w-full rounded-md bg-white px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sky-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="proc-dob" className="block text-xs font-semibold text-sky-100">
                      Date of Birth
                    </label>
                    <input
                      id="proc-dob"
                      type="date"
                      value={form.dob}
                      onChange={(e) => setForm({ ...form, dob: e.target.value })}
                      className="mt-1.5 h-10 w-full rounded-md bg-white px-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sky-300"
                    />
                  </div>

                  <div>
                    <label htmlFor="proc-issue" className="block text-xs font-semibold text-sky-100">
                      Medical Issue<span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      id="proc-issue"
                      required
                      rows={3}
                      placeholder={`Briefly describe symptoms or diagnosis for ${detail.shortTitle}...`}
                      value={form.issue}
                      onChange={(e) => setForm({ ...form, issue: e.target.value })}
                      className="mt-1.5 w-full rounded-md bg-white p-3 text-sm text-ink outline-none focus:ring-2 focus:ring-sky-300"
                    />
                  </div>

                  {formError && <p className="text-xs font-medium text-rose-300">{formError}</p>}

                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className="inline-flex items-center gap-2 rounded-md border border-sky-300/60 bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-sky-600 disabled:opacity-60 cursor-pointer"
                  >
                    {formStatus === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
                    Submit
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
