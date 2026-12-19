import "server-only";
import { cache } from "react";
import { z } from "zod";
import type { SiteSettings } from "./brand";
import { publicClient } from "./public-client.server";
import {
  fallbackDoctor,
  fallbackDoctors,
  fallbackHome,
  fallbackHospital,
  fallbackHospitals,
  fallbackPost,
  fallbackPosts,
  fallbackSpecialty,
  fallbackTreatment,
  fallbackTreatmentOptions,
  fallbackTreatmentsPage,
} from "./public-fallback.server";

const PAGE_SIZE = 9;

type PublicSb = NonNullable<ReturnType<typeof publicClient>>;

function must<T>(res: { data: T; error: { message: string } | null }): NonNullable<T> {
  if (res.error) throw new Error(res.error.message);
  return res.data as NonNullable<T>;
}

async function withFallback<T>(
  runDb: (sb: PublicSb) => Promise<T>,
  runFallback: () => NoInfer<T>,
): Promise<T> {
  const sb = publicClient();
  if (!sb) return runFallback();
  try {
    return await runDb(sb);
  } catch (err) {
    console.warn(
      "Supabase read failed, using fallback data:",
      err instanceof Error ? err.message : err,
    );
    return runFallback();
  }
}

const HOSPITAL_CARD = "id,name,slug,cover_url,logo_url,country,city,overview,accreditations";
const DOCTOR_CARD = "id,name,slug,photo_url,title,experience_years,languages,verification_status";
const TREATMENT_CARD = "id,name,slug,summary,category:categories(name,slug)";
const POST_CARD =
  "id,title,slug,excerpt,featured_image,featured_image_alt,published_at,author_name,category:categories(name,slug)";

export const getSettings = cache(async (): Promise<SiteSettings | null> =>
  withFallback(
    async (sb) => {
      const res = await sb.from("site_settings").select("*").eq("id", 1).maybeSingle();
      if (res.error) throw new Error(res.error.message);
      return res.data as SiteSettings | null;
    },
    () => null,
  ),
);

export const getHome = cache(async () =>
  withFallback(async (sb) => {
    const [specialties, hospitals, doctors, posts, treatments] = await Promise.all([
      sb
        .from("categories")
        .select("id,name,slug,description,icon")
        .eq("kind", "specialty")
        .order("sort_order"),
      sb.from("hospitals").select(HOSPITAL_CARD).eq("is_featured", true).order("name").limit(3),
      sb.from("doctors").select(DOCTOR_CARD).eq("is_featured", true).order("name").limit(4),
      sb
        .from("posts")
        .select(POST_CARD)
        .lte("published_at", new Date().toISOString())
        .order("published_at", { ascending: false })
        .limit(3),
      sb.from("treatments").select("id,name,slug").order("name"),
    ]);
    return {
      specialties: must(specialties),
      hospitals: must(hospitals),
      doctors: must(doctors),
      posts: must(posts),
      treatments: must(treatments),
    };
  }, fallbackHome),
);

export const listTreatmentOptions = cache(async () =>
  withFallback(
    async (sb) => must(await sb.from("treatments").select("id,name,slug").order("name")),
    fallbackTreatmentOptions,
  ),
);

export async function listTreatmentsPage(input: { q?: string }) {
  const data = z.object({ q: z.string().max(100).optional() }).parse(input);
  return withFallback(
    async (sb) => {
      let tq = sb
        .from("treatments")
        .select(TREATMENT_CARD + ",category_id")
        .order("name");
      if (data.q) tq = tq.ilike("name", `%${data.q}%`);
      const [cats, treatments] = await Promise.all([
        sb
          .from("categories")
          .select("id,name,slug,description")
          .eq("kind", "specialty")
          .order("sort_order"),
        tq,
      ]);
      return { categories: must(cats), treatments: must(treatments) as any[] };
    },
    () => fallbackTreatmentsPage(data.q),
  );
}

export const getSpecialty = cache(async (rawSlug: string) => {
  const parsed = z.object({ slug: z.string().max(120) }).safeParse({ slug: rawSlug });
  if (!parsed.success) return null;
  const { slug } = parsed.data;
  return withFallback(
    async (sb) => {
      const cat = must(
        await sb
          .from("categories")
          .select("id,name,slug,description,icon")
          .eq("kind", "specialty")
          .eq("slug", slug)
          .maybeSingle(),
      );
      if (!cat) return null;
      const [treatments, hs, ds] = await Promise.all([
        sb.from("treatments").select(TREATMENT_CARD).eq("category_id", cat.id).order("name"),
        sb
          .from("hospital_specialties")
          .select(`hospital:hospitals(${HOSPITAL_CARD})`)
          .eq("category_id", cat.id),
        sb
          .from("doctor_specialties")
          .select(`doctor:doctors(${DOCTOR_CARD})`)
          .eq("category_id", cat.id),
      ]);
      return {
        category: cat,
        treatments: must(treatments),
        hospitals: (must(hs) as any[]).map((r) => r.hospital).filter(Boolean),
        doctors: (must(ds) as any[]).map((r) => r.doctor).filter(Boolean),
      };
    },
    () => fallbackSpecialty(slug),
  );
});

