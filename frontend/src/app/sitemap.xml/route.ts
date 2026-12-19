import { publicClient } from "@/lib/public-client.server";
import { fallbackSitemapDynamicUrls } from "@/lib/public-fallback.server";

export const dynamic = "force-dynamic";

function originOf(request: Request) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Fall back to request URL origin below.
    }
  }
  return new URL(request.url).origin;
}
const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const STATIC_PATHS = [
  "/",
  "/treatments",
  "/hospitals",
  "/doctors",
  "/blog",
  "/about",
  "/contact",
  "/privacy",
].map((loc) => ({ loc }));

async function getDynamicUrls(): Promise<{ loc: string; lastmod?: string }[]> {
  const sb = publicClient();
  if (!sb) return fallbackSitemapDynamicUrls();
  try {
    const [h, d, t, c, p] = await Promise.all([
      sb.from("hospitals").select("slug,updated_at"),
      sb.from("doctors").select("slug,updated_at"),
      sb.from("treatments").select("slug,updated_at"),
      sb.from("categories").select("slug,updated_at").eq("kind", "specialty"),
      sb.from("posts").select("slug,updated_at").lte("published_at", new Date().toISOString()),
    ]);
    if ([h, d, t, c, p].some((r) => r.error)) return fallbackSitemapDynamicUrls();
    return [
      ...(c.data ?? []).map((r) => ({
        loc: `/treatments/category/${r.slug}`,
        lastmod: r.updated_at,
      })),
      ...(t.data ?? []).map((r) => ({ loc: `/treatments/${r.slug}`, lastmod: r.updated_at })),
      ...(h.data ?? []).map((r) => ({ loc: `/hospitals/${r.slug}`, lastmod: r.updated_at })),
      ...(d.data ?? []).map((r) => ({ loc: `/doctors/${r.slug}`, lastmod: r.updated_at })),
      ...(p.data ?? []).map((r) => ({ loc: `/blog/${r.slug}`, lastmod: r.updated_at })),
    ];
  } catch {
    return fallbackSitemapDynamicUrls();
  }
}

// Built on every request from published records only (RLS hides drafts and future-scheduled posts).
export async function GET(request: Request) {
  const origin = originOf(request);
  const urls: { loc: string; lastmod?: string }[] = [...STATIC_PATHS, ...(await getDynamicUrls())];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => {
      const lastmod =
        u.lastmod && /^\d{4}-\d{2}-\d{2}/.test(u.lastmod)
          ? `<lastmod>${esc(u.lastmod.slice(0, 10))}</lastmod>`
          : "";
      return `  <url><loc>${esc(origin + u.loc)}</loc>${lastmod}</url>`;
    })
    .join("\n")}\n</urlset>`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
