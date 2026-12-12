import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  HeartPulse,
  Bone,
  Ribbon,
  Smile,
  Sparkles,
  Baby,
  Eye,
  Stethoscope,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Lock,
  Clock,
  ShieldCheck,
  FileCheck2,
  Receipt,
  Video,
  FileSearch,
  MessageSquare,
  Mail,
  Phone,
} from "lucide-react";
import { submitEnquiry } from "@/lib/public.functions";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* What the patient can ask for                                        */
/* ------------------------------------------------------------------ */

export type RequestType = "estimate" | "consultation" | "second-opinion" | "question";

export const REQUEST_TYPES: {
  id: RequestType;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "estimate",
    label: "Treatment quote",
    description: "Hospital options and a written cost estimate",
    icon: Receipt,
  },
  {
    id: "consultation",
    label: "Specialist consultation",
    description: "A video call or visit with a doctor",
    icon: Video,
  },
  {
    id: "second-opinion",
    label: "Second opinion",
    description: "A specialist reviews your diagnosis and reports",
    icon: FileSearch,
  },
  {
    id: "question",
    label: "Just a question",
    description: "Anything else; a coordinator will answer",
    icon: MessageSquare,
  },
];

type SpecialtyId =
  | "orthopaedics"
  | "cardiology"
  | "oncology"
  | "dental"
  | "cosmetic"
  | "fertility"
  | "eye"
  | "general";

const SPECIALTIES: {
  id: SpecialtyId;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  match: RegExp;
}[] = [
  {
    id: "orthopaedics",
    label: "Orthopaedics & spine",
    description: "Joint replacement, spine surgery, sports injury",
    icon: Bone,
    match: /ortho|knee|hip|spine|joint/i,
  },
  {
    id: "cardiology",
    label: "Heart & vascular",
    description: "Bypass, valve repair, angioplasty, stents",
    icon: HeartPulse,
    match: /cardi|heart|bypass|cabg|valve/i,
  },
  {
    id: "oncology",
    label: "Cancer care",
    description: "Surgery, chemotherapy, second opinions",
    icon: Ribbon,
    match: /onco|cancer|tumou?r/i,
  },
  {
    id: "dental",
    label: "Dental",
    description: "Implants, crowns, veneers, full restoration",
    icon: Smile,
    match: /dent|teeth|tooth|implant/i,
  },
  {
    id: "cosmetic",
    label: "Plastic & cosmetic",
    description: "Rhinoplasty, body contouring, breast surgery",
    icon: Sparkles,
    match: /cosmetic|plastic|rhino|lipo/i,
  },
  {
    id: "fertility",
    label: "Fertility & IVF",
    description: "IVF, ICSI, egg freezing, donor programmes",
    icon: Baby,
    match: /fertil|ivf|icsi/i,
  },
  {
    id: "eye",
    label: "Eye care",
    description: "LASIK, cataract and other eye surgery",
    icon: Eye,
    match: /eye|ophthal|lasik|cataract|vision/i,
  },
  {
    id: "general",
    label: "Other or not sure",
    description: "Weight-loss surgery, urology, check-ups, anything else",
    icon: Stethoscope,
    match: /(?!)/,
  },
];

