const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.VITE_BACKEND_URL ||
  process.env.BACKEND_URL ||
  "http://localhost:5000";

export async function apiGet<T>(endpoint: string): Promise<T> {
  // In the browser, we can use the local rewrite /api/... or direct BACKEND_URL
  const baseUrl = typeof window !== "undefined" ? "" : BACKEND_URL;
  const url = `${baseUrl}${endpoint}`;

  const res = await fetch(url, {
    cache: "no-store",
    headers: {
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    if (res.status === 404) return null as T;
    const body = await res.text().catch(() => "");
    throw new Error(`API error ${res.status}: ${body || res.statusText}`);
  }

  return res.json();
}

export async function apiPost<T>(endpoint: string, body: any): Promise<T> {
  const baseUrl = typeof window !== "undefined" ? "" : BACKEND_URL;
  const url = `${baseUrl}${endpoint}`;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(body || `POST error ${res.status}`);
  }

  return res.json();
}

export const getSettings = () => apiGet<any>("/api/settings");
export const getHome = () => apiGet<any>("/api/home");
export const listTreatmentOptions = () => apiGet<any[]>("/api/treatments/options");

export const listTreatmentsPage = (q?: string) => {
  const qs = q ? `?q=${encodeURIComponent(q)}` : "";
  return apiGet<{ categories: any[]; treatments: any[] }>(`/api/treatments${qs}`);
};

export const getSpecialty = (slug: string) =>
  apiGet<{ category: any; treatments: any[]; hospitals: any[]; doctors: any[] }>(
    `/api/specialties/${encodeURIComponent(slug)}`,
  );

export const getTreatment = (slug: string) =>
  apiGet<{ treatment: any; hospitals: any[]; doctors: any[] }>(
    `/api/treatments/${encodeURIComponent(slug)}`,
  );

export const listHospitals = (params?: {
  q?: string;
  country?: string;
  specialty?: string;
  page?: number;
}) => {
  const search = new URLSearchParams();
  if (params?.page) search.set("page", String(params.page));
  if (params?.q) search.set("q", params.q);
  if (params?.country) search.set("country", params.country);
  if (params?.specialty) search.set("specialty", params.specialty);
  const qs = search.toString() ? `?${search.toString()}` : "";
  return apiGet<{
    items: any[];
    total: number;
    page: number;
    pageSize: number;
    countries: string[];
    specialties: any[];
  }>(`/api/hospitals${qs}`);
};

export const getHospital = (slug: string) =>
  apiGet<{ hospital: any; specialties: any[]; treatments: any[]; doctors: any[] }>(
    `/api/hospitals/${encodeURIComponent(slug)}`,
  );

export const listDoctors = (params?: { q?: string; specialty?: string; page?: number }) => {
  const search = new URLSearchParams();
  if (params?.page) search.set("page", String(params.page));
  if (params?.q) search.set("q", params.q);
  if (params?.specialty) search.set("specialty", params.specialty);
  const qs = search.toString() ? `?${search.toString()}` : "";
  return apiGet<{
    items: any[];
    total: number;
    page: number;
    pageSize: number;
    specialties: any[];
  }>(`/api/doctors${qs}`);
};

export const getDoctor = (slug: string) =>
  apiGet<{ doctor: any; specialties: any[]; hospitals: any[]; treatments: any[] }>(
    `/api/doctors/${encodeURIComponent(slug)}`,
  );

export const listPosts = (params?: { category?: string; page?: number }) => {
  const search = new URLSearchParams();
  if (params?.page) search.set("page", String(params.page));
  if (params?.category) search.set("category", params.category);
  const qs = search.toString() ? `?${search.toString()}` : "";
  return apiGet<{
    items: any[];
    total: number;
    page: number;
    pageSize: number;
    categories: any[];
  }>(`/api/posts${qs}`);
};

export const getPost = (slug: string) =>
  apiGet<{ post: any; treatments: any[]; hospitals: any[] }>(
    `/api/posts/${encodeURIComponent(slug)}`,
  );

export const submitEnquiry = (payload: any) =>
  apiPost<{ ok: boolean }>("/api/enquiries", payload?.data ?? payload);
