# UBA2806 UrbanZone — Ethical Engineering of Car-Free & Low-Emission Urban Zones

A full-stack, research-grade capstone web platform investigating how cities can engineer car-free zones, pedestrian-priority streets, low-emission zones (LEZ), and ultra-low-emission zones (ULEZ) in ways that reduce environmental harm while protecting equity, accessibility, livelihoods, privacy, and democratic participation.

Designed for **100% Free-Tier Cloud Deployment** on **Vercel + Supabase + GitHub**, with keyless **Open-Meteo Copernicus CAMS** telemetry and optional **Google Gemini / OpenAI** grounded RAG synthesis.

---

## Key Capabilities

- **Template-Matched Command Dashboard (`/`)**: KPI cards with sparklines, live air quality trend charts, service health ring, 6-city monitor grid, and cross-city pollutant benchmark.
- **Live Urban Sustainability Dashboard (`/live`)**: City selector (London, Madrid, Barcelona, Oslo, Ghent, Paris), time horizon (`24h`, `72h`, `7d`), pollutant switching (`NO₂`, `PM2.5`, `PM10`, `O₃`, `European AQI`), meteorological dispersion context (temperature, wind, humidity), interactive **Leaflet + OpenStreetMap** map with accessible table alternative, and explicit data-quality provenance (`provisional` live vs `sample` fallback).
- **Verified Case Studies (`/case-studies` & `/case-studies/[slug]`)**: Searchable, multi-facet filterable library covering London ULEZ, Madrid 360, Barcelona Superblocks, Oslo *Bilfritt byliv*, Ghent *Circulatieplan*, and Paris *Rue aux Écoles* / ZFE-m across all 14 analytical dimensions with clickable primary citations.
- **Side-by-Side Comparison (`/compare`)**: Multi-city comparison across access rules, enforcement, who benefits, who faces burdens, disability exemptions, privacy, and causal caveats.
- **Learn: The Challenge (`/learn`)**: Typology matrix, 8-stage Engineering Lifecycle, 10-step Ethical Decision-Making Sequence, and searchable glossary.
- **10-Dimension Ethical Engineering Framework (`/framework`)**: Interactive rubric explorer and user-operated **Assessment Worksheet** with 1–5 scoring, confidence levels, notes, cloud/local persistence, CSV export, and printable PDF layout.
- **Grounded AI Research Assistant (`/ai`)**: Server-side RAG pipeline (`/api/ai`) retrieving verified case-study passages and citing only matching sources from `SOURCE_REGISTRY`, with rate limiting, input validation, and graceful unconfigured mode.
- **Methodology, Source Registry & Issue Reporting (`/methodology`)**, **API & Cloud Status (`/status`)**, and **About (`/about`)**.

---

## Project Structure

```text
├── .github/workflows/ci.yml        # GitHub Actions CI (typecheck, lint, test, build)
├── supabase/
│   ├── migrations/001_initial_schema.sql  # 14-table schema + RLS + Realtime
│   └── seed.sql                    # Cities and indicator definitions
├── src/
│   ├── app/                        # Next.js App Router pages & /api/* serverless routes
│   ├── components/                 # AppShell, KpiCard, PageHeader, Map, TelemetryProvider
│   ├── data/                       # Verified case studies, source registry, 10-dimension rubric
│   ├── lib/                        # Telemetry fetcher, RAG retrieval, Supabase client, rate limit
│   └── types/                      # TypeScript domain contracts
├── .env.example                    # Placeholder environment configuration
└── vercel.json                     # Vercel security headers & runtime settings
```

---

## Local Development Setup

### Prerequisites
- **Node.js** 20+ (tested on Node v26.8.1)
- **npm** 10+

### Steps
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` (optional — the app runs immediately without any keys using keyless Open-Meteo telemetry and local browser persistence):
   ```bash
   cp .env.example .env.local
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

### Verification Commands
```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint Next.js rules
npm test            # Vitest unit & provenance integrity tests
npm run build       # Production Next.js build
```

---

## 100% Free-Tier Cloud Deployment Guide (GitHub + Supabase + Vercel)

Repository: `https://github.com/insvk/UBA2806-DASHBOARD`

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Finsvk%2FUBA2806-DASHBOARD&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY,SUPABASE_SERVICE_ROLE_KEY,GEMINI_API_KEY&project-name=uba2806-dashboard&repository-name=UBA2806-DASHBOARD)

### 1. Supabase (Free Tier Database & Realtime)
1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in Supabase and run (both scripts are idempotent and safe to re-run):
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/seed.sql`
3. Copy your **Project URL**, **anon public key**, and **service_role key** from **Project Settings → API**.

### 2. AI Research Key (Optional Free Tier)
- Create a free API key at [Google AI Studio](https://aistudio.google.com/apikey) for `GEMINI_API_KEY` (default model: `gemini-2.5-flash`), or use an OpenAI-compatible key (`OPENAI_API_KEY`).
- Never prefix private keys with `NEXT_PUBLIC_`.

### 3. Vercel (Free Tier Hosting)
1. Click **Deploy with Vercel** above or import `insvk/UBA2806-DASHBOARD` in [vercel.com](https://vercel.com) (Hobby Free Tier).
2. Add environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (Server-side only)
   - `GEMINI_API_KEY` (Server-side only)
   - `OPENAQ_API_KEY` (Optional)
3. Deploy! Vercel automatically builds Next.js and exposes `/api/telemetry`, `/api/ai`, `/api/assessments`, `/api/issues`, and `/api/health`.

---

## API & Data Provenance Notes

- **Open-Meteo Air Quality & Weather APIs**: Keyless educational/non-commercial access to Copernicus CAMS surface-grid (~10 m) hourly `NO₂`, `PM2.5`, `PM10`, `O₃`, and `european_aqi`, plus temperature, wind speed, and relative humidity. Marked `provisional` (urban background grid, not kerbside sensors). If upstream is unreachable, a deterministic `sample` fallback is displayed with explicit warning banners.
- **OpenAQ v3 API**: Supported via server-side `OPENAQ_API_KEY` when provided.
- **Disclaimer**: Educational capstone decision-support resource—not an official city monitoring authority, legal compliance tool, or medical guidance system.
