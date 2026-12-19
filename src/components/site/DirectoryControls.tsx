"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/Cards";
import { PatientIntakeForm } from "@/components/site/PatientIntakeForm";

export function DirectoryPager({
  page,
  total,
  pageSize,
}: {
  page: number;
  total: number;
  pageSize: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;

  function go(p: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(p));
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => go(page - 1)}>
        Previous
      </Button>
      <span className="px-2 text-sm text-muted-foreground">
        Page {page} of {pages}
      </span>
      <Button variant="outline" size="sm" disabled={page >= pages} onClick={() => go(page + 1)}>
        Next
      </Button>
    </nav>
  );
}

export function HeroSearchForm({
  treatments,
}: {
  treatments: { id: string; name: string; slug: string }[];
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const match = q.trim()
    ? treatments.filter((t) => t.name.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 5)
    : [];

  return (
    <form
      role="search"
      className="relative mt-6 max-w-xl"
      onSubmit={(e) => {
        e.preventDefault();
        if (match[0]) router.push(`/treatments/${match[0].slug}`);
        else if (q.trim()) router.push(`/treatments?q=${encodeURIComponent(q.trim())}`);
        else router.push("/treatments");
      }}
    >
      <label htmlFor="hero-search" className="sr-only">
        Search treatments
      </label>
      <div className="home-hero-search flex gap-2 rounded-xl p-1.5 transition-all focus-within:ring-2 focus-within:ring-primary/40 focus-within:shadow-md">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 px-3">
          <Search className="h-5 w-5 text-slate-500 shrink-0" aria-hidden />
          <input
            id="hero-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search medical treatments or procedures..."
            className="h-10 sm:h-11 w-full bg-transparent text-slate-900 outline-none placeholder:text-slate-500 text-sm sm:text-base font-medium"
            autoComplete="off"
          />
        </div>
        <Button
          type="submit"
          size="icon"
          className="h-10 w-10 sm:h-11 sm:w-11 shrink-0 rounded-lg shadow-sm"
          aria-label="Search treatments"
        >
          <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
      {match.length > 0 && (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border bg-card shadow-soft">
          {match.map((t) => (
            <li key={t.id}>
              <Link
                href={`/treatments/${t.slug}`}
                className="block px-4 py-3 text-sm hover:bg-muted font-medium"
              >
                {t.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

export function TreatmentsSearchForm({ q }: { q?: string }) {
  const router = useRouter();
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const v = new FormData(e.currentTarget).get("q")?.toString().trim();
        router.push(v ? `/treatments?q=${encodeURIComponent(v)}` : "/treatments");
      }}
      className="flex max-w-lg gap-2"
    >
      <label htmlFor="tq" className="sr-only">
        Search treatments
      </label>
      <input
        id="tq"
        name="q"
        defaultValue={q ?? ""}
        placeholder="Search treatments"
        className="h-10 flex-1 rounded-md border bg-card px-3"
      />
      <Button type="submit">Search</Button>
    </form>
  );
}

export function HospitalsFilterForm({
  q,
  country,
  specialty,
  countries,
  specialties,
}: {
  q?: string;
  country?: string;
  specialty?: string;
  countries: string[];
  specialties: { name: string; slug: string }[];
}) {
  const router = useRouter();
  return (
    <form
      role="search"
      className="grid gap-3 border-y py-4 md:grid-cols-[minmax(0,1fr)_180px_180px_auto]"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const params = new URLSearchParams();
        for (const k of ["q", "country", "specialty"]) {
          const val = f.get(k)?.toString().trim();
          if (val) params.set(k, val);
        }
        const qs = params.toString();
        router.push(qs ? `/hospitals?${qs}` : "/hospitals");
      }}
    >
      <label className="sr-only" htmlFor="hq">
        Hospital name
      </label>
      <input
        id="hq"
        name="q"
        defaultValue={q ?? ""}
        placeholder="Search by name"
        className="h-10 rounded-md border bg-background px-3"
      />
      <label className="sr-only" htmlFor="hc">
        Country
      </label>
      <select
        id="hc"
        name="country"
        defaultValue={country ?? ""}
        className="h-10 rounded-md border bg-background px-3"
      >
        <option value="">All countries</option>
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <label className="sr-only" htmlFor="hs">
        Specialty
      </label>
      <select
        id="hs"
        name="specialty"
        defaultValue={specialty ?? ""}
        className="h-10 rounded-md border bg-background px-3"
      >
        <option value="">All specialties</option>
        {specialties.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>
      <Button type="submit" className="h-10">
        Filter
      </Button>
    </form>
  );
}

export function DoctorsFilterForm({
  q,
  specialty,
  specialties,
}: {
  q?: string;
  specialty?: string;
  specialties: { name: string; slug: string }[];
}) {
  const router = useRouter();
  return (
    <form
      role="search"
      className="grid gap-3 border-y py-4 md:grid-cols-[minmax(0,1fr)_220px_auto]"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const params = new URLSearchParams();
        for (const k of ["q", "specialty"]) {
          const val = f.get(k)?.toString().trim();
          if (val) params.set(k, val);
        }
        const qs = params.toString();
        router.push(qs ? `/doctors?${qs}` : "/doctors");
      }}
    >
      <label className="sr-only" htmlFor="dq">
        Doctor name
      </label>
      <input
        id="dq"
        name="q"
        defaultValue={q ?? ""}
        placeholder="Search by name"
        className="h-10 rounded-md border bg-background px-3"
      />
      <label className="sr-only" htmlFor="ds">
        Specialty
      </label>
      <select
        id="ds"
        name="specialty"
        defaultValue={specialty ?? ""}
        className="h-10 rounded-md border bg-background px-3"
      >
        <option value="">All specialties</option>
        {specialties.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>
      <Button type="submit" className="h-10">
        Filter
      </Button>
    </form>
  );
}

export function ContactView({
  treatments,
  presetTreatment,
}: {
  treatments: { id: string; name: string }[];
  presetTreatment?: string;
}) {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="container-page max-w-xl py-24 text-center" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success" aria-hidden />
        <h1 className="mt-6 text-3xl font-semibold">Thank you for getting in touch.</h1>
        <p className="mt-3 text-muted-foreground">
          We've received your assessment. A coordinator will reply via your chosen channel within
          2-4 hours.
        </p>
        <Button asChild variant="outline" className="mt-8">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <PageHero eyebrow="Clinical Assessment" title="Personalized Medical Travel Triage">
        Tell us about your medical condition. Our clinical coordinators will evaluate your case and
        prepare options with accredited hospitals.
      </PageHero>
      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_320px]">
        <PatientIntakeForm
          treatments={treatments}
          presetTreatment={presetTreatment}
          onDone={() => setDone(true)}
        />
        <aside className="space-y-4 text-sm text-muted-foreground">
          <div className="flex gap-3 border-t pt-5">
            <Lock className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            <p>
              Only authorised staff can read your enquiry. Your details are not shown on the
              website.
            </p>
          </div>
          <p>
            Emergencies: this service is not for urgent medical needs. Please contact your local
            emergency services.
          </p>
        </aside>
      </div>
    </>
  );
}
