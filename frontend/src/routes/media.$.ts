import { createFileRoute } from "@tanstack/react-router";

const BACKEND_URL =
  process.env.VITE_BACKEND_URL ||
  process.env.BACKEND_URL ||
  "http://localhost:5000";

// Proxies website images through the backend media handler
export const Route = createFileRoute("/media/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = params._splat ?? "";
        if (!path || path.includes("..")) return new Response("Not found", { status: 404 });
        try {
          const res = await fetch(`${BACKEND_URL}/api/media/${encodeURIComponent(path)}`);
          if (!res.ok) return new Response("Not found", { status: 404 });
          const blob = await res.blob();
          return new Response(blob, {
            headers: {
              "Content-Type": res.headers.get("Content-Type") || "application/octet-stream",
              "Cache-Control": res.headers.get("Cache-Control") || "public, max-age=86400",
            },
          });
        } catch (e) {
          console.error("Media fetch error from backend:", e);
          return new Response("Media unavailable", { status: 502 });
        }
      },
    },
  },
});
