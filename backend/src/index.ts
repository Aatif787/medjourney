import express, { type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import { ENV } from "./config/env.js";
import { settingsRouter } from "./routes/settings.js";
import { homeRouter } from "./routes/home.js";
import { treatmentsRouter, specialtiesRouter } from "./routes/treatments.js";
import { hospitalsRouter } from "./routes/hospitals.js";
import { doctorsRouter } from "./routes/doctors.js";
import { postsRouter } from "./routes/posts.js";
import { enquiriesRouter } from "./routes/enquiries.js";
import { mediaRouter } from "./routes/media.js";
import { sitemapRouter } from "./routes/sitemap.js";

const app = express();

// Allowed CORS origins
const allowedOrigins = [
  ENV.FRONTEND_URL,
  "http://localhost:8080",
  "http://localhost:3000",
  "http://localhost:5173",
  "http://127.0.0.1:8080",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:5173",
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, curl, SSR) or if included in allowed list
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, true); // Permissive for local dev
      }
    },
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "medjourney-backend",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Mount API routes
app.use("/api/settings", settingsRouter);
app.use("/api/home", homeRouter);
app.use("/api/treatments", treatmentsRouter);
app.use("/api/specialties", specialtiesRouter);
app.use("/api/hospitals", hospitalsRouter);
app.use("/api/doctors", doctorsRouter);
app.use("/api/posts", postsRouter);
app.use("/api/enquiries", enquiriesRouter);
app.use("/api/media", mediaRouter);
app.use(["/sitemap.xml", "/api/sitemap.xml"], sitemapRouter);

// 404 handler for API routes
app.use("/api/*", (_req: Request, res: Response) => {
  res.status(404).json({ error: "API route not found" });
});

// Centralized error handling
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[Backend Error]", err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || "Internal server error",
  });
});

const server = app.listen(ENV.PORT, () => {
  console.log(`🚀 MedJourney Backend running on http://localhost:${ENV.PORT}`);
  console.log(`📡 Connected to Supabase at ${ENV.SUPABASE_URL}`);
});

export default app;
