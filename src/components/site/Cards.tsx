import { Link } from "@tanstack/react-router";
import {
  MapPin,
  Languages,
  ShieldCheck,
  ShieldAlert,
  Clock,
  ArrowRight,
  ChevronRight,
  HeartPulse,
  Bone,
  Ribbon,
  Baby,
  Eye,
  Smile,
  Stethoscope,
  Briefcase,
  AlertTriangle,
} from "lucide-react";
import { VERIFICATION_LABEL } from "@/lib/brand";
import { cn } from "@/lib/utils";
import { editorialImage } from "@/lib/editorial-images";

export const SPECIALTY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  heart: HeartPulse,
  bone: Bone,
  ribbon: Ribbon,
  baby: Baby,
  eye: Eye,
  smile: Smile,
};
export function SpecialtyIcon({ name, className }: { name?: string | null; className?: string }) {
  const Icon = SPECIALTY_ICONS[name ?? ""] ?? Stethoscope;
  return <Icon className={className} aria-hidden />;
}

export function VerificationBadge({ status, className }: { status: string; className?: string }) {
  const Icon = status === "verified" ? ShieldCheck : status === "pending" ? Clock : ShieldAlert;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        status === "verified"
          ? "bg-success/10 text-success"
          : status === "pending"
            ? "bg-warning/15 text-warning-foreground"
            : "bg-muted text-muted-foreground",
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {VERIFICATION_LABEL[status] ?? status}
    </span>
  );
}

export function Initials({ name, className }: { name: string; className?: string }) {
  const initials = name
    .replace(/\[.*?\]/g, "")
    .replace(/^\s*Dr\.?\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0])
    .join("");
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-secondary font-display font-semibold text-secondary-foreground",
        className,
      )}
    >
      {initials}
    </span>
  );
}

