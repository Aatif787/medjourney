"use client";

import { useState, useMemo } from "react";
import Link from "@/components/ui/link";
import { Search, ChevronRight, MapPin, Building2, CheckCircle2 } from "lucide-react";
import {
  FEATURED_ORDERED_HOSPITALS,
  PARTNER_HOSPITAL_CITIES,
  PARTNER_HOSPITAL_GROUPS,
} from "@/lib/partner-hospitals";
import { slugifyProcedure } from "@/lib/procedure-details";

const BY_TREATMENT_LINKS = [
  "CAR T-Cell Therapy",
  "Liver Transplant",
  "Bone Marrow Transplant",
  "Hip Replacement Surgery",
  "Coronary Artery Bypass Grafting (CABG) Surgery",
  "Spine Surgery",
  "Heart Transplant",
  "Kidney Transplant",
  "TAVR (Transcatheter Aortic Valve Replacement)",
  "Robotic Total Knee Replacement (TKR)",
  "Deep Brain Stimulation (DBS) for Parkinson's",
  "Brain Tumor Surgery",
  "Cochlear Implant Surgery",
  "Bariatric & Metabolic Surgery",
  "Prostate Cancer Surgery",
  "IVF & Fertility Treatment",
  "Urology Treatment",
  "Ophthalmology & Cornea Transplant",
];

