"use client";

import Link from "@/components/ui/link";
import { useState } from "react";
import {
  Menu,
  X,
  Mail,
  Phone,
  MessageCircle,
  ChevronDown,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/lib/brand";
import { BRAND } from "@/lib/brand";
import { MEDICAL_SPECIALTIES, PATIENT_SERVICES } from "@/lib/medical-catalog";
import { LanguageSwitcher } from "@/components/site/LanguageSwitcher";

const DEFAULT_PHONE = "+91 98109 66328";
const DEFAULT_EMAIL = "info@medjourney.org";
const DEFAULT_WHATSAPP = "+919810966328";

export function Logo({ settings }: { settings?: SiteSettings | null }) {
  const name = settings?.site_name || BRAND.name;
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${name} home`}>
      {settings?.logo_url ? (
        <img src={settings.logo_url} alt="" className="h-10 w-auto" />
      ) : (
        <div className="flex items-center gap-2.5">
          {/* Medical Cross + Flight Emblem in Dark Green + Light Blue */}
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-sm transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
              <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="absolute -right-1 -top-1 h-4 w-4 fill-sky-300 drop-shadow-sm"
              aria-hidden="true"
            >
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-bold tracking-tight text-ink leading-none">
              MED<span className="text-sky-600">JOURNEY</span>
            </span>
            <span className="text-[10px] font-semibold tracking-wider text-primary/80 uppercase mt-0.5">
              Global Healthcare Connections
            </span>
          </div>
        </div>
      )}
    </Link>
  );
}

export function SiteHeader({ settings }: { settings?: SiteSettings | null }) {
  const [open, setOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null);

  const phone = settings?.contact_phone || DEFAULT_PHONE;
  const email = settings?.contact_email || DEFAULT_EMAIL;

  const topSpecialties = MEDICAL_SPECIALTIES.slice(0, 14);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-sky-200/80 shadow-xs">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded focus:bg-card focus:px-3 focus:py-2 focus:z-50"
      >
        Skip to content
      </a>

      {/* Top Utility & Contact Bar (Desktop) — Soft Light Blue Strip */}
      <div className="hidden border-b border-sky-200/70 bg-sky-50/90 py-2.5 lg:block">
        <div className="container-page flex items-center justify-between gap-4">
          <Logo settings={settings} />

          {/* Middle Language Selector */}
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-sky-600" />
            <label htmlFor="top-lang-select" className="sr-only">
              Language
            </label>
            <LanguageSwitcher id="top-lang-select" />
          </div>

          {/* Right Contact Info & Quote Button */}
          <div className="flex items-center gap-5">
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-primary transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-sky-600" />
              <span>{phone}</span>
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-primary transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-sky-600" />
              <span>{email}</span>
            </a>
            <Button
              asChild
              size="sm"
              className="bg-primary hover:bg-ink text-white font-semibold text-xs px-5 py-2 rounded-md shadow-sm transition-all active:scale-95"
            >
              <Link href="/contact?service=cost-estimate">Get a FREE Quote</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container-page flex h-14 items-center justify-between bg-white">
        {/* On Mobile / Tablet, show logo in the main bar */}
        <div className="lg:hidden">
          <Logo settings={settings} />
        </div>

        {/* Desktop Nav Items */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {/* About Us */}
          <div className="group relative">
            <Link
              href="/about"
              className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-50 hover:text-primary"
            >
              <span>About Us</span>
              <ChevronDown className="h-3.5 w-3.5 text-sky-600 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-56 rounded-lg border border-sky-200 bg-white p-2 shadow-xl opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <Link
                href="/about"
                className="block rounded-md px-3 py-2 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary"
              >
                About MedJourney
              </Link>
              <Link
                href="/about#why-india"
                className="block rounded-md px-3 py-2 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary"
              >
                Why Choose India
              </Link>
              <Link
                href="/hospitals"
                className="block rounded-md px-3 py-2 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary"
              >
                JCI & NABH Accreditation
              </Link>
              <Link
                href="/services"
                className="block rounded-md px-3 py-2 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary"
              >
                International Patient Desk
              </Link>
            </div>
          </div>

          {/* Treatments & All -logy Specialties Mega Dropdown */}
          <div className="group relative">
            <Link
              href="/treatments"
              className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-50 hover:text-primary"
            >
              <span>Treatments</span>
              <ChevronDown className="h-3.5 w-3.5 text-sky-600 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-[460px] rounded-xl border border-sky-200 bg-white p-3.5 shadow-2xl opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-1">
                {topSpecialties.map((spec) => (
                  <Link
                    key={spec.id}
                    href={`/treatments?q=${encodeURIComponent(spec.name.split(" ")[0])}`}
                    className="rounded-md px-2.5 py-1.5 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary transition-colors"
                  >
                    {spec.name}
                  </Link>
                ))}
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-sky-100 pt-2 px-2">
                <Link
                  href="/#specialties"
                  className="text-xs font-semibold text-sky-700 hover:underline"
                >
                  All 22 Specialties →
                </Link>
                <Link
                  href="/treatments"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  All Treatments →
                </Link>
              </div>
            </div>
          </div>

          {/* Hospitals */}
          <Link
            href="/hospitals"
            className="rounded-md px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-50 hover:text-primary"
          >
            Hospitals
          </Link>

          {/* Doctors & Specialist Types Dropdown */}
          <div className="group relative">
            <Link
              href="/doctors"
              className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-50 hover:text-primary"
            >
              <span>Doctors</span>
              <ChevronDown className="h-3.5 w-3.5 text-sky-600 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-72 rounded-xl border border-sky-200 bg-white p-3 shadow-2xl opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-sky-700">
                Browse by Doctor Type
              </p>
              <div className="max-h-72 overflow-y-auto space-y-0.5 pr-1">
                {MEDICAL_SPECIALTIES.slice(0, 14).map((spec) => (
                  <Link
                    key={spec.id}
                    href={`/doctors?q=${encodeURIComponent(spec.doctorType.split(" ")[0])}`}
                    className="block rounded-md px-2.5 py-1.5 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary"
                  >
                    {spec.doctorType}
                  </Link>
                ))}
              </div>
              <div className="mt-2 border-t border-sky-100 pt-2">
                <Link
                  href="/doctors"
                  className="block rounded-md px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-sky-50"
                >
                  View All Specialists &amp; Surgeons →
                </Link>
              </div>
            </div>
          </div>

          {/* Services Dropdown */}
          <div className="group relative">
            <Link
              href="/services"
              className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-50 hover:text-primary"
            >
              <span>Services</span>
              <ChevronDown className="h-3.5 w-3.5 text-sky-600 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-72 rounded-xl border border-sky-200 bg-white p-2.5 shadow-2xl opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              {PATIENT_SERVICES.map((svc) => (
                <Link
                  key={svc.id}
                  href={`/services#${svc.slug}`}
                  className="block rounded-md px-3 py-2 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary"
                >
                  {svc.title}
                </Link>
              ))}
              <div className="my-1 border-t border-sky-100" />
              <Link
                href="/services"
                className="block rounded-md px-3 py-2 text-xs font-semibold text-primary hover:bg-sky-50"
              >
                All International Patient Services →
              </Link>
            </div>
          </div>

          {/* Patient Stories */}
          <Link
            href="/#patient-stories"
            className="rounded-md px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-50 hover:text-primary"
          >
            Patient Stories
          </Link>

          {/* Insights */}
          <div className="group relative">
            <Link
              href="/blog"
              className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-50 hover:text-primary"
            >
              <span>Insights</span>
              <ChevronDown className="h-3.5 w-3.5 text-sky-600 transition-transform group-hover:rotate-180" />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-52 rounded-lg border border-sky-200 bg-white p-2 shadow-xl opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <Link
                href="/blog"
                className="block rounded-md px-3 py-2 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary"
              >
                Patient Guides
              </Link>
              <Link
                href="/blog"
                className="block rounded-md px-3 py-2 text-xs font-medium text-ink hover:bg-sky-50 hover:text-primary"
              >
                Medical Articles
              </Link>
            </div>
          </div>

          {/* Free Consultant */}
          <Link
            href="/contact?service=second-opinion"
            className="rounded-md bg-sky-100/80 px-3 py-1.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Free Consultant
          </Link>

          {/* Contact Us */}
          <Link
            href="/contact"
            className="rounded-md px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-sky-50 hover:text-primary"
          >
            Contact Us
          </Link>
        </nav>

        {/* Mobile Call & Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            aria-label="Call MedJourney"
            className="grid h-9 w-9 place-items-center rounded-md border border-sky-200 bg-sky-50 text-primary"
          >
            <Phone className="h-4 w-4" />
          </a>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="transition-transform duration-150 active:scale-90 text-ink"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {open && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-sky-200 bg-white px-4 py-4 lg:hidden shadow-xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-2"
        >
          <div className="mb-3 flex items-center gap-2 border-b border-sky-100 pb-3 px-1">
            <Globe className="h-4 w-4 text-sky-600 shrink-0" />
            <LanguageSwitcher
              id="mobile-lang-select"
              className="notranslate w-full cursor-pointer rounded-md border border-sky-200 bg-white px-2.5 py-1.5 text-sm font-medium text-ink outline-none hover:border-sky-400 focus:border-primary"
            />
          </div>
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
            >
              Home
            </Link>

            {/* About Dropdown */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setActiveMobileDropdown(activeMobileDropdown === "about" ? null : "about")
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
              >
                <span>About Us</span>
                <ChevronDown
                  className={`h-4 w-4 text-sky-600 transition-transform ${
                    activeMobileDropdown === "about" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeMobileDropdown === "about" && (
                <div className="ml-4 space-y-1 border-l-2 border-primary pl-3 py-1">
                  <Link
                    href="/about"
                    onClick={() => setOpen(false)}
                    className="block py-1.5 text-sm text-muted-foreground hover:text-primary"
                  >
                    About MedJourney
                  </Link>
                  <Link
                    href="/about#why-india"
                    onClick={() => setOpen(false)}
                    className="block py-1.5 text-sm text-muted-foreground hover:text-primary"
                  >
                    Why Choose India
                  </Link>
                </div>
              )}
            </div>

            {/* Treatments & Specialties */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setActiveMobileDropdown(activeMobileDropdown === "treat" ? null : "treat")
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
              >
                <span>Treatments &amp; Specialties</span>
                <ChevronDown
                  className={`h-4 w-4 text-sky-600 transition-transform ${
                    activeMobileDropdown === "treat" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeMobileDropdown === "treat" && (
                <div className="ml-4 space-y-1 border-l-2 border-primary pl-3 py-1">
                  {MEDICAL_SPECIALTIES.slice(0, 10).map((spec) => (
                    <Link
                      key={spec.id}
                      href={`/treatments?q=${encodeURIComponent(spec.name.split(" ")[0])}`}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 text-sm text-muted-foreground hover:text-primary"
                    >
                      {spec.name}
                    </Link>
                  ))}
                  <Link
                    href="/#specialties"
                    onClick={() => setOpen(false)}
                    className="block py-1.5 text-sm font-semibold text-primary"
                  >
                    All 22+ Specialties →
                  </Link>
                </div>
              )}
            </div>

            {/* Services */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setActiveMobileDropdown(activeMobileDropdown === "services" ? null : "services")
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
              >
                <span>Patient Services</span>
                <ChevronDown
                  className={`h-4 w-4 text-sky-600 transition-transform ${
                    activeMobileDropdown === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeMobileDropdown === "services" && (
                <div className="ml-4 space-y-1 border-l-2 border-primary pl-3 py-1">
                  {PATIENT_SERVICES.map((svc) => (
                    <Link
                      key={svc.id}
                      href={`/services#${svc.slug}`}
                      onClick={() => setOpen(false)}
                      className="block py-1.5 text-sm text-muted-foreground hover:text-primary"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/hospitals"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
            >
              Hospitals
            </Link>

            <Link
              href="/doctors"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
            >
              Doctors &amp; Specialists
            </Link>

            <Link
              href="/#patient-stories"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
            >
              Patient Stories
            </Link>

            <Link
              href="/blog"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
            >
              Insights &amp; Guides
            </Link>

            <Link
              href="/contact?service=second-opinion"
              onClick={() => setOpen(false)}
              className="block rounded-lg bg-sky-50 px-3 py-2.5 text-base font-bold text-primary hover:bg-sky-100"
            >
              Free Consultant
            </Link>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:bg-sky-50"
            >
              Contact Us
            </Link>
          </div>

          <div className="mt-5 border-t border-sky-100 pt-4 space-y-3">
            <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-sky-600" /> {phone}
              </span>
              <span className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-sky-600" /> {email}
              </span>
            </div>
            <Button asChild className="w-full bg-primary hover:bg-ink text-white">
              <Link href="/contact?service=cost-estimate" onClick={() => setOpen(false)}>
                Get a FREE Quote
              </Link>
            </Button>
          </div>
        </nav>
      )}

      {/* Floating Right Edge 'Send Enquiry' Tab */}
      <Link
        href="/contact"
        aria-label="Send Enquiry"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden sm:flex items-center justify-center rounded-l-md bg-primary px-2.5 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all hover:bg-sky-600 hover:pl-3"
        style={{
          writingMode: "vertical-rl",
          transform: "translateY(-50%) rotate(180deg)",
        }}
      >
        Send Enquiry
      </Link>

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href={`https://wa.me/${(settings?.whatsapp || DEFAULT_WHATSAPP).replace(/\D/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-primary text-white ring-4 ring-sky-200/80 shadow-xl transition-all duration-300 hover:scale-110 hover:bg-emerald-800 active:scale-95"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </header>
  );
}

export function SiteFooter({ settings }: { settings?: SiteSettings | null }) {
  const name = settings?.site_name || BRAND.name;
  const phone = settings?.contact_phone || DEFAULT_PHONE;
  const email = settings?.contact_email || DEFAULT_EMAIL;
  const whatsapp = settings?.whatsapp || DEFAULT_WHATSAPP;

  return (
    <footer className="mt-16 border-t border-sky-200 bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-bold text-white">
            MED<span className="text-sky-300">JOURNEY</span>
          </p>
          <p className="mt-3 max-w-sm text-sm text-sky-100/80 leading-relaxed">
            Connecting African &amp; international patients with JCI &amp; NABH accredited hospital
            networks and board-certified specialists in India.
          </p>
          {settings?.footer_note && (
            <p className="mt-4 max-w-md text-xs text-sky-100/60">{settings.footer_note}</p>
          )}
        </div>
        <div>
          <p className="text-sm font-bold text-sky-300">Specialties &amp; Doctors</p>
          <ul className="mt-3 space-y-2 text-sm text-sky-100/80">
            <li>
              <Link href="/treatments?q=Cardiology" className="hover:text-sky-300 transition-colors">
                Cardiology &amp; Heart Surgery
              </Link>
            </li>
            <li>
              <Link href="/treatments?q=Oncology" className="hover:text-sky-300 transition-colors">
                Oncology &amp; Cancer Care
              </Link>
            </li>
            <li>
              <Link href="/treatments?q=Neurology" className="hover:text-sky-300 transition-colors">
                Neurology &amp; Neurosurgery
              </Link>
            </li>
            <li>
              <Link href="/treatments?q=Orthopaedics" className="hover:text-sky-300 transition-colors">
                Orthopaedics &amp; Spine
              </Link>
            </li>
            <li>
              <Link href="/treatments?q=Transplant" className="hover:text-sky-300 transition-colors">
                Organ Transplants &amp; Nephrology
              </Link>
            </li>
            <li>
              <Link href="/#specialties" className="font-semibold text-sky-300 hover:underline">
                All 22+ Medical Specialties →
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-sky-300">Patient Services</p>
          <ul className="mt-3 space-y-2 text-sm text-sky-100/80">
            <li>
              <Link href="/services#free-medical-opinion" className="hover:text-sky-300 transition-colors">
                Free Medical Opinion
              </Link>
            </li>
            <li>
              <Link href="/services#online-consultation" className="hover:text-sky-300 transition-colors">
                Online Video Consultation
              </Link>
            </li>
            <li>
              <Link href="/services#medical-visa" className="hover:text-sky-300 transition-colors">
                Medical Visa &amp; FRRO
              </Link>
            </li>
            <li>
              <Link href="/services#airport-transfers" className="hover:text-sky-300 transition-colors">
                Airport Pick-up &amp; Stay
              </Link>
            </li>
            <li>
              <Link href="/services#language-interpreter" className="hover:text-sky-300 transition-colors">
                Language Interpreters
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-sky-300 transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-sky-300">24/7 International Desk</p>
          <ul className="mt-3 space-y-2.5 text-sm text-sky-100/80">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-sky-300" aria-hidden />
              <a href={`mailto:${email}`} className="hover:text-sky-300 transition-colors">
                {email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-sky-300" aria-hidden />
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="hover:text-sky-300 transition-colors"
              >
                {phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-sky-300" aria-hidden />
              <a
                href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-sky-300 transition-colors"
              >
                WhatsApp: {whatsapp}
              </a>
            </li>
            {settings?.address && <li className="text-xs text-sky-100/70">{settings.address}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs text-sky-100/70">
          © {new Date().getFullYear()} {name}. International patient coordination and medical travel
          assistance platform, not a direct healthcare provider.
        </p>
      </div>
    </footer>
  );
}
