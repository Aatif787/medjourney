import { createFileRoute } from "@tanstack/react-router";
import { db } from "@/lib/db.server";

function originOf(request: Request) {
  const url = new URL(request.url);
  const fwd = url.hostname === "localhost" ? request.headers.get("x-forwarded-host") : null;
  return fwd ? `https://${fwd}` : url.origin;
}
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Built on every request from published records only (drafts and future-scheduled posts excluded).
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = originOf(request);
        let rows: { kind: string; slug: string; updated_at: string }[];
        try {
          rows = (await db()`
            select 'h' as kind, slug, updated_at from hospitals where status = 'published'
            union all select 'd', slug, updated_at from doctors where status = 'published'
            union all select 't', slug, updated_at from treatments where status = 'published'
            union all select 'c', slug, updated_at from categories where kind = 'specialty'
            union all select 'p', slug, updated_at from posts
              where status = 'published' and published_at is not null and published_at <= now()`) as any;
        } catch {
          return new Response("Sitemap unavailable", { status: 503 });
        }
        const of = (k: string) => rows.filter((r) => r.kind === k);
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
          ...of("c").map((r) => ({
            loc: `/treatments/category/${r.slug}`,
            lastmod: r.updated_at,
          })),
          ...of("t").map((r) => ({ loc: `/treatments/${r.slug}`, lastmod: r.updated_at })),
          ...of("h").map((r) => ({ loc: `/hospitals/${r.slug}`, lastmod: r.updated_at })),
          ...of("d").map((r) => ({ loc: `/doctors/${r.slug}`, lastmod: r.updated_at })),
          ...of("p").map((r) => ({ loc: `/blog/${r.slug}`, lastmod: r.updated_at })),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map(
            (u) =>
              `  <url><loc>${esc(origin + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod.slice(0, 10)}</lastmod>` : ""}</url>`,
          )
          .join("\n")}\n</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
