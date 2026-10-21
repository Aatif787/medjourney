# MedJourney — Medical Travel & Healthcare Coordination Platform

MedJourney is a full-stack platform designed for medical travel coordination. It connects patients with accredited international hospitals, board-certified surgeons and specialists, and coordinates medical travel estimates and logistics.

The codebase is organized as a clean **Monorepo** with 100% separated `frontend/` and `backend/` directories.

---

## Architecture & Project Structure

```text
worldwise-health-connections/
├── frontend/                     # React 19 Client Application & CMS UI
│   ├── src/
│   │   ├── components/           # Site UI, Admin CMS, and Radix primitives
│   │   ├── routes/               # TanStack Router type-safe file routes
│   │   ├── lib/                  # API client, public functions, motion & theme
│   │   ├── hooks/                # Custom React hooks (e.g. mobile viewport)
│   │   ├── integrations/         # Client-side Supabase client & auth
│   │   └── styles.css            # Tailwind CSS tokens & 3D door styling
│   ├── public/                   # Static icons, brand images, robots.txt
│   ├── vite.config.ts            # Vite config with API proxy to port 5000
│   ├── package.json              # Frontend dependencies and scripts
│   └── .env                      # Frontend env (VITE_BACKEND_URL, VITE_SUPABASE_*)
│
├── backend/                      # Standalone Node.js / Express REST API Server
│   ├── src/
│   │   ├── config/               # Environment variable loader
│   │   ├── routes/               # REST routers (/api/home, /api/hospitals, etc.)
│   │   ├── services/             # Supabase client & Drizzle database service
│   │   ├── types/                # Database TypeScript interfaces
│   │   └── index.ts              # Express application entry point (Port 5000)
│   ├── drizzle/                  # Drizzle ORM schemas and SQL migrations
│   ├── supabase/                 # Supabase configuration & migrations
│   ├── drizzle.config.ts         # Drizzle Kit configuration
│   ├── package.json              # Backend dependencies (Express, CORS, Drizzle)
│   └── .env                      # Backend env (PORT, SUPABASE_*, DATABASE_URL)
│
└── package.json                  # Root monorepo orchestrator (concurrently)
```

---

## Technology Stack

### Frontend (`frontend/`)
- **Framework**: React 19 + TanStack Router (file-based routing) + TanStack Query
- **Styling**: Tailwind CSS v4 with bespoke typography (Lora & Source Sans 3) and Apple-style GPU-accelerated 3D door animations
- **UI Components**: Radix UI primitives with Lucide React icons
- **Dev & Build**: Vite 8 with built-in API proxy to backend server

### Backend (`backend/`)
- **Server**: Express.js REST API server with CORS and error handling
- **Database & Auth**: Supabase PostgreSQL with Row Level Security (RLS)
- **ORM & Migrations**: Drizzle ORM & Drizzle Kit
- **Features**: REST endpoints for treatments, hospitals, specialists, articles, patient enquiries, dynamic XML sitemap generation, and secure media storage proxying.

---

## Getting Started

### Prerequisites
- Node.js (v20+) or [Bun](https://bun.sh/) (v1.2+)

### Installation

From the root directory:
```bash
# Install root and workspace dependencies
npm run install:all
# or using bun
bun install
```

### Running Locally

To run both frontend and backend concurrently:
```bash
npm run dev
# or
bun run dev
```

This starts:
- **Frontend** at [http://localhost:8080](http://localhost:8080)
- **Backend API** at [http://localhost:5000](http://localhost:5000) (Health check: [http://localhost:5000/health](http://localhost:5000/health))

### Running Individually

You can also run either service on its own:
```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend
```

### Production Build

```bash
npm run build
```

---

## API Endpoints (`backend/`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Health check & service uptime |
| `GET` | `/api/settings` | Site-wide metadata, contact info, brand settings |
| `GET` | `/api/home` | Featured specialties, hospitals, doctors, and latest articles |
| `GET` | `/api/treatments` | Searchable procedure directory |
| `GET` | `/api/treatments/options` | Lightweight procedure names & IDs for select inputs |
| `GET` | `/api/treatments/:slug` | Detailed procedure view with associated doctors and clinics |
| `GET` | `/api/specialties/:slug` | Specialty category view |
| `GET` | `/api/hospitals` | Filterable hospital directory (by search, specialty, country) |
| `GET` | `/api/hospitals/:slug` | Full hospital profile with doctors and treatments |
| `GET` | `/api/doctors` | Specialist directory with credentials and language proficiency |
| `GET` | `/api/doctors/:slug` | Specialist biography, affiliated clinics, and procedures |
| `GET` | `/api/posts` | Medical journal articles and patient guides |
| `GET` | `/api/posts/:slug` | Single blog article |
| `POST` | `/api/enquiries` | Validated patient inquiry submission |
| `GET` | `/api/media/*` | Media proxy streaming images from Supabase storage |
| `GET` | `/sitemap.xml` | Dynamically generated SEO XML sitemap |
