import { Router } from "express";
import { supabasePublic, must } from "../services/supabase.js";

export const treatmentsRouter = Router();

const HOSPITAL_CARD = "id,name,slug,cover_url,logo_url,country,city,overview,accreditations";
const DOCTOR_CARD = "id,name,slug,photo_url,title,experience_years,languages,verification_status";
const TREATMENT_CARD = "id,name,slug,summary,category:categories(name,slug)";

// GET /api/treatments/options
treatmentsRouter.get("/options", async (_req, res, next) => {
  try {
    const list = must(await supabasePublic.from("treatments").select("id,name,slug").order("name"));
    res.json(list);
  } catch (err) {
    next(err);
  }
});

// GET /api/treatments
treatmentsRouter.get("/", async (req, res, next) => {
  try {
    const q = typeof req.query.q === "string" ? req.query.q : undefined;

    let tq = supabasePublic
      .from("treatments")
      .select(TREATMENT_CARD + ",category_id")
      .order("name");

    if (q) {
      tq = tq.ilike("name", `%${q}%`);
    }

    const [cats, treatments] = await Promise.all([
      supabasePublic
        .from("categories")
        .select("id,name,slug,description")
        .eq("kind", "specialty")
        .order("sort_order"),
      tq,
    ]);

    res.json({
      categories: must(cats),
      treatments: must(treatments),
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/treatments/:slug
treatmentsRouter.get("/:slug", async (req, res, next) => {
  try {
    const { slug } = req.params;
    const t = must(
      await supabasePublic
        .from("treatments")
        .select("*, category:categories(name,slug)")
        .eq("slug", slug)
        .maybeSingle(),
    );

    if (!t) {
      res.status(404).json({ error: "Treatment not found" });
      return;
    }

    const [hs, ds] = await Promise.all([
      supabasePublic
        .from("hospital_treatments")
        .select(`hospital:hospitals(${HOSPITAL_CARD})`)
        .eq("treatment_id", t.id),
      supabasePublic
        .from("doctor_treatments")
        .select(`doctor:doctors(${DOCTOR_CARD})`)
        .eq("treatment_id", t.id),
    ]);

    res.json({
      treatment: t,
      hospitals: (must(hs) as any[]).map((r) => r.hospital).filter(Boolean),
      doctors: (must(ds) as any[]).map((r) => r.doctor).filter(Boolean),
    });
  } catch (err) {
    next(err);
  }
});

// Specialty router for GET /api/specialties/:slug
export const specialtiesRouter = Router();

specialtiesRouter.get("/:slug", async (req, res, next) => {
  try {
    const { slug } = req.params;
    const cat = must(
      await supabasePublic
        .from("categories")
        .select("*")
        .eq("kind", "specialty")
        .eq("slug", slug)
        .maybeSingle(),
    );

    if (!cat) {
      res.status(404).json({ error: "Specialty not found" });
      return;
    }

    const [treatments, hs, ds] = await Promise.all([
      supabasePublic
        .from("treatments")
        .select(TREATMENT_CARD)
        .eq("category_id", cat.id)
        .order("name"),
      supabasePublic
        .from("hospital_specialties")
        .select(`hospital:hospitals(${HOSPITAL_CARD})`)
        .eq("category_id", cat.id),
      supabasePublic
        .from("doctor_specialties")
        .select(`doctor:doctors(${DOCTOR_CARD})`)
        .eq("category_id", cat.id),
    ]);

    res.json({
      category: cat,
      treatments: must(treatments),
      hospitals: (must(hs) as any[]).map((r) => r.hospital).filter(Boolean),
      doctors: (must(ds) as any[]).map((r) => r.doctor).filter(Boolean),
    });
  } catch (err) {
    next(err);
  }
});
