import { Router } from "express";
import { supabasePublic, must } from "../services/supabase.js";

export const settingsRouter = Router();

settingsRouter.get("/", async (_req, res, next) => {
  try {
    const data = must(
      await supabasePublic.from("site_settings").select("*").eq("id", 1).maybeSingle(),
    );
    res.json(data);
  } catch (err) {
    next(err);
  }
});
