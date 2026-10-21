import { Router } from "express";
import { supabasePublic, must } from "../services/supabase.js";

export const hospitalsRouter = Router();

const PAGE_SIZE = 9;
const HOSPITAL_CARD = "id,name,slug,cover_url,logo_url,country,city,overview,accreditations";
const DOCTOR_CARD = "id,name,slug,photo_url,title,experience_years,languages,verification_status";
const TREATMENT_CARD = "id,name,slug,summary,category:categories(name,slug)";

// GET /api/hospitals
hospitalsRouter.get("/", async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(String(req.query.page || "1"), 10) || 1);
    const qParam = typeof req.query.q === "string" ? req.query.q : undefined;
    const country = typeof req.query.country === "string" ? req.query.country : undefined;
    const specialty = typeof req.query.specialty === "string" ? req.query.specialty : undefined;

    let ids: string[] | null = null;
    if (specialty) {
      const cat = must(
        await supabasePublic
          .from("categories")
          .select("id")
          .eq("kind", "specialty")
          .eq("slug", specialty)
          .maybeSingle(),
      );
      ids = cat
        ? (
            must(
              await supabasePublic
                .from("hospital_specialties")
                .select("hospital_id")
                .eq("category_id", cat.id),
            ) as any[]
          ).map((r) => r.hospital_id)
        : [];
    }

    let q = supabasePublic.from("hospitals").select(HOSPITAL_CARD, { count: "exact" }).order("name");
    if (qParam) q = q.ilike("name", `%${qParam}%`);
    if (country) q = q.eq("country", country);
    if (ids) q = q.in("id", ids.length ? ids : ["00000000-0000-0000-0000-000000000000"]);

    const queryRes = await q.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
    const [countries, specialties] = await Promise.all([
      supabasePublic.from("hospitals").select("country"),
      supabasePublic.from("categories").select("name,slug").eq("kind", "specialty").order("sort_order"),
    ]);

    const countryList = Array.from(
      new Set((must(countries) as any[]).map((c) => c.country).filter(Boolean)),
    ).sort();

    res.json({
      items: must(queryRes) as any[],
      total: queryRes.count ?? 0,
      page,
      pageSize: PAGE_SIZE,
      countries: countryList,
      specialties: must(specialties),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/hospitals/:slug
hospitalsRouter.get("/:slug", async (req, res, next) => {
  try {
    const { slug } = req.params;
    const h = must(
      await supabasePublic.from("hospitals").select("*").eq("slug", slug).maybeSingle(),
    );

    if (!h) {
      res.status(404).json({ error: "Hospital not found" });
      return;
    }

    const [sp, tr, dr] = await Promise.all([
      supabasePublic
        .from("hospital_specialties")
        .select("category:categories(name,slug)")
        .eq("hospital_id", h.id),
      supabasePublic
        .from("hospital_treatments")
        .select(`treatment:treatments(${TREATMENT_CARD})`)
        .eq("hospital_id", h.id),
      supabasePublic
        .from("doctor_hospitals")
        .select(`doctor:doctors(${DOCTOR_CARD})`)
        .eq("hospital_id", h.id),
    ]);

    res.json({
      hospital: h,
      specialties: (must(sp) as any[]).map((r) => r.category).filter(Boolean),
      treatments: (must(tr) as any[]).map((r) => r.treatment).filter(Boolean),
      doctors: (must(dr) as any[]).map((r) => r.doctor).filter(Boolean),
    });
  } catch (err) {
    next(err);
  }
});