/** Condition-specific questions. The first option of each is the starting value. */
type Question = { key: string; label: string; options: string[] };
const CLINICAL: Partial<Record<SpecialtyId, Question[]>> = {
  orthopaedics: [
    {
      key: "Affected area",
      label: "Which joint or area?",
      options: [
        "Knee (left or right)",
        "Both knees",
        "Hip",
        "Spine (neck or lower back)",
        "Shoulder / rotator cuff",
        "Ankle / foot",
      ],
    },
    {
      key: "Symptoms duration",
      label: "How long have you had symptoms?",
      options: [
        "Less than 3 months",
        "3 to 6 months",
        "6 to 12 months",
        "Over 1 year",
        "Several years / chronic",
      ],
    },
    {
      key: "Mobility",
      label: "How do you get around today?",
      options: [
        "Walk on my own with mild pain",
        "Walk with pain or with help",
        "Need a cane, crutches or walker",
        "Need a wheelchair",
      ],
    },
    {
      key: "Treatment tried so far",
      label: "What have you tried so far?",
      options: ["Medication and physiotherapy", "Injections", "Previous surgery", "Nothing yet"],
    },
    {
      key: "Recent X-ray / MRI",
      label: "Do you have recent scans (X-ray or MRI)?",
      options: ["Yes, from the last 6 months", "Yes, older than 6 months", "No scans yet"],
    },
  ],
  cardiology: [
    {
      key: "Cardiac condition",
      label: "What has your doctor said?",
      options: [
        "Coronary artery disease / bypass candidate",
        "Heart valve disease / repair or replacement",
        "Arrhythmia / pacemaker or ICD",
        "Angioplasty or stent evaluation",
        "Diagnostic angiography check-up",
      ],
    },
    {
      key: "Doctor's recommendation",
      label: "Where are you in the decision?",
      options: [
        "Surgery has been recommended",
        "I want a second opinion before deciding",
        "Exploring options early",
      ],
    },
    {
      key: "Cardiac reports",
      label: "Which reports do you have?",
      options: [
        "Recent echo, angiogram or ECG",
        "Doctor's notes, no angiogram yet",
        "None yet; tests needed on arrival",
      ],
    },
  ],
  oncology: [
    {
      key: "Cancer type / site",
      label: "Type of cancer",
      options: [
        "Breast / gynaecological",
        "Lung / thoracic",
        "Colorectal / gastrointestinal",
        "Prostate / urological",
        "Head, neck or thyroid",
        "Brain / neuro-oncology",
        "Blood / lymphoma / leukaemia",
        "Other or not yet known",
      ],
    },
    {
      key: "Stage / status",
      label: "Stage, if known",
      options: [
        "Stage I or II (localised)",
        "Stage III (locally advanced)",
        "Stage IV (metastatic)",
        "Biopsy pending / stage unknown",
      ],
    },
    {
      key: "Goal abroad",
      label: "What are you looking for?",
      options: [
        "Second opinion and surgery",
        "Advanced radiotherapy (e.g. proton, CyberKnife)",
        "Chemotherapy or immunotherapy",
        "Affordable complete cancer care",
      ],
    },
    {
      key: "Reports available",
      label: "Which reports do you have?",
      options: [
        "Biopsy / pathology report and scans",
        "Scans only",
        "Doctor's letter only",
        "None yet",
      ],
    },
  ],
  dental: [
    {
      key: "Dental need",
      label: "What do you need?",
      options: [
        "All-on-4 / All-on-6 full-arch implants",
        "Several single implants",
        "Crowns or zirconia bridge",
        "Smile makeover / veneers",
        "Full mouth rehabilitation",
      ],
    },
    {
      key: "Panoramic X-ray (OPG)",
      label: "Do you have a panoramic X-ray (OPG)?",
      options: ["Yes, I have an OPG", "Only photos of my teeth", "No, I'll have one at the clinic"],
    },
  ],
  cosmetic: [
    {
      key: "Procedure area",
      label: "Which area?",
      options: [
        "Face / rhinoplasty",
        "Body contouring / liposuction",
        "Breast surgery",
        "Hair transplant",
        "Other",
      ],
    },
  ],
  fertility: [
    {
      key: "Treatment stage",
      label: "Where are you in treatment?",
      options: ["Planning a first IVF cycle", "Had IVF before", "Egg freezing", "Donor programme"],
    },
    {
      key: "Recent tests",
      label: "Do you have recent hormone or semen tests?",
      options: ["Yes, from the last 6 months", "Older results", "No tests yet"],
    },
  ],
};

const SECOND_OPINION_Q: Question = {
  key: "Reports to review",
  label: "What would the specialist review?",
  options: [
    "Diagnosis and proposed treatment plan",
    "Scans / imaging only",
    "Pathology or lab results",
    "I'm not sure yet",
  ],
};