export const getTreatment = cache(async (rawSlug: string) => {
  const parsed = z.object({ slug: z.string().max(120) }).safeParse({ slug: rawSlug });
  if (!parsed.success) return null;
  const { slug } = parsed.data;
  return withFallback(
    async (sb) => {
      const t = must(
        await sb
          .from("treatments")
          .select("*, category:categories(name,slug)")
          .eq("slug", slug)
          .maybeSingle(),
      );
      if (!t) return null;
      const [hs, ds] = await Promise.all([
        sb
          .from("hospital_treatments")
          .select(`hospital:hospitals(${HOSPITAL_CARD})`)
          .eq("treatment_id", t.id),
        sb
          .from("doctor_treatments")
          .select(`doctor:doctors(${DOCTOR_CARD})`)
          .eq("treatment_id", t.id),
      ]);
      return {
        treatment: t as any,
        hospitals: (must(hs) as any[]).map((r) => r.hospital).filter(Boolean),
        doctors: (must(ds) as any[]).map((r) => r.doctor).filter(Boolean),
      };
    },
    () => fallbackTreatment(slug),
  );
});

const listSchema = z.object({
  q: z.string().max(100).optional(),
  country: z.string().max(100).optional(),
  specialty: z.string().max(120).optional(),
  page: z.number().int().min(1).max(500).optional(),
});

export async function listHospitals(input: z.infer<typeof listSchema>) {
  const data = listSchema.parse(input);
  return withFallback(
    async (sb) => {
      const page = data.page ?? 1;
      let ids: string[] | null = null;
      if (data.specialty) {
        const cat = must(
          await sb
            .from("categories")
            .select("id")
            .eq("kind", "specialty")
            .eq("slug", data.specialty)
            .maybeSingle(),
        );
        ids = cat
          ? (
              must(
                await sb
                  .from("hospital_specialties")
                  .select("hospital_id")
                  .eq("category_id", cat.id),
              ) as any[]
            ).map((r) => r.hospital_id)
          : [];
      }
      let q = sb.from("hospitals").select(HOSPITAL_CARD, { count: "exact" }).order("name");
      if (data.q) q = q.ilike("name", `%${data.q}%`);
      if (data.country) q = q.eq("country", data.country);
      if (ids) q = q.in("id", ids.length ? ids : ["00000000-0000-0000-0000-000000000000"]);
      const res = await q.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
      const [countries, specialties] = await Promise.all([
        sb.from("hospitals").select("country"),
        sb.from("categories").select("name,slug").eq("kind", "specialty").order("sort_order"),
      ]);
      const countryList = Array.from(
        new Set((must(countries) as any[]).map((c) => c.country).filter(Boolean)),
      ).sort();
      return {
        items: must(res) as any[],
        total: res.count ?? 0,
        page,
        pageSize: PAGE_SIZE,
        countries: countryList as string[],
        specialties: must(specialties),
      };
    },
    () => fallbackHospitals(data),
  );
}

export const getHospital = cache(async (rawSlug: string) => {
  const parsed = z.object({ slug: z.string().max(200) }).safeParse({ slug: rawSlug });
  if (!parsed.success) return null;
  const { slug } = parsed.data;
  return withFallback(
    async (sb) => {
      const h = must(await sb.from("hospitals").select("*").eq("slug", slug).maybeSingle());
      if (!h) return null;
      const [sp, tr, dr] = await Promise.all([
        sb
          .from("hospital_specialties")
          .select("category:categories(name,slug)")
          .eq("hospital_id", h.id),
        sb
          .from("hospital_treatments")
          .select(`treatment:treatments(${TREATMENT_CARD})`)
          .eq("hospital_id", h.id),
        sb.from("doctor_hospitals").select(`doctor:doctors(${DOCTOR_CARD})`).eq("hospital_id", h.id),
      ]);
      return {
        hospital: h as any,
        specialties: (must(sp) as any[]).map((r) => r.category).filter(Boolean),
        treatments: (must(tr) as any[]).map((r) => r.treatment).filter(Boolean),
        doctors: (must(dr) as any[]).map((r) => r.doctor).filter(Boolean),
      };
    },
    () => fallbackHospital(slug),
  );
});

