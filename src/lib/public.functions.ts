import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import type postgres from "postgres";
import { db } from "./db.server";

// Public reads go straight to PostgreSQL (DATABASE_URL). Each query filters to published rows,
// which row level security used to do on Supabase. Return shapes match the old Supabase ones.

const PAGE_SIZE = 9;
const NO_ID = "00000000-0000-0000-0000-000000000000";

const HOSPITAL_CARD = (s: postgres.Sql) =>
  s`h.id, h.name, h.slug, h.cover_url, h.logo_url, h.country, h.city, h.overview, h.accreditations`;
const DOCTOR_CARD = (s: postgres.Sql) =>
  s`d.id, d.name, d.slug, d.photo_url, d.title, d.experience_years, d.languages, d.verification_status`;
// Treatment card with its category as { name, slug } (or null), like Supabase's nested select.
const TREATMENT_CARD = (s: postgres.Sql) =>
  s`t.id, t.name, t.slug, t.summary, t.category_id,
    (select json_build_object('name', c.name, 'slug', c.slug) from categories c where c.id = t.category_id) as category`;
const POST_CARD = (s: postgres.Sql) =>
  s`p.id, p.title, p.slug, p.excerpt, p.featured_image, p.featured_image_alt, p.published_at, p.author_name, p.category_id,
    (select json_build_object('name', c.name, 'slug', c.slug) from categories c where c.id = p.category_id) as category`;
const POST_LIVE = (s: postgres.Sql) =>
  s`p.status = 'published' and p.published_at is not null and p.published_at <= now()`;

const like = (q?: string) => (q ? `%${q}%` : null);

export const getSettings = createServerFn({ method: "GET" }).handler(async () => {
  const s = db();
  const [row] = await s`select * from site_settings where id = 1`;
  return row ?? null;
});

export const getHome = createServerFn({ method: "GET" }).handler(async () => {
  const s = db();
  const [specialties, hospitals, doctors, posts, treatments] = await Promise.all([
    s`select id, name, slug, description, icon from categories where kind = 'specialty' order by sort_order`,
    s`select ${HOSPITAL_CARD(s)} from hospitals h
       where h.status = 'published' and h.is_featured order by h.name limit 3`,
    s`select ${DOCTOR_CARD(s)} from doctors d
       where d.status = 'published' and d.is_featured order by d.name limit 4`,
    s`select ${POST_CARD(s)} from posts p where ${POST_LIVE(s)} order by p.published_at desc limit 3`,
    s`select id, name, slug from treatments where status = 'published' order by name`,
  ]);
  return {
    specialties: [...specialties] as any[],
    hospitals: [...hospitals] as any[],
    doctors: [...doctors] as any[],
    posts: [...posts] as any[],
    treatments: [...treatments] as { id: string; name: string; slug: string }[],
  };
});

export const listTreatmentOptions = createServerFn({ method: "GET" }).handler(async () => {
  const s = db();
  const rows =
    await s`select id, name, slug from treatments where status = 'published' order by name`;
  return [...rows] as { id: string; name: string; slug: string }[];
});

export const listTreatmentsPage = createServerFn({ method: "GET" })
  .inputValidator((d: { q?: string }) => z.object({ q: z.string().max(100).optional() }).parse(d))
  .handler(async ({ data }) => {
    const s = db();
    const q = like(data.q);
    const [categories, treatments] = await Promise.all([
      s`select id, name, slug, description, icon from categories where kind = 'specialty' order by sort_order`,
      s`select ${TREATMENT_CARD(s)} from treatments t
         where t.status = 'published' and (${q}::text is null or t.name ilike ${q})
         order by t.name`,
    ]);
    return { categories: [...categories] as any[], treatments: [...treatments] as any[] };
  });

export const getSpecialty = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().max(120) }).parse(d))
  .handler(async ({ data }) => {
    const s = db();
    const [cat] =
      await s`select * from categories where kind = 'specialty' and slug = ${data.slug}`;
    if (!cat) throw notFound();
    const [treatments, hospitals, doctors] = await Promise.all([
      s`select ${TREATMENT_CARD(s)} from treatments t
         where t.status = 'published' and t.category_id = ${cat.id} order by t.name`,
      s`select ${HOSPITAL_CARD(s)} from hospitals h
         join hospital_specialties hs on hs.hospital_id = h.id
         where h.status = 'published' and hs.category_id = ${cat.id} order by h.name`,
      s`select ${DOCTOR_CARD(s)} from doctors d
         join doctor_specialties ds on ds.doctor_id = d.id
         where d.status = 'published' and ds.category_id = ${cat.id} order by d.name`,
    ]);
    return {
      category: cat as any,
      treatments: [...treatments] as any[],
      hospitals: [...hospitals] as any[],
      doctors: [...doctors] as any[],
    };
  });

