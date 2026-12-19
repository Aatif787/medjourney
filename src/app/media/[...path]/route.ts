import { publicClient } from "@/lib/public-client.server";

export const dynamic = "force-dynamic";

// Serves website images from the private "media" bucket (only website media lives there — never patient files).
export async function GET(
  _request: Request,
  context: { params: Promise<{ path: string[] }> },
) {
  const parts = (await context.params).path ?? [];
  const path = parts.join("/");
  if (!path || path.includes("..")) return new Response("Not found", { status: 404 });
  const sb = publicClient();
  if (!sb) return new Response("Not found", { status: 404 });
  const { data, error } = await sb.storage.from("media").download(path);
  if (error || !data) return new Response("Not found", { status: 404 });
  return new Response(data, {
    headers: {
      "Content-Type": data.type || "application/octet-stream",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
