import { publicClient } from "@/lib/public-client.server";

export const dynamic = "force-dynamic";

const SAFE_MEDIA_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

// Serves website images from the private "media" bucket (only website media lives there — never patient files).
export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const parts = (await context.params).path ?? [];
  const path = parts.join("/");
  if (
    !path ||
    path.includes("..") ||
    path.includes("\\") ||
    path.includes("\0") ||
    path.startsWith("/") ||
    path.toLowerCase().endsWith(".svg") ||
    path.toLowerCase().endsWith(".html")
  ) {
    return new Response("Not found", { status: 404 });
  }
  const sb = publicClient();
  if (!sb) return new Response("Not found", { status: 404 });
  const { data, error } = await sb.storage.from("media").download(path);
  if (error || !data) return new Response("Not found", { status: 404 });
  const contentType = SAFE_MEDIA_TYPES.has(data.type) ? data.type : "application/octet-stream";
  return new Response(data, {
    headers: {
      "Content-Type": contentType,
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