export const getTreatment = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().max(120) }).parse(d))
  .handler(async ({ data }) => {
    const s = db();
    const [t] = await s`
      select t.*, (select json_build_object('name', c.name, 'slug', c.slug)
                   from categories c where c.id = t.category_id) as category
      from treatments t where t.status = 'published' and t.slug = ${data.slug}`;
    if (!t) throw notFound();
    const [hospitals, doctors] = await Promise.all([
      s`select ${HOSPITAL_CARD(s)} from hospitals h
         join hospital_treatments ht on ht.hospital_id = h.id
         where h.status = 'published' and ht.treatment_id = ${t.id} order by h.name`,
      s`select ${DOCTOR_CARD(s)} from doctors d
         join doctor_treatments dt on dt.doctor_id = d.id
         where d.status = 'published' and dt.treatment_id = ${t.id} order by d.name`,
    ]);
    return {
      treatment: t as any,
      hospitals: [...hospitals] as any[],
      doctors: [...doctors] as any[],
    };
  });

const listSchema = z.object({
  q: z.string().max(100).optional(),
  country: z.string().max(100).optional(),
  specialty: z.string().max(120).optional(),
  page: z.number().int().min(1).max(500).optional(),
});

export const listHospitals = createServerFn({ method: "GET" })
  .inputValidator((d: z.infer<typeof listSchema>) => listSchema.parse(d))
  .handler(async ({ data }) => {
    const s = db();
    const page = data.page ?? 1;
    const q = like(data.q);
    const country = data.country ?? null;
    const specialty = data.specialty ?? null;
    const [items, countries, specialties] = await Promise.all([
      s`select ${HOSPITAL_CARD(s)}, count(*) over()::int as total_count from hospitals h
         where h.status = 'published'
           and (${q}::text is null or h.name ilike ${q})
           and (${country}::text is null or h.country = ${country})
           and (${specialty}::text is null or exists (
             select 1 from hospital_specialties hs join categories c on c.id = hs.category_id
             where hs.hospital_id = h.id and c.kind = 'specialty' and c.slug = ${specialty}))
         order by h.name limit ${PAGE_SIZE} offset ${(page - 1) * PAGE_SIZE}`,
      s`select distinct country from hospitals where status = 'published' and country is not null order by country`,
      s`select name, slug from categories where kind = 'specialty' order by sort_order`,
    ]);
    return {
      items: items.map(({ total_count, ...h }) => h) as any[],
      total: items[0]?.total_count ?? 0,
      page,
      pageSize: PAGE_SIZE,
      countries: countries.map((r) => r.country as string),
      specialties: [...specialties] as { name: string; slug: string }[],
    };
  });

export const getHospital = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    const s = db();
    const [h] = await s`select * from hospitals where status = 'published' and slug = ${data.slug}`;
    if (!h) throw notFound();
    const [specialties, treatments, doctors] = await Promise.all([
      s`select c.name, c.slug from categories c
         join hospital_specialties hs on hs.category_id = c.id
         where hs.hospital_id = ${h.id} order by c.sort_order`,
      s`select ${TREATMENT_CARD(s)} from treatments t
         join hospital_treatments ht on ht.treatment_id = t.id
         where t.status = 'published' and ht.hospital_id = ${h.id} order by t.name`,
      s`select ${DOCTOR_CARD(s)} from doctors d
         join doctor_hospitals dh on dh.doctor_id = d.id
         where d.status = 'published' and dh.hospital_id = ${h.id} order by d.name`,
    ]);
    return {
      hospital: h as any,
      specialties: [...specialties] as any[],
      treatments: [...treatments] as any[],
      doctors: [...doctors] as any[],
    };
  });