const CONSULT_FORMATS = ["Video call", "Phone call", "In person at the hospital"];
const CALL_TIMES = ["Morning (my time)", "Afternoon (my time)", "Evening (my time)", "Any time"];
const TIMELINES = [
  "Urgent (under 3 weeks)",
  "1 to 2 months",
  "3 to 6 months",
  "Flexible / exploring",
];
const DESTINATIONS = [
  "No preference — recommend the best fit",
  "Turkey (Istanbul / Antalya)",
  "India (Delhi / Chennai / Mumbai)",
  "Thailand (Bangkok / Phuket)",
  "Germany / Spain (Western Europe)",
  "United Arab Emirates (Dubai / Abu Dhabi)",
];
const COMPANIONS = [
  "Travelling with family or a carer",
  "Travelling alone (airport pickup and hospital escort wanted)",
  "Not decided yet",
];

const CONTACT_OPTIONS = [
  { id: "whatsapp", label: "WhatsApp", icon: MessageSquare },
  { id: "email", label: "Email", icon: Mail },
  { id: "phone", label: "Phone call", icon: Phone },
] as const;

/* ------------------------------------------------------------------ */

export interface PatientIntakeFormProps {
  treatments?: { id: string; name: string }[];
  presetTreatment?: string;
  presetType?: RequestType;
  presetDoctor?: string;
  presetHospital?: string;
  onDone?: () => void;
}

type StepId = "need" | "medical" | "plans" | "contact";
const STEP_LABEL: Record<StepId, string> = {
  need: "Your request",
  medical: "Medical details",
  plans: "Timing & travel",
  contact: "Your details",
};