export function HospitalCard({ h }: { h: any }) {
  const image = editorialImage(h.cover_url);
  const accreditations: { name: string; status: string }[] = Array.isArray(h.accreditations)
    ? h.accreditations
    : [];
  const verified = accreditations.filter((a) => a.status === "verified").length;
  return (
    <Link
      to="/hospitals/$slug"
      params={{ slug: h.slug }}
      className="card-link group h-full overflow-hidden"
    >
      <div className="card-media relative aspect-[3/2] overflow-hidden bg-surface">
        {image && (
          <img
            src={image.url}
            alt={image.alt ?? `${h.name} building`}
            loading="lazy"
            width={1200}
            height={800}
            className="h-full w-full object-cover"
          />
        )}
        {image?.illustrative && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink">
            Illustrative photo
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {(h.city || h.country) && (
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden />
            {[h.city, h.country].filter(Boolean).join(", ")}
          </p>
        )}
        <h3 className="h-card mt-2">{h.name}</h3>
        {h.overview && (
          <p className="mt-2 line-clamp-2 text-[0.9375rem] text-muted-foreground">{h.overview}</p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
          <span className="text-muted-foreground">
            {verified > 0
              ? `${verified} accreditation${verified === 1 ? "" : "s"} verified`
              : accreditations.length > 0
                ? "Accreditation not yet verified"
                : "View facilities and services"}
          </span>
          <ArrowRight className="card-arrow h-4 w-4 shrink-0 text-primary" aria-hidden />
        </div>
      </div>
    </Link>
  );
}

export function DoctorCard({ d }: { d: any }) {
  const specialty: string | undefined = d.doctor_specialties?.[0]?.category?.name;
  return (
    <Link to="/doctors/$slug" params={{ slug: d.slug }} className="card-link group h-full p-5">
      <div className="flex items-start gap-4">
        {d.photo_url ? (
          <img
            src={d.photo_url}
            alt={`Portrait of ${d.name}`}
            loading="lazy"
            className="h-16 w-16 shrink-0 rounded-full object-cover"
          />
        ) : (
          <Initials name={d.name} className="h-16 w-16 text-xl" />
        )}
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold leading-snug text-ink">{d.name}</h3>
          {d.title && <p className="mt-0.5 text-sm text-muted-foreground">{d.title}</p>}
          {specialty && <p className="mt-1 text-sm font-medium text-primary">{specialty}</p>}
        </div>
      </div>
      <ul className="mt-5 space-y-2 border-t pt-4 text-sm text-muted-foreground">
        {d.experience_years != null && (
          <li className="flex items-center gap-2">
            <Briefcase className="h-4 w-4 shrink-0" aria-hidden />
            {d.experience_years}+ years in practice
          </li>
        )}
        {d.languages?.length > 0 && (
          <li className="flex items-center gap-2">
            <Languages className="h-4 w-4 shrink-0" aria-hidden />
            {d.languages.join(", ")}
          </li>
        )}
      </ul>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <VerificationBadge status={d.verification_status} />
        <ArrowRight className="card-arrow h-4 w-4 shrink-0 text-primary" aria-hidden />
      </div>
    </Link>
  );
}

export function TreatmentCard({ t }: { t: any }) {
  return (
    <Link to="/treatments/$slug" params={{ slug: t.slug }} className="card-link group h-full p-6">
      {t.category?.name && <p className="eyebrow">{t.category.name}</p>}
      <h3 className="h-card mt-2">{t.name}</h3>
      {t.summary && (
        <p className="mt-2 line-clamp-3 text-[0.9375rem] text-muted-foreground">{t.summary}</p>
      )}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
        Read about this treatment
        <ArrowRight className="card-arrow h-4 w-4" aria-hidden />
      </span>
    </Link>
  );
}

export function PostCard({ p }: { p: any }) {
  const image = editorialImage(p.featured_image);
  return (
    <Link
      to="/blog/$slug"
      params={{ slug: p.slug }}
      className="card-link group h-full overflow-hidden"
    >
      <div className="card-media aspect-[16/10] overflow-hidden bg-surface">
        {image && (
          <img
            src={image.url}
            alt={image.alt ?? p.featured_image_alt ?? ""}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow">{p.category?.name ?? "Guide"}</p>
        <h3 className="h-card mt-2">{p.title}</h3>
        {p.excerpt && (
          <p className="mt-2 line-clamp-2 text-[0.9375rem] text-muted-foreground">{p.excerpt}</p>
        )}
        {p.published_at && (
          <p className="mt-auto pt-4 text-sm text-muted-foreground">
            <time dateTime={p.published_at}>
              {new Date(p.published_at).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </time>
          </p>
        )}
      </div>
    </Link>
  );
}

export function EmptyState({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="col-span-full rounded-xl border border-dashed bg-card p-10 text-center">
      <p className="font-display text-xl font-semibold text-ink">{title}</p>
      {children && <div className="mt-2 text-[0.9375rem] text-muted-foreground">{children}</div>}
    </div>
  );
}

/** Top of every inner page: breadcrumbs, label, the page's one h1, a short lede, optional actions. */
export function PageHero({
  eyebrow,
  title,
  crumbs,
  actions,
  aside,
  children,
}: {
  eyebrow?: string;
  title: string;
  crumbs?: CrumbItem[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b bg-surface">
      <div
        className={cn(
          "container-page py-12 md:py-16",
          aside && "grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end",
        )}
      >
        <div data-enter>
          {crumbs && <Crumbs items={crumbs} />}
          {eyebrow && <p className={cn("eyebrow", crumbs && "mt-8")}>{eyebrow}</p>}
          <h1 className="h-display mt-3 max-w-4xl">{title}</h1>
          {children && <div className="lede mt-5 max-w-2xl">{children}</div>}
          {actions && <div className="btn-stack mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}

/** Heading block at the top of a section, with an optional link on the right. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  link,
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  link?: { to: string; label: string; search?: any };
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-10 gap-y-5", className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="h-section mt-3">{title}</h2>
        {intro && <p className="lede mt-4">{intro}</p>}
      </div>
      {link && (
        <Link
          to={link.to as any}
          search={link.search}
          className="group inline-flex items-center gap-1.5 py-2 text-[0.9375rem]"
        >
          <span className="link-draw">{link.label}</span>
          <ArrowRight
            className="h-4 w-4 text-primary transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      )}
    </div>
  );
}

/** Closing band: one question, two ways to start. */
export function StartBand({
  title = "Not sure which treatment or hospital is right?",
  text = "Send a short description of what you need. A coordinator will reply with options and a written estimate. It's free and you're not committed to anything.",
  treatment,
}: {
  title?: string;
  text?: string;
  treatment?: string;
}) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-page grid gap-8 py-16 md:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-foreground/75">{text}</p>
        </div>
        <div className="btn-stack flex flex-wrap gap-3">
          <Link
            to="/contact"
            search={treatment ? { treatment } : undefined}
            className="btn btn-on-dark btn-lg"
          >
            Get a free quote <ArrowRight className="arrow" aria-hidden />
          </Link>
          <Link
            to="/contact"
            search={{ type: "consultation", ...(treatment ? { treatment } : {}) }}
            className="btn btn-lg border-white/30 text-white hover:border-white"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Shown on list pages when the database can't be reached; the rest of the page still works. */
export function DataNotice() {
  return (
    <div className="border-b bg-warning/10">
      <div
        className="container-page flex gap-3 py-4 text-[0.9375rem] text-warning-foreground"
        role="status"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
        <p>
          We can't load the latest listings right now. Please refresh in a few minutes. Everything
          else on this page is up to date.
        </p>
      </div>
    </div>
  );
}

export type CrumbItem = { label: string; to?: string; params?: any };

export function Crumbs({ items }: { items: CrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
            {it.to ? (
              <Link
                to={it.to as any}
                params={it.params}
                className="rounded px-0.5 transition-colors hover:text-ink"
              >
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="px-0.5 text-ink">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Pager({
  page,
  total,
  pageSize,
  onPage,
}: {
  page: number;
  total: number;
  pageSize: number;
  onPage: (p: number) => void;
}) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-3">
      <button
        type="button"
        className="btn btn-secondary"
        disabled={page <= 1}
        onClick={() => onPage(page - 1)}
      >
        Previous page
      </button>
      <span className="px-2 text-sm text-muted-foreground">
        Page {page} of {pages}
      </span>
      <button
        type="button"
        className="btn btn-secondary"
        disabled={page >= pages}
        onClick={() => onPage(page + 1)}
      >
        Next page
      </button>
    </nav>
  );
}
