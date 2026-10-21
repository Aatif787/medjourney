import { Router } from "express";
import { supabasePublic } from "../services/supabase.js";
import { ENV } from "../config/env.js";

export const sitemapRouter = Router();

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

sitemapRouter.get(["/", "/sitemap.xml"], async (req, res, next) => {
  try {
    const origin =
      req.headers["x-forwarded-host"]
        ? `https://${req.headers["x-forwarded-host"]}`
        : ENV.FRONTEND_URL || `${req.protocol}://${req.get("host")}`;

    const [h, d, t, c, p] = await Promise.all([
      supabasePublic.from("hospitals").select("slug,updated_at"),
      supabasePublic.from("doctors").select("slug,updated_at"),
      supabasePublic.from("treatments").select("slug,updated_at"),
      supabasePublic.from("categories").select("slug,updated_at").eq("kind", "specialty"),
      supabasePublic.from("posts").select("slug,updated_at").lte("published_at", new Date().toISOString()),
    ]);

    const err = [h, d, t, c, p].find((r) => r.error);
    if (err) {
      res.status(503).send("Sitemap unavailable");
      return;
    }

    const urls: { loc: string; lastmod?: string }[] = [
      ...[
        "/",
        "/treatments",
        "/hospitals",
        "/doctors",
        "/blog",
        "/about",
        "/contact",
        "/privacy",
      ].map((loc) => ({ loc })),
      ...(c.data ?? []).map((r) => ({
        loc: `/treatments/category/${r.slug}`,
        lastmod: r.updated_at,
      })),
      ...(t.data ?? []).map((r) => ({ loc: `/treatments/${r.slug}`, lastmod: r.updated_at })),
      ...(h.data ?? []).map((r) => ({ loc: `/hospitals/${r.slug}`, lastmod: r.updated_at })),
      ...(d.data ?? []).map((r) => ({ loc: `/doctors/${r.slug}`, lastmod: r.updated_at })),
      ...(p.data ?? []).map((r) => ({ loc: `/blog/${r.slug}`, lastmod: r.updated_at })),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map(
        (u) =>
          `  <url><loc>${esc(origin + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod.slice(0, 10)}</lastmod>` : ""}</url>`,
      )
      .join("\n")}\n</urlset>`;

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.send(xml);
  } catch (err) {
    next(err);
  }
});