export async function listDoctors(input: z.infer<typeof listSchema>) {
  const data = listSchema.parse(input);
  return withFallback(
    async (sb) => {
      const page = data.page ?? 1;
      let ids: string[] | null = null;
      if (data.specialty) {
        const cat = must(
          await sb
            .from("categories")
            .select("id")
            .eq("kind", "specialty")
            .eq("slug", data.specialty)
            .maybeSingle(),
        );
        ids = cat
          ? (
              must(
                await sb.from("doctor_specialties").select("doctor_id").eq("category_id", cat.id),
              ) as any[]
            ).map((r) => r.doctor_id)
          : [];
      }
      let q = sb
        .from("doctors")
        .select(DOCTOR_CARD + ",doctor_specialties(category:categories(name))", { count: "exact" })
        .order("name");
      if (data.q) q = q.ilike("name", `%${data.q}%`);
      if (ids) q = q.in("id", ids.length ? ids : ["00000000-0000-0000-0000-000000000000"]);
      const res = await q.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
      const specialties = must(
        await sb.from("categories").select("name,slug").eq("kind", "specialty").order("sort_order"),
      );
      return {
        items: must(res) as any[],
        total: res.count ?? 0,
        page,
        pageSize: PAGE_SIZE,
        specialties,
      };
    },
    () => fallbackDoctors(data),
  );
}

export const getDoctor = cache(async (rawSlug: string) => {
  const parsed = z.object({ slug: z.string().max(200) }).safeParse({ slug: rawSlug });
  if (!parsed.success) return null;
  const { slug } = parsed.data;
  return withFallback(
    async (sb) => {
      const d = must(await sb.from("doctors").select("*").eq("slug", slug).maybeSingle());
      if (!d) return null;
      const [sp, hs, tr] = await Promise.all([
        sb.from("doctor_specialties").select("category:categories(name,slug)").eq("doctor_id", d.id),
        sb
          .from("doctor_hospitals")
          .select(`hospital:hospitals(${HOSPITAL_CARD})`)
          .eq("doctor_id", d.id),
        sb.from("doctor_treatments").select("treatment:treatments(name,slug)").eq("doctor_id", d.id),
      ]);
      return {
        doctor: d as any,
        specialties: (must(sp) as any[]).map((r) => r.category).filter(Boolean),
        hospitals: (must(hs) as any[]).map((r) => r.hospital).filter(Boolean),
        treatments: (must(tr) as any[]).map((r) => r.treatment).filter(Boolean),
      };
    },
    () => fallbackDoctor(slug),
  );
});

const postsSchema = z.object({
  page: z.number().int().min(1).max(500).optional(),
  category: z.string().max(120).optional(),
});

export async function listPosts(input: z.infer<typeof postsSchema>) {
  const data = postsSchema.parse(input);
  return withFallback(
    async (sb) => {
      const page = data.page ?? 1;
      let q = sb
        .from("posts")
        .select(POST_CARD + ",category_id", { count: "exact" })
        .lte("published_at", new Date().toISOString())
        .order("published_at", { ascending: false });
      const cats = must(
        await sb.from("categories").select("id,name,slug").eq("kind", "blog").order("sort_order"),
      );
      if (data.category) {
        const c = cats.find((x) => x.slug === data.category);
        q = q.eq("category_id", c?.id ?? "00000000-0000-0000-0000-000000000000");
      }
      const res = await q.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
      return {
        items: must(res) as any[],
        total: res.count ?? 0,
        page,
        pageSize: PAGE_SIZE,
        categories: cats,
      };
    },
    () => fallbackPosts(data),
  );
}

export const getPost = cache(async (rawSlug: string) => {
  const parsed = z.object({ slug: z.string().max(200) }).safeParse({ slug: rawSlug });
  if (!parsed.success) return null;
  const { slug } = parsed.data;
  return withFallback(
    async (sb) => {
      const p = must(
        await sb
          .from("posts")
          .select("*, category:categories(name,slug)")
          .eq("slug", slug)
          .maybeSingle(),
      );
      if (!p) return null;
      const [tr, hs] = await Promise.all([
        sb
          .from("post_treatments")
          .select(`treatment:treatments(${TREATMENT_CARD})`)
          .eq("post_id", p.id),
        sb.from("post_hospitals").select(`hospital:hospitals(${HOSPITAL_CARD})`).eq("post_id", p.id),
      ]);
      return {
        post: p as any,
        treatments: (must(tr) as any[]).map((r) => r.treatment).filter(Boolean),
        hospitals: (must(hs) as any[]).map((r) => r.hospital).filter(Boolean),
      };
    },
    () => fallbackPost(slug),
  );
});