export function HospitalsClient({
  initialQuery = "",
  initialCity = "All",
  initialGroup = "All",
}: {
  initialQuery?: string;
  initialCity?: string;
  initialGroup?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCity, setSelectedCity] = useState<string>(
    initialCity && PARTNER_HOSPITAL_CITIES.includes(initialCity) ? initialCity : "All",
  );
  const [selectedGroup, setSelectedGroup] = useState<string>(initialGroup || "All");

  const filteredHospitals = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FEATURED_ORDERED_HOSPITALS.filter((h) => {
      if (selectedCity !== "All" && h.city !== selectedCity) return false;
      if (selectedGroup !== "All" && h.group !== selectedGroup) return false;
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.locality.toLowerCase().includes(q) ||
        h.group.toLowerCase().includes(q) ||
        h.specialties.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCity, selectedGroup]);

  function handleCitySelect(city: string) {
    setSelectedCity(city);
    if (typeof window !== "undefined") {
      const el = document.getElementById("hospital-directory-list");
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
  }

  return (
    <>
      {/* Top Banner — Centered Title & Breadcrumb matching /treatments */}
      <section className="relative overflow-hidden bg-gradient-to-r from-ink via-primary to-ink py-14 text-center text-white md:py-16">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(125,211,252,0.18),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[40px]">
            Hospitals in India
          </h1>
          <p className="mx-auto mt-2.5 max-w-2xl text-sm text-sky-100/90 sm:text-base">
            Accredited super-speciality hospitals across our verified partner networks with
            dedicated international patient support.
          </p>
          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-sky-100/90"
          >
            <Link href="/" className="font-semibold text-white hover:text-sky-200 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span className="text-sky-100">Hospitals</span>
          </nav>
        </div>
      </section>

      {/* Main 2-Column Directory matching reference layout */}
      <div className="container-page py-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:items-start">
          {/* Left Sticky Sidebar: By City + By Treatment */}
          <aside className="rounded-lg border border-sky-200/80 bg-slate-50/90 p-5 space-y-8 lg:sticky lg:top-24">
            {/* By City */}
            <div>
              <h2 className="font-display text-lg font-bold text-ink">By City</h2>
              <ul className="mt-3 max-h-80 overflow-y-auto pr-2 space-y-1.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => handleCitySelect("All")}
                    className={`flex w-full items-center justify-between text-left transition-colors cursor-pointer ${
                      selectedCity === "All"
                        ? "font-bold text-primary"
                        : "text-sky-800 hover:text-primary"
                    }`}
                  >
                    <span>All Cities</span>
                    <span className="text-xs text-slate-400">
                      ({FEATURED_ORDERED_HOSPITALS.length})
                    </span>
                  </button>
                </li>
                {PARTNER_HOSPITAL_CITIES.map((city) => {
                  const count = FEATURED_ORDERED_HOSPITALS.filter((h) => h.city === city).length;
                  const active = selectedCity === city;
                  return (
                    <li key={city}>
                      <button
                        type="button"
                        onClick={() => handleCitySelect(city)}
                        className={`flex w-full items-center justify-between text-left transition-colors cursor-pointer ${
                          active
                            ? "font-bold text-primary"
                            : "text-sky-800 hover:text-primary"
                        }`}
                      >
                        <span>{city}</span>
                        <span className="text-xs text-slate-400">({count})</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <hr className="border-sky-200/70" />

            {/* By Treatment */}
            <div>
              <h2 className="font-display text-lg font-bold text-ink">By Treatment</h2>
              <ul className="mt-3 max-h-72 overflow-y-auto pr-2 space-y-2 text-sm">
                {BY_TREATMENT_LINKS.map((treatment) => (
                  <li key={treatment}>
                    <Link
                      href={`/treatments/${slugifyProcedure(treatment)}`}
                      className="block leading-snug text-sky-800 hover:text-primary hover:underline transition-colors"
                    >
                      {treatment}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right Main Content Column */}
          <div id="hospital-directory-list" className="min-w-0">
            {/* Search & Hospital Network Filter Bar */}
            <div className="mb-6 space-y-3 rounded-xl border border-sky-200/80 bg-white p-4 shadow-xs">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search hospital name, city, or specialty (e.g. Medanta, Max Noida, Apollo)..."
                    className="h-10 w-full rounded-lg border border-sky-200 bg-sky-50/40 pl-10 pr-4 text-sm text-ink outline-none transition-colors focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15"
                  />
                </div>
                <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                  Showing {filteredHospitals.length} hospital
                  {filteredHospitals.length === 1 ? "" : "s"}
                  {selectedCity !== "All" ? ` in ${selectedCity}` : ""}
                </span>
              </div>

              {/* 9 Partner Network Filter Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedGroup("All")}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedGroup === "All"
                      ? "bg-primary text-white"
                      : "border border-sky-200 bg-sky-50/60 text-ink hover:border-primary hover:text-primary"
                  }`}
                >
                  All Networks
                </button>
                {PARTNER_HOSPITAL_GROUPS.map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setSelectedGroup(grp)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedGroup === grp
                        ? "bg-primary text-white"
                        : "border border-sky-200 bg-sky-50/60 text-ink hover:border-primary hover:text-primary"
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>
            </div>

            {/* Horizontal Stacked Hospital Rows — Matches Reference Screenshot */}
            {filteredHospitals.length > 0 ? (
              <div className="divide-y divide-slate-200 rounded-xl border border-sky-200/80 bg-white px-5 shadow-xs sm:px-7">
                {filteredHospitals.map((h) => (
                  <article
                    key={h.id}
                    className="grid gap-5 py-6 sm:grid-cols-[240px_1fr] md:grid-cols-[260px_1fr] items-start"
                  >
                    {/* Left Hospital Photograph */}
                    <Link
                      href={`/hospitals/${h.slug}`}
                      className="group relative block aspect-[16/10] w-full overflow-hidden rounded-lg border border-sky-100 bg-sky-50 shadow-xs"
                    >
                      <img
                        src={h.image}
                        alt={`${h.name} exterior`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute right-2 top-2 rounded-full bg-primary/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-xs">
                        {h.accreditation}
                      </span>
                    </Link>

                    {/* Right Hospital Details */}
                    <div className="flex min-w-0 flex-col justify-between">
                      <div>
                        <h2 className="font-display text-lg font-bold text-sky-800 sm:text-xl">
                          <Link
                            href={`/hospitals/${h.slug}`}
                            className="hover:text-primary transition-colors"
                          >
                            {h.name}
                          </Link>
                        </h2>

                        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
                          <span className="inline-flex items-center gap-1 text-primary font-semibold">
                            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {h.locality}, {h.city}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Building2 className="h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                            {h.beds}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                            Est. {h.established}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          {h.description}
                        </p>
                      </div>

                      {/* Bottom-Right Action Buttons Matching Reference */}
                      <div className="mt-4 flex flex-wrap justify-end gap-3">
                        <Link
                          href={`/hospitals/${h.slug}`}
                          className="rounded-md bg-primary px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-900 sm:text-sm"
                        >
                          View Details
                        </Link>
                        <Link
                          href={`/contact?treatment=${encodeURIComponent(h.name)}`}
                          className="rounded-md bg-sky-800 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-sky-950 sm:text-sm"
                        >
                          Book Appointment
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-sky-200 bg-white p-12 text-center shadow-xs">
                <Building2 className="mx-auto h-10 w-10 text-sky-400" aria-hidden="true" />
                <h2 className="mt-3 font-display text-lg font-bold text-ink">
                  No hospitals match your filter
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Try clearing your search or selecting All Cities to view all 81 accredited
                  partner hospitals.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCity("All");
                    setSelectedGroup("All");
                  }}
                  className="mt-5 rounded-md bg-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-900 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
