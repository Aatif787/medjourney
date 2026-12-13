import { notFound } from "next/navigation";
import Link from "@/components/ui/link";
import {
  MapPin,
  Globe,
  Phone,
  Mail,
  CheckCircle2,
  Building2,
  Calendar,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { getHospital } from "@/lib/api";
import {
  PARTNER_HOSPITALS,
  getPartnerHospitalBySlug,
} from "@/lib/partner-hospitals";
import {
  Crumbs,
  DoctorCard,
  TreatmentCard,
  VerificationBadge,
} from "@/components/site/Cards";
import { Button } from "@/components/ui/button";
import { editorialImage } from "@/lib/editorial-images";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const partner = getPartnerHospitalBySlug(slug);
  if (partner) {
    const title = `${partner.name} — ${partner.city}, India | MedJourney`;
    const desc = partner.description.slice(0, 155);
    return {
      title,
      description: desc,
      openGraph: { title, description: desc },
    };
  }

  const data = await getHospital(slug).catch(() => null);
  const h = data?.hospital;
  const title =
    h?.seo_title ||
    (h
      ? `${h.name} — ${[h.city, h.country].filter(Boolean).join(", ")} | MedJourney`
      : "Hospital | MedJourney");
  const desc =
    h?.seo_description || (h?.overview ? String(h.overview).slice(0, 155) : "Hospital profile.");

  return {
    title,
    description: desc,
    openGraph: { title, description: desc },
  };
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function HospitalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const partner = getPartnerHospitalBySlug(slug);

  if (partner) {
    const networkPeers = PARTNER_HOSPITALS.filter(
      (other) => other.group === partner.group && other.id !== partner.id,
    ).slice(0, 4);

    return (
      <>
        {/* Top Banner matching /hospitals and /treatments */}
        <section className="relative overflow-hidden bg-gradient-to-r from-ink via-primary to-ink py-12 text-white md:py-14">
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(125,211,252,0.18),transparent_55%)]"
            aria-hidden="true"
          />
          <div className="container-page relative z-10">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-sky-100/90"
            >
              <Link href="/" className="font-semibold text-white hover:text-sky-200">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              <Link href="/hospitals" className="font-semibold text-white hover:text-sky-200">
                Hospitals
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              <span className="text-sky-100">{partner.name}</span>
            </nav>

            <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-100 backdrop-blur-xs">
                  <ShieldCheck className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  {partner.accreditation} Accredited · {partner.group}
                </span>
                <h1 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                  {partner.name}
                </h1>
                <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-sky-100/90">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    {partner.locality}, {partner.city}, India
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    {partner.beds}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    Established {partner.established}
                  </span>
                </p>
              </div>

              <Link
                href={`/contact?treatment=${encodeURIComponent(partner.name)}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-primary shadow-md transition-colors hover:bg-sky-50"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="container-page grid gap-10 py-10 lg:grid-cols-[1fr_340px] md:py-12">
          <div className="space-y-10 min-w-0">
            {/* Real Exterior Photograph */}
            <div className="overflow-hidden rounded-2xl border border-sky-200 bg-sky-50 shadow-sm">
              <img
                src={partner.image}
                alt={`${partner.name} building`}
                className="aspect-[16/9] max-h-[460px] w-full object-cover"
              />
            </div>

            {/* Hospital Overview */}
            <section>
              <h2 className="font-display text-2xl font-bold text-primary">Hospital Overview</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {partner.description}
              </p>
            </section>

            {/* Key Centers of Excellence */}
            <section className="rounded-xl border border-sky-200/80 bg-sky-50/40 p-6">
              <h2 className="font-display text-xl font-bold text-ink">
                Centers of Excellence &amp; Key Specialties
              </h2>
              <List items={partner.specialties} />
            </section>

            {/* Infrastructure & International Patient Services */}
            <section>
              <h2 className="font-display text-xl font-bold text-ink">
                International Patient Support &amp; Infrastructure
              </h2>
              <List items={partner.facilities} />
            </section>

            {/* Other Hospitals in the Same Network */}
            {networkPeers.length > 0 && (
              <section className="pt-2">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-xl font-bold text-ink">
                    More {partner.group} Locations
                  </h2>
                  <Link
                    href={`/hospitals?group=${encodeURIComponent(partner.group)}`}
                    className="text-xs font-bold text-sky-700 hover:text-primary hover:underline"
                  >
                    View all →
                  </Link>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {networkPeers.map((peer) => (
                    <Link
                      key={peer.id}
                      href={`/hospitals/${peer.slug}`}
                      className="group flex items-center gap-3.5 rounded-xl border border-sky-200 bg-white p-3 shadow-xs transition-all hover:border-primary hover:shadow-md"
                    >
                      <img
                        src={peer.image}
                        alt={peer.name}
                        className="h-16 w-24 shrink-0 rounded-lg object-cover border border-sky-100"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-sky-800 group-hover:text-primary">
                          {peer.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {peer.city} · {peer.beds}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sticky Consultation Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-sky-200 bg-white p-6 shadow-xs">
              <h2 className="font-display text-lg font-bold text-ink">Hospital Credentials</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-2 border-b border-sky-100 pb-2">
                  <dt className="text-slate-500">Hospital Group</dt>
                  <dd className="font-semibold text-ink text-right">{partner.group}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-sky-100 pb-2">
                  <dt className="text-slate-500">Accreditation</dt>
                  <dd className="font-bold text-primary text-right">{partner.accreditation}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-sky-100 pb-2">
                  <dt className="text-slate-500">Capacity</dt>
                  <dd className="font-semibold text-ink text-right">{partner.beds}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-sky-100 pb-2">
                  <dt className="text-slate-500">City</dt>
                  <dd className="font-semibold text-ink text-right">{partner.city}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">Established</dt>
                  <dd className="font-semibold text-ink text-right">{partner.established}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl bg-ink p-6 text-white shadow-md">
              <h2 className="font-display text-lg font-bold text-white">
                Request Priority Appointment
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-sky-100/90">
                Share your medical reports with our international coordinators to arrange an
                opinion from senior specialists at {partner.name}.
              </p>
              <Link
                href={`/contact?treatment=${encodeURIComponent(partner.name)}`}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-800"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/hospitals"
                className="mt-2.5 flex w-full items-center justify-center rounded-md border border-sky-300/30 px-4 py-2.5 text-xs font-semibold text-sky-100 transition-colors hover:bg-white/10"
              >
                ← Back to All Hospitals
              </Link>
            </div>
          </aside>
        </div>
      </>
    );
  }

  // Fallback to backend CMS hospital lookup if slug is a custom CMS entry
  const data = await getHospital(slug).catch(() => null);
  if (!data || !data.hospital) {
    notFound();
  }

  const { hospital: h, specialties = [], treatments = [], doctors = [] } = data;
  const accreditations: { name: string; status: string }[] = Array.isArray(h.accreditations)
    ? h.accreditations
    : [];
  const image = editorialImage(h.cover_url);
  const gallery = (h.gallery ?? []).filter(
    (source: string) => !editorialImage(source)?.illustrative,
  );

  return (
    <>
      <section className="relative">
        <div className="h-72 w-full overflow-hidden bg-muted md:h-96">
          {image && (
            <img
              src={image.url}
              alt={image.alt ?? `${h.name} building`}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <div className="container-page relative">
          <div className="border-b py-6 md:py-8">
            <Crumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Hospitals", to: "/hospitals" },
                { label: h.name },
              ]}
            />
            <div className="mt-4 flex flex-wrap items-start justify-between gap-6">
              <div className="flex items-center gap-4">
                {h.logo_url && (
                  <img
                    src={h.logo_url}
                    alt={`${h.name} logo`}
                    className="h-14 w-14 rounded-lg border object-contain"
                  />
                )}
                <div>
                  <h1 className="text-3xl font-semibold text-ink md:text-4xl">{h.name}</h1>
                  {(h.city || h.country) && (
                    <p className="mt-1 flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" aria-hidden />
                      {[h.address, h.city, h.country].filter(Boolean).join(", ")}
                    </p>
                  )}
                </div>
              </div>
              <Button asChild size="lg">
                <Link href={`/contact?treatment=${encodeURIComponent(h.name)}`}>
                  Enquire about this hospital
                </Link>
              </Button>
            </div>
            {specialties.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {specialties.map((s: any) => (
                  <Link
                    key={s.slug}
                    href={`/treatments/category/${s.slug}`}
                    className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground hover:bg-secondary/80 transition-colors"
                  >
                    {s.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_320px]">
        <div>
          {h.overview && (
            <section>
              <h2 className="text-2xl font-semibold">Overview</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
                {h.overview}
              </p>
            </section>
          )}
          {gallery.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">Gallery</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
                {gallery.map((g: string, i: number) => (
                  <img
                    key={i}
                    src={g}
                    alt={`${h.name} photo ${i + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                ))}
              </div>
            </section>
          )}
          {h.facilities?.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">Facilities</h2>
              <List items={h.facilities} />
            </section>
          )}
          {h.international_services?.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-semibold">International patient services</h2>
              <List items={h.international_services} />
            </section>
          )}
          {treatments.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Treatments</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {treatments.map((t: any) => (
                  <TreatmentCard key={t.id} t={t} />
                ))}
              </div>
            </section>
          )}
          {doctors.length > 0 && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Affiliated doctors</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {doctors.map((d: any) => (
                  <DoctorCard key={d.id} d={d} />
                ))}
              </div>
            </section>
          )}
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-card p-6">
            <h2 className="text-lg font-semibold">Accreditation</h2>
            {accreditations.length ? (
              <ul className="mt-3 space-y-3">
                {accreditations.map((a, i) => (
                  <li key={i}>
                    <p className="text-sm">{a.name}</p>
                    <VerificationBadge status={a.status} className="mt-1" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">
                No accreditation information provided.
              </p>
            )}
            <p className="mt-4 text-xs text-muted-foreground">
              “Verified” means our team has checked the claim against the accrediting body. Please
              confirm independently.
            </p>
          </div>
          <div className="rounded-2xl border bg-card p-6 text-sm">
            <h2 className="text-lg font-semibold">Contact</h2>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {h.phone && (
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" aria-hidden />
                  {h.phone}
                </li>
              )}
              {h.email && (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" aria-hidden />
                  {h.email}
                </li>
              )}
              {h.website && (
                <li className="flex items-center gap-2">
                  <Globe className="h-4 w-4" aria-hidden />
                  <a
                    href={h.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    Website
                  </a>
                </li>
              )}
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
