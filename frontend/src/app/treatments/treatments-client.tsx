"use client";

import { useState } from "react";
import Link from "@/components/ui/link";
import {
  Search,
  ChevronRight,
  HeartPulse,
  Ribbon,
  Bone,
  Brain,
  Activity,
  Droplets,
  Shield,
  Stethoscope,
  Microscope,
  Ear,
  Eye,
  Baby,
  Wind,
  Thermometer,
  Sparkles,
  Smile,
} from "lucide-react";
import { TREATMENT_DEPARTMENTS } from "@/lib/treatments-directory";
import { slugifyProcedure } from "@/lib/procedure-details";

const DEPT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: HeartPulse,
  ribbon: Ribbon,
  bone: Bone,
  brain: Brain,
  activity: Activity,
  droplets: Droplets,
  shield: Shield,
  stethoscope: Stethoscope,
  microscope: Microscope,
  ear: Ear,
  eye: Eye,
  baby: Baby,
  wind: Wind,
  thermometer: Thermometer,
  sparkles: Sparkles,
  smile: Smile,
};

export function TreatmentsClient({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [activeDept, setActiveDept] = useState<string>("all");

  const q = query.trim().toLowerCase();

  const filteredDepartments = TREATMENT_DEPARTMENTS.filter(
    (dept) => activeDept === "all" || dept.id === activeDept,
  )
    .map((dept) => {
      if (!q) return dept;
      const deptMatches = dept.title.toLowerCase().includes(q);
      const matchedProcedures = dept.procedures.filter((p) => p.toLowerCase().includes(q));
      if (deptMatches) return dept;
      if (matchedProcedures.length > 0) {
        return { ...dept, procedures: matchedProcedures };
      }
      return null;
    })
    .filter((d): d is NonNullable<typeof d> => d !== null);

  return (
    <>
      {/* Top Banner — Centered Title & Breadcrumb */}
      <section className="relative overflow-hidden bg-gradient-to-r from-ink via-primary to-ink py-14 text-center text-white md:py-16">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(125,211,252,0.18),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="container-page relative z-10">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[40px]">
            Treatments &amp; Procedures
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-3 flex items-center justify-center gap-1.5 text-xs sm:text-sm text-sky-100/90"
          >
            <Link href="/" className="font-semibold text-white hover:text-sky-200 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span className="text-sky-100">Treatments &amp; Procedures</span>
          </nav>
        </div>
      </section>

      {/* Search & Specialty Filter Strip */}
      <section className="border-b border-sky-200/80 bg-sky-50/70 py-6">
        <div className="container-page max-w-5xl">
          <div className="relative mx-auto max-w-xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-700"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search treatment, surgery, or specialty (e.g. CABG, Kidney, IVF, Spine)..."
              aria-label="Search treatments and procedures"
              className="h-11 w-full rounded-lg border border-sky-200 bg-white pl-10 pr-4 text-sm text-ink shadow-2xs outline-none transition-colors placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>

          {/* Compact Department Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveDept("all")}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                activeDept === "all"
                  ? "bg-primary text-white shadow-xs"
                  : "border border-sky-200 bg-white text-ink hover:border-primary/50 hover:bg-sky-100/60"
              }`}
            >
              All Departments ({TREATMENT_DEPARTMENTS.length})
            </button>
            {TREATMENT_DEPARTMENTS.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => setActiveDept(dept.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                  activeDept === dept.id
                    ? "bg-primary text-white shadow-xs"
                    : "border border-sky-200 bg-white text-ink/85 hover:border-primary/50 hover:bg-sky-100/60"
                }`}
              >
                {dept.title.split(" & ")[0]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stacked Department Procedure Cards (Static Procedure List) */}
      <section className="bg-slate-50/40 py-12 md:py-16">
        <div className="container-page max-w-5xl space-y-8">
          {filteredDepartments.length === 0 ? (
            <div className="rounded-xl border border-sky-200 bg-white p-12 text-center shadow-xs">
              <p className="font-display text-lg font-semibold text-ink">
                No matching procedures found for “{query}”
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try another keyword or speak directly with our medical coordinators.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveDept("all");
                  }}
                  className="rounded-md border border-sky-300 bg-white px-4 py-2 text-xs font-semibold text-primary hover:bg-sky-50 cursor-pointer"
                >
                  Reset Filters
                </button>
                <Link
                  href="/contact"
                  className="rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-ink"
                >
                  Get a Consultation
                </Link>
              </div>
            </div>
          ) : (
            filteredDepartments.map((dept) => {
              const Icon = DEPT_ICONS[dept.iconName] ?? Stethoscope;
              return (
                <article
                  key={dept.id}
                  id={dept.slug}
                  className="scroll-mt-28 rounded-xl border border-sky-200/80 bg-white p-6 shadow-sm md:p-8"
                >
                  {/* Card Header */}
                  <div className="flex items-center gap-2.5 border-b border-sky-100 pb-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sky-100 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h2 className="font-display text-lg font-bold text-primary sm:text-xl">
                      {dept.title}
                    </h2>
                  </div>

                  {/* 3-Column Procedure Links (Every procedure opens its 3D detail page) */}
                  <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                    {dept.procedures.map((proc) => (
                      <li key={proc} className="text-[13px] leading-snug">
                        <Link
                          href={`/treatments/${slugifyProcedure(proc)}`}
                          className="text-slate-600 transition-colors hover:text-primary hover:underline"
                        >
                          {proc}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer: Leading Doctors + Get a Consultation */}
                  <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-sky-100/80 pt-5">
                    <Link
                      href={`/doctors?specialty=${encodeURIComponent(dept.slug)}`}
                      className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-emerald-900 active:scale-95"
                    >
                      Leading Doctors
                    </Link>
                    <Link
                      href={`/contact?specialty=${encodeURIComponent(dept.id)}`}
                      className="inline-flex items-center justify-center rounded-md bg-sky-700 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-sky-800 active:scale-95"
                    >
                      Get a Consultation
                    </Link>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </>
  );
}
