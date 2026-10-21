import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";

const BACKEND_URL =
  process.env.VITE_BACKEND_URL ||
  process.env.BACKEND_URL ||
  "http://localhost:5000";

async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${BACKEND_URL}${endpoint}`;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
    });

    if (res.status === 404) {
      throw notFound();
    }

    if (!res.ok) {
      const errorBody = await res.text().catch(() => "");
      throw new Error(`Backend error (${res.status}): ${errorBody || res.statusText}`);
    }

    return (await res.json()) as T;
  } catch (err: any) {
    if (err && typeof err === "object" && "isNotFound" in err) {
      throw err;
    }
    // If connection refused, provide a clear diagnostic
    if (err?.message?.includes("fetch failed") || err?.code === "ECONNREFUSED") {
      console.warn(`[API] Could not connect to backend at ${BACKEND_URL}. Ensure backend is running.`);
    }
    throw err;
  }
}

export const getSettings = createServerFn({ method: "GET" }).handler(async () => {
  return apiFetch<any>("/api/settings");
});

export const getHome = createServerFn({ method: "GET" }).handler(async () => {
  return apiFetch<any>("/api/home");
});

export const listTreatmentOptions = createServerFn({ method: "GET" }).handler(async () => {
  return apiFetch<any[]>("/api/treatments/options");
});

export const listTreatmentsPage = createServerFn({ method: "GET" })
  .validator((d: { q?: string }) => z.object({ q: z.string().max(100).optional() }).parse(d))
  .handler(async ({ data }) => {
    const query = data.q ? `?q=${encodeURIComponent(data.q)}` : "";
    return apiFetch<{ categories: any[]; treatments: any[] }>(`/api/treatments${query}`);
  });

export const getSpecialty = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string().max(120) }).parse(d))
  .handler(async ({ data }) => {
    return apiFetch<{
      category: any;
      treatments: any[];
      hospitals: any[];
      doctors: any[];
    }>(`/api/specialties/${encodeURIComponent(data.slug)}`);
  });

export const getTreatment = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string().max(120) }).parse(d))
  .handler(async ({ data }) => {
    return apiFetch<{
      treatment: any;
      hospitals: any[];
      doctors: any[];
    }>(`/api/treatments/${encodeURIComponent(data.slug)}`);
  });

const listSchema = z.object({
  q: z.string().max(100).optional(),
  country: z.string().max(100).optional(),
  specialty: z.string().max(120).optional(),
  page: z.number().int().min(1).max(500).optional(),
});

export const listHospitals = createServerFn({ method: "GET" })
  .validator((d: z.infer<typeof listSchema>) => listSchema.parse(d))
  .handler(async ({ data }) => {
    const params = new URLSearchParams();
    if (data.page) params.set("page", String(data.page));
    if (data.q) params.set("q", data.q);
    if (data.country) params.set("country", data.country);
    if (data.specialty) params.set("specialty", data.specialty);
    const qs = params.toString() ? `?${params.toString()}` : "";
    return apiFetch<{
      items: any[];
      total: number;
      page: number;
      pageSize: number;
      countries: string[];
      specialties: any[];
    }>(`/api/hospitals${qs}`);
  });

export const getHospital = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    return apiFetch<{
      hospital: any;
      specialties: any[];
      treatments: any[];
      doctors: any[];
    }>(`/api/hospitals/${encodeURIComponent(data.slug)}`);
  });

export const listDoctors = createServerFn({ method: "GET" })
  .validator((d: z.infer<typeof listSchema>) => listSchema.parse(d))
  .handler(async ({ data }) => {
    const params = new URLSearchParams();
    if (data.page) params.set("page", String(data.page));
    if (data.q) params.set("q", data.q);
    if (data.specialty) params.set("specialty", data.specialty);
    const qs = params.toString() ? `?${params.toString()}` : "";
    return apiFetch<{
      items: any[];
      total: number;
      page: number;
      pageSize: number;
      specialties: any[];
    }>(`/api/doctors${qs}`);
  });

export const getDoctor = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    return apiFetch<{
      doctor: any;
      specialties: any[];
      hospitals: any[];
      treatments: any[];
    }>(`/api/doctors/${encodeURIComponent(data.slug)}`);
  });

export const listPosts = createServerFn({ method: "GET" })
  .validator((d: { page?: number; category?: string }) =>
    z
      .object({
        page: z.number().int().min(1).max(500).optional(),
        category: z.string().max(120).optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const params = new URLSearchParams();
    if (data.page) params.set("page", String(data.page));
    if (data.category) params.set("category", data.category);
    const qs = params.toString() ? `?${params.toString()}` : "";
    return apiFetch<{
      items: any[];
      total: number;
      page: number;
      pageSize: number;
      categories: any[];
    }>(`/api/posts${qs}`);
  });

export const getPost = createServerFn({ method: "GET" })
  .validator((d: { slug: string }) => z.object({ slug: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    return apiFetch<{
      post: any;
      treatments: any[];
      hospitals: any[];
    }>(`/api/posts/${encodeURIComponent(data.slug)}`);
  });

const enquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your name").max(150),
  country: z.string().trim().min(2, "Please enter your country").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  treatment_interest: z.string().trim().max(200).optional().or(z.literal("")),
  treatment_id: z.string().uuid().optional().or(z.literal("")),
  message: z.string().trim().max(3000).optional().or(z.literal("")),
  preferred_contact: z.enum(["email", "phone", "whatsapp"]),
  consent: z.literal(true, { errorMap: () => ({ message: "Consent is required" }) }),
  website: z.string().max(0).optional(), // honeypot
});
export type EnquiryInput = z.infer<typeof enquirySchema>;
export { enquirySchema };

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((d: EnquiryInput) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    return apiFetch<{ ok: boolean }>("/api/enquiries", {
      method: "POST",
      body: JSON.stringify(data),
    });
  });