export function PatientIntakeForm({
  treatments = [],
  presetTreatment = "",
  presetType,
  presetDoctor = "",
  presetHospital = "",
  onDone,
}: PatientIntakeFormProps) {
  const presetMatch = treatments.find(
    (t) => t.name.toLowerCase() === presetTreatment.trim().toLowerCase(),
  );
  const guessedSpecialty =
    (presetTreatment.trim() && SPECIALTIES.find((s) => s.match.test(presetTreatment))?.id) ||
    "orthopaedics";

  const [requestType, setRequestType] = useState<RequestType>(presetType ?? "estimate");
  const [specialty, setSpecialty] = useState<SpecialtyId>(guessedSpecialty);
  const [treatmentId, setTreatmentId] = useState(presetMatch?.id ?? "");
  const [treatmentText, setTreatmentText] = useState(presetMatch ? "" : presetTreatment);
  const [doctor, setDoctor] = useState(presetDoctor);
  const [consultFormat, setConsultFormat] = useState(CONSULT_FORMATS[0]!);
  const [callTime, setCallTime] = useState(CALL_TIMES[3]!);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [description, setDescription] = useState("");

  const [timeline, setTimeline] = useState(TIMELINES[1]!);
  const [destination, setDestination] = useState(DESTINATIONS[0]!);
  const [companion, setCompanion] = useState(COMPANIONS[0]!);

  const [fullName, setFullName] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredContact, setPreferredContact] = useState<"whatsapp" | "email" | "phone">(
    "whatsapp",
  );
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [caseReference, setCaseReference] = useState("");
  const topRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const steps: StepId[] = useMemo(
    () =>
      requestType === "question" ? ["need", "contact"] : ["need", "medical", "plans", "contact"],
    [requestType],
  );
  const step = steps[Math.min(stepIndex, steps.length - 1)]!;
  const isLast = stepIndex >= steps.length - 1;
  const questions = CLINICAL[specialty] ?? [];
  const answer = (q: Question) => answers[q.key] ?? q.options[0]!;
  const typeInfo = REQUEST_TYPES.find((r) => r.id === requestType)!;
  const specialtyInfo = SPECIALTIES.find((s) => s.id === specialty)!;
  const treatmentName = treatments.find((t) => t.id === treatmentId)?.name ?? treatmentText.trim();

  useEffect(() => {
    if (status !== "success") return;
    const el = doneRef.current;
    if (el && el.getBoundingClientRect().top < 80) el.scrollIntoView({ block: "start" });
    el?.focus({ preventScroll: true });
  }, [status]);

  useEffect(() => {
    if (stepIndex === 0) return;
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  }, [stepIndex]);

  function validate(s: StepId) {
    const e: Record<string, string> = {};
    if (s === "need" && requestType === "question" && description.trim().length < 5) {
      e.description = "Please write your question";
    }
    if (s === "contact") {
      if (fullName.trim().length < 2) e.fullName = "Please enter your full name";
      if (country.trim().length < 2) e.country = "Please enter your country of residence";
      if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = "Please enter a valid email address";
      if (phone.replace(/\D/g, "").length < 6)
        e.phone = "Please enter a phone or WhatsApp number with country code";
      if (!consent) e.consent = "Please confirm so a coordinator can review your request";
    }
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) document.getElementById(`intake-${first}`)?.focus();
    return !first;
  }

  function next() {
    if (validate(step)) setStepIndex((i) => Math.min(i + 1, steps.length - 1));
  }
  function back() {
    setErrors({});
    setStepIndex((i) => Math.max(i - 1, 0));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isLast) return next();
    if (!validate("contact")) return;
    setStatus("submitting");
    setErrorMessage("");
    const ref = `MJ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const q = requestType === "question";

    const lines = [
      `[${typeInfo.label.toUpperCase()} REQUEST - Ref: ${ref}]`,
      `• Request type: ${typeInfo.label}`,
      !q ? `• Specialty: ${specialtyInfo.label}` : null,
      treatmentName ? `• Treatment / diagnosis: ${treatmentName}` : null,
      presetHospital ? `• Hospital of interest: ${presetHospital}` : null,
      requestType === "consultation" && doctor.trim()
        ? `• Preferred doctor: ${doctor.trim()}`
        : null,
      requestType === "consultation" ? `• Consultation format: ${consultFormat}` : null,
      requestType === "consultation" ? `• Best time to talk: ${callTime}` : null,
      !q ? "" : null,
      !q ? "--- Medical details ---" : null,
      ...(!q ? questions.map((qq) => `• ${qq.key}: ${answer(qq)}`) : []),
      requestType === "second-opinion"
        ? `• ${SECOND_OPINION_Q.key}: ${answer(SECOND_OPINION_Q)}`
        : null,
      description.trim()
        ? `• ${q ? "Question" : "Patient description"}: ${description.trim()}`
        : null,
      !q ? "" : null,
      !q ? "--- Timing & travel ---" : null,
      !q ? `• Timeline: ${timeline}` : null,
      !q ? `• Destination preference: ${destination}` : null,
      !q ? `• Travel: ${companion}` : null,
      notes.trim() ? `• Additional notes: ${notes.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n")
      .slice(0, 3000);

    const interest = `[${typeInfo.label}] ${
      treatmentName || presetHospital || (q ? "General question" : specialtyInfo.label)
    }`.slice(0, 200);

    try {
      const res = await submitEnquiry({
        data: {
          full_name: fullName.trim(),
          country: country.trim(),
          email: email.trim(),
          phone: phone.trim(),
          treatment_id: treatmentId || undefined,
          treatment_interest: interest,
          message: lines,
          preferred_contact: preferredContact,
          consent: true,
          website: honeypot || undefined,
        },
      });
      if (!res?.ok) throw new Error("We couldn't save your request. Please try again.");
      setCaseReference(ref);
      setStatus("success");
      onDone?.();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "We couldn't send your request. Please try again.",
      );
    }
  }

  /* ---------------- Sent ---------------- */
  if (status === "success") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        className="card scroll-mt-28 p-7 outline-none md:p-10"
        role="status"
      >
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-success/10 text-success">
            <CheckCircle2 className="h-7 w-7" aria-hidden />
          </span>
          <span className="rounded-md border bg-surface px-2.5 py-1 font-mono text-xs text-ink">
            Reference {caseReference}
          </span>
        </div>
        <h3 className="h-section mt-6 !text-3xl">
          Thank you, {fullName.split(" ")[0]}. We have your request.
        </h3>
        <p className="lede mt-3">
          A coordinator will reply by{" "}
          {preferredContact === "whatsapp" ? "WhatsApp" : preferredContact} within 2 to 4 business
          hours. Keep your reference number for any messages.
        </p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Clock,
              t: "We reply",
              d: "Your coordinator confirms the details and answers first questions.",
            },
            {
              icon: FileCheck2,
              t: "You share reports",
              d: "Only when asked, through a secure channel. Have recent letters and scans ready.",
            },
            {
              icon: ShieldCheck,
              t: "You decide",
              d: "You receive options and a written estimate. Nothing is booked without your yes.",
            },
          ].map((s) => (
            <li key={s.t} className="rounded-lg bg-surface p-4">
              <s.icon className="h-5 w-5 text-primary" aria-hidden />
              <p className="mt-3 font-semibold text-ink">{s.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
        {!onDone && (
          <button
            type="button"
            className="btn btn-secondary mt-8"
            onClick={() => {
              setStatus("idle");
              setStepIndex(0);
            }}
          >
            Send another request
          </button>
        )}
        {onDone && (
          <Link to="/" className="btn btn-secondary mt-8">
            Back to the home page
          </Link>
        )}
      </div>
    );
  }

  /* ---------------- Form ---------------- */
  return (
    <div ref={topRef} className="card scroll-mt-28 overflow-hidden">
      <div className="border-b bg-surface/60 px-5 py-5 md:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-display text-xl font-semibold text-ink">{STEP_LABEL[step]}</p>
          <p className="text-sm text-muted-foreground">
            Step {stepIndex + 1} of {steps.length}
          </p>
        </div>
        <ol
          className="mt-4 grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}
        >
          {steps.map((s, i) => (
            <li key={s}>
              <span
                className={cn(
                  "block h-1 rounded-full transition-colors duration-300",
                  i <= stepIndex ? "bg-primary" : "bg-border",
                )}
              />
              <span
                className={cn(
                  "mt-2 hidden text-xs sm:block",
                  i === stepIndex ? "font-semibold text-ink" : "text-muted-foreground",
                )}
              >
                {STEP_LABEL[s]}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <form onSubmit={handleSubmit} noValidate className="px-5 py-6 md:px-8 md:py-8">
        <div key={step} className="step-in space-y-7">
          {/* ---------- 1. What you need ---------- */}
          {step === "need" && (
            <>
              <Group legend="What would you like?">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {REQUEST_TYPES.map((r) => (
                    <Tile
                      key={r.id}
                      selected={requestType === r.id}
                      onClick={() => {
                        setRequestType(r.id);
                        setStepIndex(0);
                      }}
                      icon={r.icon}
                      title={r.label}
                      text={r.description}
                    />
                  ))}
                </div>
              </Group>

              {requestType === "question" ? (
                <Field id="intake-description" label="Your question" error={errors.description}>
                  <textarea
                    id="intake-description"
                    rows={5}
                    maxLength={1500}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="For example: can I bring a family member, and do you help with visas?"
                    className="field"
                    aria-invalid={!!errors.description}
                  />
                </Field>
              ) : (
                <>
                  <Group legend="Which area of medicine?">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {SPECIALTIES.map((s) => (
                        <Tile
                          key={s.id}
                          selected={specialty === s.id}
                          onClick={() => setSpecialty(s.id)}
                          icon={s.icon}
                          title={s.label}
                          text={s.description}
                        />
                      ))}
                    </div>
                  </Group>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {treatments.length > 0 && (
                      <Field id="intake-treatment" label="Treatment (if you know it)">
                        <select
                          id="intake-treatment"
                          className="field"
                          value={treatmentId}
                          onChange={(e) => setTreatmentId(e.target.value)}
                        >
                          <option value="">Not sure / not listed</option>
                          {treatments.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name}
                            </option>
                          ))}
                        </select>
                      </Field>
                    )}
                    <Field
                      id="intake-procedure"
                      label={treatments.length ? "Or describe it" : "Treatment or diagnosis"}
                      optional
                    >
                      <input
                        id="intake-procedure"
                        className="field"
                        value={treatmentText}
                        onChange={(e) => setTreatmentText(e.target.value)}
                        placeholder="e.g. hip replacement, implants"
                      />
                    </Field>
                  </div>
                  {requestType === "consultation" && (
                    <div className="grid gap-5 rounded-lg bg-surface p-4 sm:grid-cols-2 md:p-5">
                      <Field id="intake-doctor" label="Doctor you'd like to see" optional>
                        <input
                          id="intake-doctor"
                          className="field"
                          value={doctor}
                          onChange={(e) => setDoctor(e.target.value)}
                          placeholder="Leave empty and we'll suggest one"
                        />
                      </Field>
                      <Field id="intake-format" label="How would you like to meet?">
                        <select
                          id="intake-format"
                          className="field"
                          value={consultFormat}
                          onChange={(e) => setConsultFormat(e.target.value)}
                        >
                          {CONSULT_FORMATS.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      </Field>
                      <Field id="intake-time" label="Best time to talk">
                        <select
                          id="intake-time"
                          className="field"
                          value={callTime}
                          onChange={(e) => setCallTime(e.target.value)}
                        >
                          {CALL_TIMES.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* ---------- 2. Medical details ---------- */}
          {step === "medical" && (
            <>
              <p className="text-[0.9375rem] text-muted-foreground">
                {specialtyInfo.label}. A few answers help the right specialist look at your case.
                You don't need to send records now.
              </p>
              {(questions.length > 0 || requestType === "second-opinion") && (
                <div className="grid gap-5 sm:grid-cols-2">
                  {[
                    ...questions,
                    ...(requestType === "second-opinion" ? [SECOND_OPINION_Q] : []),
                  ].map((q) => {
                    const id = `intake-q-${q.key.replace(/\W+/g, "-").toLowerCase()}`;
                    return (
                      <Field key={q.key} id={id} label={q.label}>
                        <select
                          id={id}
                          className="field"
                          value={answer(q)}
                          onChange={(e) => setAnswers({ ...answers, [q.key]: e.target.value })}
                        >
                          {q.options.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                      </Field>
                    );
                  })}
                </div>
              )}
              <Field
                id="intake-description"
                label="Describe your situation"
                optional={questions.length > 0}
                hint="Symptoms, diagnosis and what your doctor has suggested. A few lines is enough."
              >
                <textarea
                  id="intake-description"
                  rows={4}
                  maxLength={1500}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="field"
                />
              </Field>
            </>
          )}

          {/* ---------- 3. Timing & travel ---------- */}
          {step === "plans" && (
            <>
              <Group legend="When would you like treatment?">
                <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
                  {TIMELINES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      aria-pressed={timeline === t}
                      onClick={() => setTimeline(t)}
                      className="choice justify-center !py-3 text-center text-sm font-medium"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </Group>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="intake-destination" label="Preferred country or region">
                  <select
                    id="intake-destination"
                    className="field"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </Field>
                <Field id="intake-companion" label="Who is travelling?">
                  <select
                    id="intake-companion"
                    className="field"
                    value={companion}
                    onChange={(e) => setCompanion(e.target.value)}
                  >
                    {COMPANIONS.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </>
          )}

          {/* ---------- 4. Your details ---------- */}
          {step === "contact" && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="intake-fullName" label="Full name" error={errors.fullName}>
                  <input
                    id="intake-fullName"
                    className="field"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-invalid={!!errors.fullName}
                  />
                </Field>
                <Field id="intake-country" label="Country you live in" error={errors.country}>
                  <input
                    id="intake-country"
                    className="field"
                    autoComplete="country-name"
                    placeholder="e.g. Nigeria, Kenya, United Kingdom, United States"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    aria-invalid={!!errors.country}
                  />
                </Field>
                <Field id="intake-email" label="Email" error={errors.email}>
                  <input
                    id="intake-email"
                    type="email"
                    className="field"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email}
                  />
                </Field>
                <Field
                  id="intake-phone"
                  label="Phone / WhatsApp"
                  hint="With country code, e.g. +234, +44, +1"
                  error={errors.phone}
                >
                  <input
                    id="intake-phone"
                    type="tel"
                    className="field"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={!!errors.phone}
                  />
                </Field>
              </div>

              <Group legend="How should we contact you?">
                <div className="grid grid-cols-3 gap-2.5">
                  {CONTACT_OPTIONS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      aria-pressed={preferredContact === o.id}
                      onClick={() => setPreferredContact(o.id)}
                      className="choice flex-col items-center !gap-1.5 !px-2 !py-3 text-center text-sm font-medium sm:flex-row sm:justify-center"
                    >
                      <o.icon className="h-4 w-4 text-primary" aria-hidden />
                      {o.label}
                    </button>
                  ))}
                </div>
              </Group>

              <Field id="intake-notes" label="Anything else we should know?" optional>
                <textarea
                  id="intake-notes"
                  rows={3}
                  maxLength={1000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Budget, hospital preferences, questions from your family…"
                  className="field"
                />
              </Field>

              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden
              />

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem]">
                  <input
                    id="intake-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-5 w-5 shrink-0 accent-primary"
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? "intake-consent-err" : undefined}
                  />
                  <span className="text-muted-foreground">
                    I agree that MedJourney may store these details and share them with hospitals
                    I'm introduced to, only to prepare options and estimates for me. See the{" "}
                    <Link
                      to="/privacy"
                      className="font-medium text-primary underline underline-offset-2"
                    >
                      privacy policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p id="intake-consent-err" role="alert" className="mt-2 text-sm text-destructive">
                    {errors.consent}
                  </p>
                )}
              </div>

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-md bg-destructive/10 p-3 text-sm text-destructive"
                >
                  {errorMessage}
                </p>
              )}
            </>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t pt-6">
          {stepIndex > 0 ? (
            <button type="button" onClick={back} className="btn btn-secondary">
              <ArrowLeft aria-hidden /> Back
            </button>
          ) : (
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Lock className="h-4 w-4" aria-hidden /> Free · Private · No commitment
            </p>
          )}
          {!isLast ? (
            <button type="button" onClick={next} className="btn btn-primary">
              Continue <ArrowRight className="arrow" aria-hidden />
            </button>
          ) : (
            <button type="submit" disabled={status === "submitting"} className="btn btn-primary">
              {status === "submitting" ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden /> Sending…
                </>
              ) : (
                <>
                  Send my request <ArrowRight className="arrow" aria-hidden />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/* ---------------- small parts ---------------- */

function Group({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-[0.9375rem] font-semibold text-ink">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.9375rem] font-semibold text-ink">
        {label}
        {optional && <span className="ml-1.5 font-normal text-muted-foreground">(optional)</span>}
      </label>
      {hint && <p className="mt-0.5 text-sm text-muted-foreground">{hint}</p>}
      <div className="mt-2">{children}</div>
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function Tile({
  selected,
  onClick,
  icon: Icon,
  title,
  text,
}: {
  selected: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
}) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick} className="choice">
      <span
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-md transition-colors",
          selected ? "bg-primary text-white" : "bg-surface text-ink",
        )}
      >
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.9375rem] font-semibold text-ink">{title}</span>
        <span className="block text-sm leading-snug text-muted-foreground">{text}</span>
      </span>
    </button>
  );
}
