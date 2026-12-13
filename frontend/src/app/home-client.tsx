"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "@/components/ui/link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  HeartPulse,
  Ribbon,
  Brain,
  Bone,
  Activity,
  Droplets,
  Shield,
  Stethoscope,
  Microscope,
  Wind,
  Thermometer,
  Sparkles,
  Eye,
  Ear,
  Baby,
  Smile,
} from "lucide-react";
import { MEDICAL_SPECIALTIES } from "@/lib/medical-catalog";
import { PARTNER_HOSPITALS, PARTNER_HOSPITAL_CITIES } from "@/lib/partner-hospitals";

const CARDS_PER_VIEW = 4;
const SOLUTIONS_PER_VIEW = 6;

const SOLUTION_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  heart: HeartPulse,
  ribbon: Ribbon,
  brain: Brain,
  bone: Bone,
  activity: Activity,
  droplets: Droplets,
  shield: Shield,
  stethoscope: Stethoscope,
  microscope: Microscope,
  wind: Wind,
  thermometer: Thermometer,
  sparkles: Sparkles,
  eye: Eye,
  ear: Ear,
  baby: Baby,
  smile: Smile,
};

export function HomeClient({
  data,
}: {
  data: {
    specialties: any[];
    hospitals: any[];
    doctors: any[];
    posts: any[];
    treatments: any[];
  };
  settings?: any;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [selectedCity, setSelectedCity] = useState<string>(PARTNER_HOSPITAL_CITIES[0] || "New Delhi");
  const [slideIndex, setSlideIndex] = useState(0);
  const [solutionIndex, setSolutionIndex] = useState(0);

  const { hospitals = [], doctors = [], treatments = [] } = data || {};

  const query = q.trim().toLowerCase();
  const matchedSpecialties = query
    ? MEDICAL_SPECIALTIES.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.doctorType.toLowerCase().includes(query) ||
          s.procedures.some((p) => p.toLowerCase().includes(query)),
      ).slice(0, 4)
    : [];
  const matchedTreatments = query
    ? treatments.filter((t) => t.name.toLowerCase().includes(query)).slice(0, 4)
    : [];
  const matchedPartnerHospitals = query
    ? PARTNER_HOSPITALS.filter(
        (h) =>
          h.name.toLowerCase().includes(query) ||
          h.city.toLowerCase().includes(query) ||
          h.group.toLowerCase().includes(query),
      ).slice(0, 4)
    : [];
  const matchedDbHospitals = query
    ? hospitals
        .filter(
          (h) =>
            h.name.toLowerCase().includes(query) ||
            (h.city && h.city.toLowerCase().includes(query)),
        )
        .slice(0, 2)
    : [];
  const matchedDoctors = query
    ? doctors
        .filter(
          (d) =>
            d.name.toLowerCase().includes(query) ||
            (d.title && d.title.toLowerCase().includes(query)),
        )
        .slice(0, 3)
    : [];

  const hasMatches =
    matchedSpecialties.length > 0 ||
    matchedTreatments.length > 0 ||
    matchedPartnerHospitals.length > 0 ||
    matchedDbHospitals.length > 0 ||
    matchedDoctors.length > 0;

  // Hospitals filtered by selected city
  const cityHospitals = PARTNER_HOSPITALS.filter((h) => h.city === selectedCity);
  const maxStart = Math.max(0, cityHospitals.length - CARDS_PER_VIEW);
  const safeStart = Math.min(slideIndex, maxStart);
  const visibleHospitals = cityHospitals.slice(safeStart, safeStart + CARDS_PER_VIEW);

  function handleCityChange(city: string) {
    setSelectedCity(city);
    setSlideIndex(0);
  }

  function handlePrev() {
    setSlideIndex((prev) => Math.max(0, prev - 1));
  }

  function handleNext() {
    setSlideIndex((prev) => Math.min(maxStart, prev + 1));
  }

  // Comprehensive Medical Solutions (6-card carousel across all 22 specialties)
  const maxSolutionStart = Math.max(0, MEDICAL_SPECIALTIES.length - SOLUTIONS_PER_VIEW);
  const safeSolutionStart = Math.min(solutionIndex, maxSolutionStart);
  const visibleSolutions = MEDICAL_SPECIALTIES.slice(
    safeSolutionStart,
    safeSolutionStart + SOLUTIONS_PER_VIEW,
  );

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[460px] sm:min-h-[520px] md:min-h-[560px] items-center justify-center overflow-hidden border-b border-sky-200">
        <img
          src="/images/hero.jpg"
          alt="MedJourney Healthcare Center"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-ink/75 via-primary/60 to-ink/80 backdrop-brightness-90"
          aria-hidden="true"
        />

        <div className="container-page relative z-10 w-full py-14 text-center">
          <h1 className="mx-auto max-w-4xl font-display text-3xl font-bold tracking-tight text-white drop-shadow-md sm:text-4xl md:text-5xl lg:text-6xl">
            Treatment With Care and Compassion
          </h1>

          <form
            role="search"
            className="relative mx-auto mt-7 w-full max-w-3xl"
            onSubmit={(e) => {
              e.preventDefault();
              if (matchedTreatments[0]) router.push(`/treatments/${matchedTreatments[0].slug}`);
              else if (matchedPartnerHospitals[0])
                router.push(`/hospitals/${matchedPartnerHospitals[0].slug}`);
              else if (matchedDbHospitals[0]) router.push(`/hospitals/${matchedDbHospitals[0].slug}`);
              else if (matchedDoctors[0]) router.push(`/doctors/${matchedDoctors[0].slug}`);
              else if (matchedSpecialties[0])
                router.push(`/contact?specialty=${encodeURIComponent(matchedSpecialties[0].id)}`);
              else router.push(`/treatments?q=${encodeURIComponent(q.trim())}`);
            }}
          >
            <label htmlFor="hero-search" className="sr-only">
              Search by treatment, specialty, doctor or hospital
            </label>
            <div className="flex items-center overflow-hidden rounded-lg bg-white shadow-2xl ring-2 ring-sky-200/70 focus-within:ring-sky-400 transition-shadow">
              <input
                id="hero-search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search treatment, specialty, doctor or hospital"
                className="h-13 sm:h-14 w-full bg-transparent px-4 sm:px-6 text-ink outline-none placeholder:text-slate-500 text-sm sm:text-base"
                autoComplete="off"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex h-13 w-13 sm:h-14 sm:w-14 shrink-0 items-center justify-center bg-primary text-white hover:bg-ink transition-colors cursor-pointer"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-center text-xs sm:text-sm text-sky-100/90 drop-shadow-sm">
              Example: Knee replacement, Medanta, Max Saket, Fortis FMRI, Artemis, Apollo
            </p>

            {/* Categorized Autocomplete Dropdown */}
            {hasMatches && (
              <div className="absolute left-0 right-0 z-30 mt-2 max-h-[65vh] overflow-y-auto rounded-xl border border-sky-200 bg-white p-2 text-left shadow-2xl divide-y divide-sky-100">
                {matchedPartnerHospitals.length > 0 && (
                  <div className="py-1.5">
                    <span className="block px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-700">
                      Partner Hospitals
                    </span>
                    <ul className="mt-0.5 space-y-0.5">
                      {matchedPartnerHospitals.map((h) => (
                        <li key={h.id}>
                          <Link
                            href={`/hospitals/${h.slug}`}
                            className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-sky-50 hover:text-primary"
                          >
                            <span>{h.name}</span>
                            <span className="text-xs text-primary">{h.city} →</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {matchedSpecialties.length > 0 && (
                  <div className="py-1.5">
                    <span className="block px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-700">
                      Specialties &amp; Doctors
                    </span>
                    <ul className="mt-0.5 space-y-0.5">
                      {matchedSpecialties.map((s) => (
                        <li key={s.id}>
                          <Link
                            href={`/contact?specialty=${encodeURIComponent(s.id)}`}
                            className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-sky-50 hover:text-primary"
                          >
                            <span>{s.name}</span>
                            <span className="text-xs text-primary">{s.doctorType} →</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {matchedTreatments.length > 0 && (
                  <div className="py-1.5">
                    <span className="block px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-700">
                      Treatments
                    </span>
                    <ul className="mt-0.5 space-y-0.5">
                      {matchedTreatments.map((t) => (
                        <li key={t.id}>
                          <Link
                            href={`/treatments/${t.slug}`}
                            className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-sky-50 hover:text-primary"
                          >
                            <span>{t.name}</span>
                            <span className="text-xs text-muted-foreground">View →</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {matchedDbHospitals.length > 0 && (
                  <div className="py-1.5">
                    <span className="block px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-700">
                      Directory Hospitals
                    </span>
                    <ul className="mt-0.5 space-y-0.5">
                      {matchedDbHospitals.map((h) => (
                        <li key={h.id}>
                          <Link
                            href={`/hospitals/${h.slug}`}
                            className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-sky-50 hover:text-primary"
                          >
                            <span>{h.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {[h.city, h.country].filter(Boolean).join(", ")} →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {matchedDoctors.length > 0 && (
                  <div className="py-1.5">
                    <span className="block px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-700">
                      Doctors
                    </span>
                    <ul className="mt-0.5 space-y-0.5">
                      {matchedDoctors.map((d) => (
                        <li key={d.id}>
                          <Link
                            href={`/doctors/${d.slug}`}
                            className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-sky-50 hover:text-primary"
                          >
                            <span>{d.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {d.title || "Specialist"} →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Section 1: Reliable Doctors, Top Hospitals and Personal Care and Treatment */}
      <section className="bg-white py-14 md:py-16">
        <div className="container-page">
          <h2 className="text-center font-display text-2xl font-bold text-ink sm:text-3xl md:text-[32px]">
            Reliable Doctors, Top Hospitals and Personal Care and Treatment
          </h2>

          <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* Card 1 */}
            <Link
              href="/doctors"
              className="group flex flex-col items-center justify-center rounded-lg border border-sky-200/80 bg-sky-50/75 px-6 py-10 text-center transition-all duration-200 hover:border-primary hover:bg-sky-100/70 hover:shadow-md"
            >
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-16 w-16 text-primary transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              >
                <path d="M23 19c0-5.5 4-10 9-10s9 4.5 9 10v4c0 5-4 9-9 9s-9-4-9-9v-4z" />
                <path d="M23 17c3 0 6-2 9-2s6 2 9 2" />
                <path d="M14 54v-5c0-6.5 5.5-12 12-12h12c6.5 0 12 5.5 12 12v5H14z" />
                <path d="M27 37l5 10 5-10" />
                <path d="M22 39v7a3 3 0 0 0 6 0v-2" />
                <circle cx="42" cy="46" r="2.5" />
                <path d="M42 39v4.5" />
              </svg>
              <p className="mt-5 text-sm font-medium leading-snug text-ink sm:text-[15px]">
                Specialized doctor selection for patient
              </p>
            </Link>

            {/* Card 2 */}
            <Link
              href="/contact?service=cost-estimate"
              className="group flex flex-col items-center justify-center rounded-lg border border-sky-200/80 bg-sky-50/75 px-6 py-10 text-center transition-all duration-200 hover:border-primary hover:bg-sky-100/70 hover:shadow-md"
            >
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-16 w-16 text-primary transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              >
                <rect x="14" y="10" width="28" height="44" rx="3" />
                <rect x="19" y="15" width="18" height="7" rx="1" />
                <rect x="19" y="27" width="4" height="4" rx="0.5" />
                <rect x="26" y="27" width="4" height="4" rx="0.5" />
                <rect x="33" y="27" width="4" height="4" rx="0.5" />
                <rect x="19" y="35" width="4" height="4" rx="0.5" />
                <rect x="26" y="35" width="4" height="4" rx="0.5" />
                <rect x="19" y="43" width="4" height="4" rx="0.5" />
                <rect x="26" y="43" width="4" height="4" rx="0.5" />
                <circle cx="43" cy="44" r="10" className="fill-sky-50" />
                <path d="M43 38v12" />
                <path d="M46 41.2c0-1.3-1.3-2.2-3-2.2s-3 .9-3 2.2 1.2 2 3 2.5 3 1.2 3 2.6-1.3 2.2-3 2.2-3-.9-3-2.2" />
              </svg>
              <p className="mt-5 text-sm font-medium leading-snug text-ink sm:text-[15px]">
                Free consultation and quotation
              </p>
            </Link>

            {/* Card 3 */}
            <Link
              href="/hospitals"
              className="group flex flex-col items-center justify-center rounded-lg border border-sky-200/80 bg-sky-50/75 px-6 py-10 text-center transition-all duration-200 hover:border-primary hover:bg-sky-100/70 hover:shadow-md"
            >
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-16 w-16 text-primary transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              >
                <rect x="14" y="13" width="28" height="41" rx="3" />
                <path d="M23 13v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
                <path d="M25 22h6v4h4v6h-4v4h-6v-4h-4v-6h4v-4z" />
                <line x1="20" y1="43" x2="31" y2="43" />
                <line x1="20" y1="48" x2="29" y2="48" />
                <circle cx="43" cy="43" r="11" className="fill-sky-50" />
                <path d="M43 49.5s-6.5-3.8-6.5-8a3.6 3.6 0 0 1 6.5-2.1A3.6 3.6 0 0 1 49.5 41.5c0 4.2-6.5 8-6.5 8z" />
              </svg>
              <p className="mt-5 text-sm font-medium leading-snug text-ink sm:text-[15px]">
                Quality treatment in top hospitals in less price
              </p>
            </Link>

            {/* Card 4 */}
            <Link
              href="/services"
              className="group flex flex-col items-center justify-center rounded-lg border border-sky-200/80 bg-sky-50/75 px-6 py-10 text-center transition-all duration-200 hover:border-primary hover:bg-sky-100/70 hover:shadow-md"
            >
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-16 w-16 text-primary transition-transform duration-200 group-hover:scale-105"
                aria-hidden="true"
              >
                <circle cx="32" cy="14" r="4.5" />
                <path d="M24 25c0-3.5 3.5-6 8-6s8 2.5 8 6v4H24v-4z" />
                <circle cx="17" cy="36" r="4" />
                <path d="M10 49c0-3.2 3-5.5 7-5.5s7 2.3 7 5.5v3H10v-3z" />
                <circle cx="47" cy="36" r="4" />
                <path d="M40 49c0-3.2 3-5.5 7-5.5s7 2.3 7 5.5v3H40v-3z" />
                <circle cx="32" cy="39" r="5" />
                <path d="M32 31v2.5M32 44.5V47M24 39h2.5M37.5 39H40M26.5 33.5l1.8 1.8M35.7 42.7l1.8 1.8M37.5 33.5l-1.8 1.8M28.3 42.7l-1.8 1.8" />
              </svg>
              <p className="mt-5 text-sm font-medium leading-snug text-ink sm:text-[15px]">
                Compare prices and get special packages and offers.
              </p>
            </Link>
          </div>

          {/* Centered Book a Free Consultation CTA */}
          <div className="mt-12 text-center">
            <Link
              href="/contact?service=second-opinion"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-ink hover:shadow-lg active:scale-95"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Trusted Healthcare Institutions Across India */}
      <section className="border-t border-sky-200/80">
        {/* Light Blue Header Band with City Selector */}
        <div className="bg-sky-50/90 py-12 text-center">
          <div className="container-page">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Trusted Healthcare Institutions Across India
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Receive care at globally recognized hospitals known for excellence, innovation, and
              patient safety.
            </p>

            {/* Dynamic City Selector strictly populated from our partner hospitals */}
            <div className="mt-6 flex justify-center">
              <label htmlFor="hospital-city-select" className="sr-only">
                Select Hospital City
              </label>
              <select
                id="hospital-city-select"
                value={selectedCity}
                onChange={(e) => handleCityChange(e.target.value)}
                className="h-11 w-56 cursor-pointer rounded-md border border-sky-300 bg-white px-3.5 text-sm font-semibold text-ink shadow-xs outline-none transition-colors hover:border-primary focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {PARTNER_HOSPITAL_CITIES.map((city) => {
                  const count = PARTNER_HOSPITALS.filter((h) => h.city === city).length;
                  return (
                    <option key={city} value={city}>
                      {city} ({count})
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        </div>

        {/* 4-Card Hospital Carousel */}
        <div className="bg-white py-12">
          <div className="container-page">
            <div className="relative flex items-center">
              {/* Left Arrow */}
              <button
                type="button"
                onClick={handlePrev}
                disabled={safeStart === 0}
                aria-label="Previous hospitals"
                className="mr-2 sm:mr-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-white text-primary shadow-xs transition-all hover:border-primary hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Cards Grid */}
              <div className="grid flex-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {visibleHospitals.map((hospital) => (
                  <Link
                    key={hospital.id}
                    href={`/hospitals/${hospital.slug}`}
                    className="group block text-center"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-sky-200 bg-sky-50 shadow-xs transition-all duration-200 group-hover:border-primary group-hover:shadow-md">
                      <img
                        src={hospital.image}
                        alt={hospital.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-2 top-2 rounded-full bg-primary/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
                        {hospital.accreditation}
                      </span>
                    </div>
                    <h3 className="mt-3 px-1 text-sm font-bold leading-snug text-ink transition-colors group-hover:text-primary">
                      {hospital.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{hospital.locality}</p>
                  </Link>
                ))}
              </div>

              {/* Right Arrow */}
              <button
                type="button"
                onClick={handleNext}
                disabled={safeStart >= maxStart}
                aria-label="Next hospitals"
                className="ml-2 sm:ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-white text-primary shadow-xs transition-all hover:border-primary hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Subtle count & pagination status */}
            <div className="mt-6 flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span>
                Showing {safeStart + 1}–{Math.min(safeStart + CARDS_PER_VIEW, cityHospitals.length)}{" "}
                of {cityHospitals.length} partner hospital{cityHospitals.length === 1 ? "" : "s"} in{" "}
                <strong className="text-ink">{selectedCity}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Comprehensive Medical Solutions for Every Need */}
      <section className="border-t border-sky-200/70 bg-white py-16 md:py-20">
        <div className="container-page">
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Comprehensive Medical Solutions for Every Need
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Access world-class medical treatments at affordable costs — all in one place.
            </p>
          </div>

          <div className="relative mt-10 flex items-center">
            {/* Left Arrow */}
            <button
              type="button"
              onClick={() => setSolutionIndex((prev) => Math.max(0, prev - 1))}
              disabled={safeSolutionStart === 0}
              aria-label="Previous medical solutions"
              className="mr-2 sm:mr-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-white text-primary shadow-xs transition-all hover:border-primary hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* 6-Card Square Icon Grid */}
            <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {visibleSolutions.map((spec) => {
                const Icon = SOLUTION_ICONS[spec.iconName] ?? Stethoscope;
                return (
                  <Link
                    key={spec.id}
                    href={`/contact?specialty=${encodeURIComponent(spec.id)}`}
                    className="group flex flex-col items-center text-center"
                  >
                    <div className="flex aspect-square w-full items-center justify-center rounded-xl border-2 border-sky-300/80 bg-white p-6 shadow-2xs transition-all duration-200 group-hover:border-primary group-hover:bg-sky-50/70 group-hover:shadow-md">
                      <Icon
                        className="h-14 w-14 text-primary transition-transform duration-200 group-hover:scale-110"
                        strokeWidth={1.6}
                      />
                    </div>
                    <span className="mt-3 px-1 text-xs font-semibold leading-snug text-ink transition-colors group-hover:text-primary sm:text-[13px]">
                      {spec.name}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={() => setSolutionIndex((prev) => Math.min(maxSolutionStart, prev + 1))}
              disabled={safeSolutionStart >= maxSolutionStart}
              aria-label="Next medical solutions"
              className="ml-2 sm:ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-white text-primary shadow-xs transition-all hover:border-primary hover:bg-sky-50 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Centered Explore Treatment Options CTA */}
          <div className="mt-10 text-center">
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-ink hover:shadow-lg active:scale-95"
            >
              <span>Explore Treatment Options</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Stats & Free Services Promise */}
      <section className="border-t border-sky-200/70 bg-white py-16 md:py-20">
        <div className="container-page">
          {/* 3-Column Metrics */}
          <div className="mx-auto grid max-w-4xl gap-10 sm:grid-cols-3">
            {/* Stat 1: Top Class Hospitals */}
            <div className="flex flex-col items-center text-center">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-16 w-16 text-primary"
                aria-hidden="true"
              >
                <rect x="20" y="16" width="24" height="38" rx="1" />
                <rect x="10" y="28" width="10" height="26" rx="1" />
                <rect x="44" y="28" width="10" height="26" rx="1" />
                <rect x="25" y="9" width="14" height="7" rx="1" />
                <path d="M32 10.8v3.4M30.3 12.5h3.4" />
                <rect x="25" y="22" width="4" height="4" />
                <rect x="35" y="22" width="4" height="4" />
                <rect x="25" y="30" width="4" height="4" />
                <rect x="35" y="30" width="4" height="4" />
                <rect x="28" y="42" width="8" height="12" />
                <rect x="13" y="33" width="4" height="4" />
                <rect x="13" y="41" width="4" height="4" />
                <rect x="47" y="33" width="4" height="4" />
                <rect x="47" y="41" width="4" height="4" />
              </svg>
              <p className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">75+</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                Top Class Hospitals
              </p>
            </div>

            {/* Stat 2: Experienced Doctors */}
            <div className="flex flex-col items-center text-center">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-16 w-16 text-primary"
                aria-hidden="true"
              >
                <path d="M23 20c0-5.5 4-10 9-10s9 4.5 9 10v4c0 5-4 9-9 9s-9-4-9-9v-4z" />
                <path d="M23 18c3 0 6-2 9-2s6 2 9 2" />
                <path d="M14 54v-5c0-6.5 5.5-12 12-12h12c6.5 0 12 5.5 12 12v5H14z" />
                <path d="M27 37l5 10 5-10" />
                <path d="M22 39v7a3 3 0 0 0 6 0v-2" />
                <circle cx="42" cy="46" r="2.5" />
                <path d="M42 39v4.5" />
              </svg>
              <p className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">1,200+</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                Experienced Doctors
              </p>
            </div>

            {/* Stat 3: Patients Assisted */}
            <div className="flex flex-col items-center text-center">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-16 w-16 text-primary"
                aria-hidden="true"
              >
                <path d="M32 23s-6.5-4-6.5-8.5a3.7 3.7 0 0 1 6.5-2.2 3.7 3.7 0 0 1 6.5 2.2C38.5 19 32 23 32 23z" />
                <circle cx="21" cy="31" r="4.5" />
                <path d="M13 48v-4c0-4 3.5-7 8-7 2 0 3.8.6 5.2 1.7" />
                <circle cx="43" cy="31" r="4.5" />
                <path d="M51 48v-4c0-4-3.5-7-8-7-2 0-3.8.6-5.2 1.7" />
                <circle cx="32" cy="39" r="4" />
                <path d="M24 53v-3c0-3.5 3.5-6 8-6s8 2.5 8 6v3H24z" />
              </svg>
              <p className="mt-4 font-display text-3xl font-bold text-primary sm:text-4xl">
                25,000+
              </p>
              <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
                Patients Assisted
              </p>
            </div>
          </div>

          {/* Bordered Promise Box */}
          <div className="mx-auto mt-12 max-w-4xl rounded-xl border border-sky-300 bg-sky-50/40 px-6 py-10 text-center shadow-2xs sm:px-12">
            <h3 className="font-display text-lg text-ink sm:text-2xl">
              <strong className="font-bold">Result Oriented</strong> Medical Treatment with
              MedJourney!
            </h3>
            <p className="mt-3 text-sm font-medium text-primary sm:text-base">
              Our Services are totally Free and the hospitals never increase your bills
            </p>
            <p className="mt-1.5 text-sm text-primary/90 sm:text-base">
              <strong className="font-bold text-ink">25,000+ patients</strong> from{" "}
              <strong className="font-bold text-ink">45+ countries</strong> have experienced our
              services
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
