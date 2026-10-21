import { Router } from "express";
import { supabasePublic, must } from "../services/supabase.js";

export const homeRouter = Router();

const HOSPITAL_CARD = "id,name,slug,cover_url,logo_url,country,city,overview,accreditations";
const DOCTOR_CARD = "id,name,slug,photo_url,title,experience_years,languages,verification_status";
const POST_CARD =
  "id,title,slug,excerpt,featured_image,featured_image_alt,published_at,author_name,category:categories(name,slug)";

homeRouter.get("/", async (_req, res, next) => {
  try {
    const [specialties, hospitals, doctors, posts, treatments] = await Promise.all([
      supabasePublic
        .from("categories")
        .select("id,name,slug,description,icon")
        .eq("kind", "specialty")
        .order("sort_order"),
      supabasePublic
        .from("hospitals")
        .select(HOSPITAL_CARD)
        .eq("is_featured", true)
        .order("name")
        .limit(3),
      supabasePublic
        .from("doctors")
        .select(DOCTOR_CARD)
        .eq("is_featured", true)
        .order("name")
        .limit(4),
      supabasePublic
        .from("posts")
        .select(POST_CARD)
        .lte("published_at", new Date().toISOString())
        .order("published_at", { ascending: false })
        .limit(3),
      supabasePublic.from("treatments").select("id,name,slug").order("name"),
    ]);

    res.json({
      specialties: must(specialties),
      hospitals: must(hospitals),
      doctors: must(doctors),
      posts: must(posts),
      treatments: must(treatments),
    });
  } catch (err) {
    next(err);
  }
});
