# UBA2806 UrbanZone — Tamil Nadu Ethical Car-Free & NMT Urban Zones

A full-stack, research-grade capstone web platform investigating how Tamil Nadu cities can engineer pedestrian plazas, Non-Motorised Transport (NMT) corridors, and electric transit zones in ways that reduce environmental harm while protecting equity, vendor livelihoods, accessibility, privacy, and democratic participation.

Designed for **100% Free-Tier Cloud Deployment** on **Vercel + Supabase + GitHub**, powered by **100% live cloud telemetry** (Open-Meteo Copernicus CAMS Global, Open-Meteo Weather, optional OpenAQ v3 CPCB/TNPCB CAAQMS, and Supabase Realtime observation sync — **zero static fallback numbers**).

---

## Key Capabilities

- **Template-Matched Command Dashboard (`/`)**: KPI cards with sparklines, live air quality trend charts benchmarked against WHO 2021 & India CPCB NAAQS, service health ring, 6-city Tamil Nadu monitor grid, and cross-city pollutant benchmark.
- **Live Urban Sustainability Dashboard & Map (`/live`)**: City selector (**Chennai, Coimbatore, Madurai, Tiruchirappalli, Salem, Thoothukudi**), time horizon (`24h`, `72h`, `7d`), pollutant switching (`NO₂`, `PM2.5`, `PM10`, `O₃`, `European AQI`), meteorological dispersion context, interactive **Leaflet + OpenStreetMap** map with accessible table alternative, optional live OpenAQ v3 CPCB/TNPCB station cards, and automatic Supabase `indicator_observations` upsert.
- **Verified Tamil Nadu Case Studies (`/case-studies` & `/case-studies/[slug]`)**: Searchable, multi-facet filterable library covering Chennai (T. Nagar Pondy Bazaar & CUMTA/MTC E-Bus), Coimbatore (Race Course Model Road), Madurai (Meenakshi Temple Precinct), Tiruchirappalli (Smart Corridors & BDU CAAQMS), Salem (Model Smart Roads), and Thoothukudi (Healthy Streets) with clickable primary citations.
- **Side-by-Side Comparison (`/compare`)**: Multi-city comparison across access rules, enforcement, who benefits, who faces burdens, disability exemptions, privacy, and causal caveats.
- **Learn: The Challenge (`/learn`)**: Typology matrix, 8-stage Engineering Lifecycle, 10-step Ethical Decision-Making Sequence, and searchable glossary (NMT, CPCB NAAQS, TNPCB CAAQMS, CUMTA).
- **10-Dimension Ethical Engineering Framework (`/framework`)**: Interactive rubric explorer and user-operated **Assessment Worksheet** with 1–5 scoring, confidence levels, notes, cloud/local persistence, CSV export, and printable PDF layout.
- **Grounded AI Research Assistant (`/ai`)**: Server-side RAG pipeline (`/api/ai`) retrieving verified Tamil Nadu case-study passages and citing only matching sources from `SOURCE_REGISTRY`, with rate limiting, input validation, and graceful unconfigured mode.
- **Methodology, Source Registry & Issue Reporting (`/methodology`)**, **API & Cloud Status (`/status`)**, and **About (`/about`)**.

---

## Local Development Setup

### Prerequisites
- **Node.js** 20+
- **npm** 10+

### Steps
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your Supabase / Gemini / OpenAQ keys (live Open-Meteo telemetry works keyless out of the box):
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

### 2. AI & Ground Station Keys (Optional Free Tier)
- **Gemini AI**: Free key at [Google AI Studio](https://aistudio.google.com/apikey) (`GEMINI_API_KEY`).
- **OpenAQ v3 (CPCB / TNPCB Physical Stations)**: Free key at [explore.openaq.org/register](https://explore.openaq.org/register) (`OPENAQ_API_KEY`).
- Never prefix private keys with `NEXT_PUBLIC_`.

### 3. Vercel (Free Tier Hosting)
1. Click **Deploy with Vercel** above or import `insvk/UBA2806-DASHBOARD` in [vercel.com](https://vercel.com) (Hobby Free Tier).
2. Add environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (Server-side only)
   - `GEMINI_API_KEY` (Server-side only)
   - `OPENAQ_API_KEY` (Optional)
3. Deploy!

---

## API & Data Provenance Notes

- **Open-Meteo Air Quality & Weather APIs**: Keyless real-time access to Copernicus CAMS Global surface-grid (~10 m) hourly `NO₂`, `PM2.5`, `PM10`, `O₃`, and `european_aqi` for Tamil Nadu coordinates, plus temperature, wind speed, and relative humidity. If upstream is unreachable, readings are honestly marked `unavailable` (`null`) — **no static fallback numbers are substituted**.
- **OpenAQ v3 API**: Optional server-side `OPENAQ_API_KEY` streams live physical **CPCB / TNPCB CAAQMS** ground stations across Tamil Nadu.
- **Disclaimer**: Educational capstone decision-support resource—not an official city monitoring authority, legal compliance tool, or medical guidance system.
