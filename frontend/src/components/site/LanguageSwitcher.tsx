"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "medjourney_lang";
const SCRIPT_ID = "google-translate-script";
const ELEMENT_ID = "google_translate_element";

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
  { code: "sw", label: "Kiswahili" },
  { code: "pt", label: "Português" },
  { code: "ko", label: "한국어" },
  { code: "ja", label: "日本語" },
  { code: "ru", label: "Русский" },
] as const;

type LangCode = (typeof LANGUAGES)[number]["code"];

const RTL_LANGS = new Set<LangCode>(["ar"]);

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          elementId: string,
        ) => unknown;
      };
    };
  }
}

function isValidLang(value: string | null | undefined): value is LangCode {
  return LANGUAGES.some((l) => l.code === value);
}

function readCookieLang(): LangCode | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
  const code = match?.[1]?.trim();
  return isValidLang(code) ? code : null;
}

function readStoredLang(): LangCode {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLang(saved)) return saved;
  } catch {
    // Ignore storage access errors in private browsing.
  }
  return readCookieLang() ?? "en";
}

function applyDirection(lang: LangCode) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
}

function setGoogTransCookie(lang: LangCode) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const hostname = window.location.hostname;
  const parts = hostname.split(".");
  const domains = ["", hostname];
  if (parts.length >= 2) {
    domains.push(`.${parts.slice(-2).join(".")}`);
  }

  for (const domain of domains) {
    const domainAttr = domain ? `; domain=${domain}` : "";
    if (lang === "en") {
      document.cookie = `googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${domainAttr}`;
    } else {
      document.cookie = `googtrans=/en/${lang}; path=/; max-age=31536000; SameSite=Lax${domainAttr}`;
    }
  }
}

function triggerGoogleCombo(lang: LangCode, attempt = 0) {
  const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (combo) {
    if (combo.value !== lang) {
      combo.value = lang;
      combo.dispatchEvent(new Event("change", { bubbles: true }));
    }
    return;
  }
  if (attempt < 40) {
    window.setTimeout(() => triggerGoogleCombo(lang, attempt + 1), 150);
  }
}

function ensureGoogleTranslate() {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  if (!document.getElementById(ELEMENT_ID)) {
    const container = document.createElement("div");
    container.id = ELEMENT_ID;
    container.className = "notranslate";
    container.setAttribute("aria-hidden", "true");
    container.style.display = "none";
    document.body.appendChild(container);
  }

  if (!window.googleTranslateElementInit) {
    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: LANGUAGES.map((l) => l.code).join(","),
          autoDisplay: false,
        },
        ELEMENT_ID,
      );
      const target = readStoredLang();
      if (target !== "en") {
        triggerGoogleCombo(target);
      }
    };
  }

  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.head.appendChild(script);
  }
}

export function LanguageSwitcher({
  id = "top-lang-select",
  className = "notranslate cursor-pointer rounded-md border border-sky-200 bg-white px-2.5 py-1 text-xs font-medium text-ink outline-none hover:border-sky-400 focus:border-primary",
}: {
  id?: string;
  className?: string;
}) {
  const [lang, setLang] = useState<LangCode>("en");

  useEffect(() => {
    const initial = readStoredLang();
    setLang(initial);
    applyDirection(initial);
    if (initial !== "en") {
      setGoogTransCookie(initial);
      ensureGoogleTranslate();
      triggerGoogleCombo(initial);
    }
  }, []);

  function handleChange(nextRaw: string) {
    const next: LangCode = isValidLang(nextRaw) ? nextRaw : "en";
    setLang(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
    applyDirection(next);
    setGoogTransCookie(next);

    if (next === "en") {
      window.location.reload();
      return;
    }

    ensureGoogleTranslate();
    triggerGoogleCombo(next);
  }

  return (
    <select
      id={id}
      translate="no"
      value={lang}
      onChange={(e) => handleChange(e.target.value)}
      className={className}
      aria-label="Language"
    >
      {LANGUAGES.map((l) => (
        <option key={l.code} value={l.code} translate="no" className="notranslate">
          {l.label}
        </option>
      ))}
    </select>
  );
}
