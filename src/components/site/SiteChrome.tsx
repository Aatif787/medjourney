import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Mail, Phone, MessageCircle, ArrowRight, MapPin } from "lucide-react";
import type { SiteSettings } from "@/lib/brand";
import { BRAND } from "@/lib/brand";

const NAV = [
  { to: "/treatments", label: "Treatments" },
  { to: "/hospitals", label: "Hospitals" },
  { to: "/doctors", label: "Doctors" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/blog", label: "Guides" },
  { to: "/about", label: "About" },
] as const;

/** wa.me link from a stored WhatsApp number, or null when the number has no digits. */
export function whatsappHref(n?: string | null) {
  const digits = (n ?? "").replace(/\D/g, "");
  return digits.length >= 6 ? `https://wa.me/${digits}` : null;
}

export function Logo({
  settings,
  tone = "dark",
}: {
  settings?: SiteSettings | null;
  tone?: "dark" | "light";
}) {
  const name = settings?.site_name || BRAND.name;
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${name} home`}>
      {settings?.logo_url ? (
        <img src={settings.logo_url} alt="" className="h-9 w-auto" />
      ) : (
        <svg
          aria-hidden
          viewBox="0 0 36 36"
          className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:-rotate-6"
        >
          <rect width="36" height="36" rx="9" fill={tone === "dark" ? "#0a6b67" : "#ffffff"} />
          <path
            d="M10 25V12.5l8 8 8-8V25"
            fill="none"
            stroke={tone === "dark" ? "#ffffff" : "#0f2730"}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="25" r="2.2" fill={tone === "dark" ? "#7fd1c7" : "#0a6b67"} />
        </svg>
      )}
      <span
        className={`font-display text-[1.375rem] font-semibold leading-none tracking-tight ${
          tone === "dark" ? "text-ink" : "text-white"
        }`}
      >
        {name}
      </span>
    </Link>
  );
}

export function SiteHeader({ settings }: { settings?: SiteSettings | null }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const wa = whatsappHref(settings?.whatsapp);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2.5 focus:text-white"
      >
        Skip to content
      </a>

      {/* Service line: what is free, how fast we answer, how to reach us */}
      <div className="hidden bg-ink text-[0.8125rem] text-ink-foreground/85 md:block">
        <div className="container-page flex h-10 items-center justify-between gap-6">
          <p>
            Free case review{" "}
            <span aria-hidden className="mx-2 opacity-40">
              |
            </span>{" "}
            A coordinator replies within 2–4 business hours
          </p>
          <div className="flex items-center gap-5">
            {settings?.contact_email && (
              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-1.5 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden />
                {settings.contact_email}
              </a>
            )}
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
          <Logo settings={settings} />
          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="relative rounded-md px-3 py-2 text-[0.9375rem] font-medium text-foreground/75 transition-colors hover:text-ink"
                activeProps={{
                  className:
                    "!text-ink after:absolute after:inset-x-3 after:-bottom-[1.05rem] after:h-0.5 after:bg-primary",
                }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link to="/contact" search={{ type: "consultation" }} className="btn btn-secondary">
              Book a consultation
            </Link>
            <Link to="/contact" className="btn btn-primary">
              Get a free quote
            </Link>
          </div>
          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-md text-ink transition-transform active:scale-90 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="menu-in fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-background lg:hidden"
        >
          <div className="container-page flex min-h-full flex-col py-6">
            <ul className="divide-y border-y">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    className="flex items-center justify-between py-4 font-display text-2xl font-semibold text-ink"
                  >
                    {n.label}
                    <ArrowRight className="h-5 w-5 text-muted-foreground" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="btn-stack mt-8 grid gap-3">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get a free quote
              </Link>
              <Link
                to="/contact"
                search={{ type: "consultation" }}
                className="btn btn-secondary btn-lg"
              >
                Book a consultation
              </Link>
            </div>
            <div className="mt-auto space-y-3 pt-10 text-sm text-muted-foreground">
              {settings?.contact_email && (
                <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-2">
                  <Mail className="h-4 w-4" aria-hidden /> {settings.contact_email}
                </a>
              )}
              {wa && (
                <a
                  href={wa}
                  className="flex items-center gap-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp {settings?.whatsapp}
                </a>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

/** Phone-only bar with the two ways to start. Hidden on the request page itself. */
export function MobileActionBar({ settings }: { settings?: SiteSettings | null }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const wa = whatsappHref(settings?.whatsapp);
  if (pathname.startsWith("/contact")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <div className="container-page flex gap-2.5 py-2.5">
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary flex-1"
            aria-label="Chat with a coordinator on WhatsApp"
          >
            <MessageCircle aria-hidden /> WhatsApp
          </a>
        )}
        <Link to="/contact" className="btn btn-primary flex-[1.4]">
          Get a free quote
        </Link>
      </div>
    </div>
  );
}

export function SiteFooter({ settings }: { settings?: SiteSettings | null }) {
  const name = settings?.site_name || BRAND.name;
  const wa = whatsappHref(settings?.whatsapp);
  return (
    <footer className="bg-ink pb-20 text-ink-foreground md:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo settings={settings} tone="light" />
          <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-ink-foreground/75">
            Help with treatment abroad for patients from Africa, Europe and the Americas, from the
            first question to follow-up at home.
          </p>
        </div>
        <FooterCol title="Explore">
          <FooterLink to="/treatments">Treatments</FooterLink>
          <FooterLink to="/hospitals">Hospitals</FooterLink>
          <FooterLink to="/doctors">Doctors</FooterLink>
          <FooterLink to="/blog">Patient guides</FooterLink>
          <FooterLink to="/about">About us</FooterLink>
        </FooterCol>
        <FooterCol title="Get started">
          <FooterLink to="/contact">Get a treatment quote</FooterLink>
          <FooterLink to="/contact" search={{ type: "consultation" }}>
            Book a consultation
          </FooterLink>
          <FooterLink to="/contact" search={{ type: "second-opinion" }}>
            Ask for a second opinion
          </FooterLink>
          <FooterLink to="/how-it-works">How booking works</FooterLink>
        </FooterCol>
        <FooterCol title="Contact">
          {settings?.contact_email && (
            <li>
              <a
                href={`mailto:${settings.contact_email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden />
                {settings.contact_email}
              </a>
            </li>
          )}
          {settings?.contact_phone && (
            <li>
              <a
                href={`tel:${settings.contact_phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden />
                {settings.contact_phone}
              </a>
            </li>
          )}
          {settings?.whatsapp && (
            <li>
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  WhatsApp {settings.whatsapp}
                </a>
              ) : (
                <span className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
                  WhatsApp {settings.whatsapp}
                </span>
              )}
            </li>
          )}
          {settings?.address && (
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {settings.address}
            </li>
          )}
        </FooterCol>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-[0.8125rem] text-ink-foreground/60 md:flex-row md:items-start md:justify-between">
          <p className="max-w-2xl">
            © {new Date().getFullYear()} {name}. We are a patient coordination service, not a
            healthcare provider.
            {settings?.footer_note && <> {settings.footer_note}</>}
          </p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-white">
              Privacy policy
            </Link>
            <span>Not for emergencies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-white">
        {title}
      </p>
      <ul className="mt-4 space-y-3 text-[0.9375rem] text-ink-foreground/75">{children}</ul>
    </div>
  );
}

function FooterLink({
  to,
  search,
  children,
}: {
  to: string;
  search?: Record<string, string>;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link to={to as any} search={search as any} className="transition-colors hover:text-white">
        {children}
      </Link>
    </li>
  );
}
