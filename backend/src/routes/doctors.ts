import { Router } from "express";
import { supabasePublic, must } from "../services/supabase.js";

export const doctorsRouter = Router();

const PAGE_SIZE = 9;
const HOSPITAL_CARD = "id,name,slug,cover_url,logo_url,country,city,overview,accreditations";
const DOCTOR_CARD = "id,name,slug,photo_url,title,experience_years,languages,verification_status";

// GET /api/doctors
doctorsRouter.get("/", async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(String(req.query.page || "1"), 10) || 1);
    const qParam = typeof req.query.q === "string" ? req.query.q : undefined;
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
                .from("doctor_specialties")
                .select("doctor_id")
                .eq("category_id", cat.id),
            ) as any[]
          ).map((r) => r.doctor_id)
        : [];
    }

    let q = supabasePublic
      .from("doctors")
      .select(DOCTOR_CARD + ",doctor_specialties(category:categories(name))", { count: "exact" })
      .order("name");

    if (qParam) q = q.ilike("name", `%${qParam}%`);
    if (ids) q = q.in("id", ids.length ? ids : ["00000000-0000-0000-0000-000000000000"]);

    const queryRes = await q.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
    const specialties = must(
      await supabasePublic
        .from("categories")
        .select("name,slug")
        .eq("kind", "specialty")
        .order("sort_order"),
    );

    res.json({
      items: must(queryRes) as any[],
      total: queryRes.count ?? 0,
      page,
      pageSize: PAGE_SIZE,
      specialties,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/doctors/:slug
doctorsRouter.get("/:slug", async (req, res, next) => {
  try {
    const { slug } = req.params;
    const d = must(
      await supabasePublic.from("doctors").select("*").eq("slug", slug).maybeSingle(),
    );

    if (!d) {
      res.status(404).json({ error: "Doctor not found" });
      return;
    }

    const [sp, hs, tr] = await Promise.all([
      supabasePublic
        .from("doctor_specialties")
        .select("category:categories(name,slug)")
        .eq("doctor_id", d.id),
      supabasePublic
        .from("doctor_hospitals")
        .select(`hospital:hospitals(${HOSPITAL_CARD})`)
        .eq("doctor_id", d.id),
      supabasePublic
        .from("doctor_treatments")
        .select("treatment:treatments(name,slug)")
        .eq("doctor_id", d.id),
    ]);

    res.json({
      doctor: d,
      specialties: (must(sp) as any[]).map((r) => r.category).filter(Boolean),
      hospitals: (must(hs) as any[]).map((r) => r.hospital).filter(Boolean),
      treatments: (must(tr) as any[]).map((r) => r.treatment).filter(Boolean),
    });
  } catch (err) {
    next(err);
  }
});
