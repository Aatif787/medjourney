import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ClipboardList,
  FileSearch,
  Receipt,
  Video,
  Plane,
  HeartHandshake,
} from "lucide-react";
import { REQUEST_TYPES } from "./PatientIntakeForm";
import { cn } from "@/lib/utils";

/** The six stages of a case. Shared by the home page, How it works and the hero card. */
export const JOURNEY = [
  {
    icon: ClipboardList,
    title: "Tell us what you need",
    when: "2 minutes, free",
    text: "Fill in the short form or send a WhatsApp message. A summary from your doctor is enough to begin; no records yet.",
  },
  {
    icon: FileSearch,
    title: "A coordinator reviews your case",
    when: "Reply within 2–4 business hours",
    text: "Your coordinator asks the right follow-up questions and, if needed, which reports a specialist should see.",
  },
  {
    icon: Receipt,
    title: "You get options and a written estimate",
    when: "Hospital, doctor, cost, length of stay",
    text: "Estimates come from the hospital's own quotation and list what is included and what is not. No broker markup.",
  },
  {
    icon: Video,
    title: "You speak with the specialist",
    when: "Video call before you travel",
    text: "Ask the doctor your questions directly. You decide whether to go ahead; nothing is booked without your yes.",
  },
  {
    icon: Plane,
    title: "We plan the trip with you",
    when: "Dates, visa letter, pickup, interpreter",
    text: "We coordinate the hospital admission, an invitation letter for your visa, airport pickup, a place to stay and language support.",
  },
  {
    icon: HeartHandshake,
    title: "Treatment and follow-up at home",
    when: "Check-ins after you return",
    text: "Your coordinator stays in touch during your stay and after you fly home, and keeps your doctor's reports in order.",
  },
] as const;

/** Product-style card used in the home hero: how a case moves. */
export function CaseCard() {
  return (
    <div className="card relative overflow-hidden shadow-soft">
      <div className="flex items-center justify-between border-b px-6 py-4">
        <p className="text-sm font-semibold text-ink">How your case moves</p>
        <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
          Free to start
        </span>
      </div>
      <ol className="px-6 py-5">
        {JOURNEY.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 pb-5 last:pb-0">
            {i < JOURNEY.length - 1 && (
              <span
                aria-hidden
                className="absolute left-[13px] top-7 h-[calc(100%-1.25rem)] w-px bg-border"
              />
            )}
            <span
              className={cn(
                "relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-semibold",
                i === 0
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-card text-muted-foreground",
              )}
            >
              {i === 0 ? <Check className="h-3.5 w-3.5" aria-hidden /> : i + 1}
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="text-[0.9375rem] font-semibold leading-snug text-ink">{s.title}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{s.when}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="border-t bg-surface/70 px-6 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
          Your written estimate lists
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {[
            "Surgeon & hospital fees",
            "Nights in hospital",
            "Implants & medicines",
            "Tests",
            "Transfers & interpreter",
            "What's not included",
          ].map((t) => (
            <li key={t} className="rounded-md border bg-card px-2 py-1 text-xs text-ink">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Numbered steps laid out in a grid (home and How it works). */
export function JourneySteps({ dark = false }: { dark?: boolean }) {
  return (
    <ol className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
      {JOURNEY.map((s, i) => (
        <li key={s.title} className={cn("border-t pt-6", dark && "border-white/15")}>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "font-display text-sm font-semibold tabular-nums",
                dark ? "text-[#7fd1c7]" : "text-primary",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <s.icon className={cn("h-5 w-5", dark ? "text-white/70" : "text-ink/60")} aria-hidden />
          </div>
          <h3
            className={cn(
              "mt-4 font-display text-xl font-semibold leading-snug",
              dark ? "text-white" : "text-ink",
            )}
          >
            {s.title}
          </h3>
          <p className={cn("mt-1 text-sm font-semibold", dark ? "text-white/60" : "text-primary")}>
            {s.when}
          </p>
          <p
            className={cn(
              "mt-3 text-[0.9375rem] leading-relaxed",
              dark ? "text-white/75" : "text-muted-foreground",
            )}
          >
            {s.text}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** The four ways to start, each opening the request form preset to that type. */
export function StartOptions() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {REQUEST_TYPES.map((r) => (
        <Link
          key={r.id}
          to="/contact"
          search={r.id === "estimate" ? {} : { type: r.id }}
          className="card-link group h-full p-6"
        >
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
            <r.icon className="h-5 w-5" />
          </span>
          <h3 className="h-card mt-5">{r.label}</h3>
          <p className="mt-2 text-[0.9375rem] text-muted-foreground">{START_TEXT[r.id]}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
            {START_CTA[r.id]}
            <ArrowRight className="card-arrow h-4 w-4" aria-hidden />
          </span>
        </Link>
      ))}
    </div>
  );
}

const START_TEXT: Record<string, string> = {
  estimate:
    "Tell us the treatment you need. You receive hospital options with a written estimate from each.",
  consultation:
    "Talk to a specialist by video before you decide anything. We find a time that suits your time zone.",
  "second-opinion":
    "An experienced specialist reviews your diagnosis, scans and treatment plan, and explains the options.",
  question:
    "Visas, travel with family, recovery time, payment: ask anything and a coordinator answers.",
};
const START_CTA: Record<string, string> = {
  estimate: "Request a quote",
  consultation: "Book a consultation",
  "second-opinion": "Ask for a review",
  question: "Ask a question",
};
