import { Router } from "express";
import { supabasePublic } from "../services/supabase.js";

export const mediaRouter = Router();

// GET /api/media/*
mediaRouter.get("/*", async (req, res, next) => {
  try {
    const params = req.params as Record<string, any>;
    const rawPath = params[0] || params["*"] || req.path.replace(/^\//, "") || "";
    const mediaPath = decodeURIComponent(rawPath);

    if (!mediaPath || mediaPath.includes("..")) {
      res.status(404).send("Not found");
      return;
    }

    const { data, error } = await supabasePublic.storage.from("media").download(mediaPath);

    if (error || !data) {
      res.status(404).send("Not found");
      return;
    }

    const buffer = Buffer.from(await data.arrayBuffer());
    res.setHeader("Content-Type", data.type || "application/octet-stream");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.send(buffer);
  } catch (err) {
    next(err);
  }
});
