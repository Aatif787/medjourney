import { Router } from "express";
import { supabasePublic, must } from "../services/supabase.js";

export const postsRouter = Router();

const PAGE_SIZE = 9;
const HOSPITAL_CARD = "id,name,slug,cover_url,logo_url,country,city,overview,accreditations";
const TREATMENT_CARD = "id,name,slug,summary,category:categories(name,slug)";
const POST_CARD =
  "id,title,slug,excerpt,featured_image,featured_image_alt,published_at,author_name,category:categories(name,slug)";

// GET /api/posts
postsRouter.get("/", async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(String(req.query.page || "1"), 10) || 1);
    const category = typeof req.query.category === "string" ? req.query.category : undefined;

    let q = supabasePublic
      .from("posts")
      .select(POST_CARD + ",category_id", { count: "exact" })
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false });

    const cats = must(
      await supabasePublic
        .from("categories")
        .select("id,name,slug")
        .eq("kind", "blog")
        .order("sort_order"),
    );

    if (category) {
      const c = cats.find((x) => x.slug === category);
      q = q.eq("category_id", c?.id ?? "00000000-0000-0000-0000-000000000000");
    }

    const queryRes = await q.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

    res.json({
      items: must(queryRes) as any[],
      total: queryRes.count ?? 0,
      page,
      pageSize: PAGE_SIZE,
      categories: cats,
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/posts/:slug
postsRouter.get("/:slug", async (req, res, next) => {
  try {
    const { slug } = req.params;
    const p = must(
      await supabasePublic
        .from("posts")
        .select("*, category:categories(name,slug)")
        .eq("slug", slug)
        .maybeSingle(),
    );

    if (!p) {
      res.status(404).json({ error: "Post not found" });
      return;
    }

    const [tr, hs] = await Promise.all([
      supabasePublic
        .from("post_treatments")
        .select(`treatment:treatments(${TREATMENT_CARD})`)
        .eq("post_id", p.id),
      supabasePublic
        .from("post_hospitals")
        .select(`hospital:hospitals(${HOSPITAL_CARD})`)
        .eq("post_id", p.id),
    ]);

    res.json({
      post: p,
      treatments: (must(tr) as any[]).map((r) => r.treatment).filter(Boolean),
      hospitals: (must(hs) as any[]).map((r) => r.hospital).filter(Boolean),
    });
  } catch (err) {
    next(err);
  }
});