export const listDoctors = createServerFn({ method: "GET" })
  .inputValidator((d: z.infer<typeof listSchema>) => listSchema.parse(d))
  .handler(async ({ data }) => {
    const s = db();
    const page = data.page ?? 1;
    const q = like(data.q);
    const specialty = data.specialty ?? null;
    const [items, specialties] = await Promise.all([
      s`select ${DOCTOR_CARD(s)},
           coalesce((select json_agg(json_build_object('category', json_build_object('name', c.name)))
                     from doctor_specialties ds join categories c on c.id = ds.category_id
                     where ds.doctor_id = d.id), '[]'::json) as doctor_specialties,
           count(*) over()::int as total_count
         from doctors d
         where d.status = 'published'
           and (${q}::text is null or d.name ilike ${q})
           and (${specialty}::text is null or exists (
             select 1 from doctor_specialties ds join categories c on c.id = ds.category_id
             where ds.doctor_id = d.id and c.kind = 'specialty' and c.slug = ${specialty}))
         order by d.name limit ${PAGE_SIZE} offset ${(page - 1) * PAGE_SIZE}`,
      s`select name, slug from categories where kind = 'specialty' order by sort_order`,
    ]);
    return {
      items: items.map(({ total_count, ...d }) => d) as any[],
      total: items[0]?.total_count ?? 0,
      page,
      pageSize: PAGE_SIZE,
      specialties: [...specialties] as { name: string; slug: string }[],
    };
  });

export const getDoctor = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    const s = db();
    const [d] = await s`select * from doctors where status = 'published' and slug = ${data.slug}`;
    if (!d) throw notFound();
    const [specialties, hospitals, treatments] = await Promise.all([
      s`select c.name, c.slug from categories c
         join doctor_specialties ds on ds.category_id = c.id
         where ds.doctor_id = ${d.id} order by c.sort_order`,
      s`select ${HOSPITAL_CARD(s)} from hospitals h
         join doctor_hospitals dh on dh.hospital_id = h.id
         where h.status = 'published' and dh.doctor_id = ${d.id} order by h.name`,
      s`select t.name, t.slug from treatments t
         join doctor_treatments dt on dt.treatment_id = t.id
         where t.status = 'published' and dt.doctor_id = ${d.id} order by t.name`,
    ]);
    return {
      doctor: d as any,
      specialties: [...specialties] as any[],
      hospitals: [...hospitals] as any[],
      treatments: [...treatments] as any[],
    };
  });

export const listPosts = createServerFn({ method: "GET" })
  .inputValidator((d: { page?: number; category?: string }) =>
    z
      .object({
        page: z.number().int().min(1).max(500).optional(),
        category: z.string().max(120).optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const s = db();
    const page = data.page ?? 1;
    const categories = await s`
      select id, name, slug from categories where kind = 'blog' order by sort_order`;
    const catId = data.category
      ? (categories.find((c) => c.slug === data.category)?.id ?? NO_ID)
      : null;
    const items = await s`
      select ${POST_CARD(s)}, count(*) over()::int as total_count from posts p
      where ${POST_LIVE(s)} and (${catId}::uuid is null or p.category_id = ${catId})
      order by p.published_at desc limit ${PAGE_SIZE} offset ${(page - 1) * PAGE_SIZE}`;
    return {
      items: items.map(({ total_count, ...p }) => p) as any[],
      total: items[0]?.total_count ?? 0,
      page,
      pageSize: PAGE_SIZE,
      categories: [...categories] as { id: string; name: string; slug: string }[],
    };
  });

export const getPost = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => {
    const s = db();
    const [p] = await s`
      select p.*, (select json_build_object('name', c.name, 'slug', c.slug)
                   from categories c where c.id = p.category_id) as category
      from posts p where ${POST_LIVE(s)} and p.slug = ${data.slug}`;
    if (!p) throw notFound();
    const [treatments, hospitals] = await Promise.all([
      s`select ${TREATMENT_CARD(s)} from treatments t
         join post_treatments pt on pt.treatment_id = t.id
         where t.status = 'published' and pt.post_id = ${p.id} order by t.name`,
      s`select ${HOSPITAL_CARD(s)} from hospitals h
         join post_hospitals ph on ph.hospital_id = h.id
         where h.status = 'published' and ph.post_id = ${p.id} order by h.name`,
    ]);
    return {
      post: p as any,
      treatments: [...treatments] as any[],
      hospitals: [...hospitals] as any[],
    };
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
  .inputValidator((d: EnquiryInput) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true }; // silently drop bots
    try {
      // The insert sets only patient fields; status, notes and source keep their column defaults.
      await db()`
        insert into enquiries
          (full_name, country, email, phone, treatment_interest, treatment_id, message, preferred_contact, consent)
        values (${data.full_name}, ${data.country}, ${data.email}, ${data.phone || null},
                ${data.treatment_interest || null},
                (select id from treatments where id = ${data.treatment_id || null}::uuid),
                ${data.message || null}, ${data.preferred_contact}, true)`;
    } catch (err) {
      console.error("enquiry insert failed", err);
      throw new Error("We couldn't save your enquiry. Please try again.");
    }
    return { ok: true };
  });
