import { Router } from "express";
import { isSupabaseConfigured, supabasePublic } from "../services/supabase.js";

export const mediaRouter = Router();

const SAFE_MEDIA_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

// GET /api/media/*
mediaRouter.get("/*", async (req, res, next) => {
  try {
    if (!isSupabaseConfigured) {
      res.status(404).send("Not found");
      return;
    }

    const params = req.params as Record<string, any>;
    const rawPath = params[0] || params["*"] || req.path.replace(/^\//, "") || "";
    let mediaPath: string;
    try {
      mediaPath = decodeURIComponent(rawPath);
    } catch {
      res.status(400).send("Invalid path");
      return;
    }

    if (
      !mediaPath ||
      mediaPath.includes("..") ||
      mediaPath.includes("\\") ||
      mediaPath.includes("\0") ||
      mediaPath.startsWith("/") ||
      mediaPath.toLowerCase().endsWith(".svg") ||
      mediaPath.toLowerCase().endsWith(".html")
    ) {
      res.status(404).send("Not found");
      return;
    }

    const { data, error } = await supabasePublic.storage.from("media").download(mediaPath);

    if (error || !data) {
      res.status(404).send("Not found");
      return;
    }

    const contentType = SAFE_MEDIA_TYPES.has(data.type) ? data.type : "application/octet-stream";
    const buffer = Buffer.from(await data.arrayBuffer());
    res.setHeader("Content-Type", contentType);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Content-Security-Policy", "default-src 'none'; sandbox");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.send(buffer);
  } catch (err) {
    next(err);
  }
});
