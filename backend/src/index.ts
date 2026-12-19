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
app.disable("x-powered-by");

// Allowed CORS origins
const devOrigins =
  ENV.NODE_ENV === "production"
    ? []
    : [
        "http://localhost:8080",
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:8080",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
      ];

const allowedOrigins = new Set([ENV.FRONTEND_URL, ENV.SITE_URL, ...ENV.ALLOWED_ORIGINS, ...devOrigins].filter(Boolean));

app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server requests with no Origin header or explicitly allowed origins
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));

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
  const status = typeof err?.status === "number" && err.status >= 400 && err.status < 600 ? err.status : 500;
  res.status(status).json({
    error: status >= 500 ? "Internal server error" : err.message || "Request failed",
  });
});

const server = app.listen(ENV.PORT, () => {
  console.log(`MedJourney Backend running on http://localhost:${ENV.PORT}`);
});

export default app;
