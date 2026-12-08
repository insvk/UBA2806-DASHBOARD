-- =============================================================================
-- UBA2806 Capstone: Ethical Engineering of Car-Free & Low-Emission Urban Zones
-- Tamil Nadu Edition — Supabase PostgreSQL Schema & Row-Level Security
-- Safe to re-run (idempotent)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Cities (Tamil Nadu Urban Corporations)
CREATE TABLE IF NOT EXISTS public.cities (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  country TEXT NOT NULL,
  region TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude DOUBLE PRECISION NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  timezone TEXT NOT NULL,
  population_approx INTEGER CHECK (population_approx > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Data Sources (Editable Source Registry)
CREATE TABLE IF NOT EXISTS public.data_sources (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  publisher TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN ('official_city', 'government_agency', 'peer_reviewed', 'research_institute', 'international_org', 'open_data_api')),
  published_date TEXT,
  accessed_date TEXT NOT NULL,
  url TEXT NOT NULL,
  reliability_tier TEXT NOT NULL CHECK (reliability_tier IN ('primary_official', 'peer_reviewed', 'reputable_synthesis', 'live_api')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Case Studies
CREATE TABLE IF NOT EXISTS public.case_studies (
  id TEXT PRIMARY KEY,
  city_id TEXT NOT NULL REFERENCES public.cities(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  policy_name TEXT NOT NULL,
  intervention_type TEXT NOT NULL CHECK (intervention_type IN ('NMT Pedestrian Plaza', 'Smart City NMT Corridor', 'Temple Precinct Pedestrianisation', 'EV Transit & Clean Corridor', 'Smart Road & Freight Control', 'Healthy Streets & Coastal NMT')),
  summary TEXT NOT NULL,
  what_implemented TEXT NOT NULL,
  where_implemented TEXT NOT NULL,
  evidence_tier TEXT NOT NULL CHECK (evidence_tier IN ('high', 'moderate', 'emerging')),
  last_verified_date DATE NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.case_studies
  ADD COLUMN IF NOT EXISTS metadata JSONB NOT NULL DEFAULT '{}'::jsonb;

-- Allow updated Tamil Nadu intervention types if migrating an earlier table
ALTER TABLE public.case_studies DROP CONSTRAINT IF EXISTS case_studies_intervention_type_check;
ALTER TABLE public.case_studies
  ADD CONSTRAINT case_studies_intervention_type_check
  CHECK (intervention_type IN (
    'NMT Pedestrian Plaza',
    'Smart City NMT Corridor',
    'Temple Precinct Pedestrianisation',
    'EV Transit & Clean Corridor',
    'Smart Road & Freight Control',
    'Healthy Streets & Coastal NMT',
    'ULEZ', 'LEZ', 'Car-Free Zone', 'Superblock', 'Circulation Plan', 'Pedestrianisation'
  ));

-- 4. Policies & Rules
CREATE TABLE IF NOT EXISTS public.policies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_study_id TEXT NOT NULL REFERENCES public.case_studies(id) ON DELETE CASCADE,
  access_rules TEXT NOT NULL,
  exemptions_summary TEXT NOT NULL,
  enforcement_mechanism TEXT NOT NULL,
  privacy_considerations TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Indicators
CREATE TABLE IF NOT EXISTS public.indicators (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('air_quality', 'weather', 'mobility', 'policy', 'health')),
  unit TEXT NOT NULL,
  definition TEXT NOT NULL,
  who_guideline_value DOUBLE PRECISION,
  who_averaging_period TEXT
);

-- 6. Indicator Observations (Real-time Cloud Telemetry Log)
CREATE TABLE IF NOT EXISTS public.indicator_observations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city_id TEXT NOT NULL REFERENCES public.cities(id) ON DELETE CASCADE,
  indicator_id TEXT NOT NULL REFERENCES public.indicators(id) ON DELETE CASCADE,
  value DOUBLE PRECISION,
  unit TEXT NOT NULL,
  geographic_scope TEXT NOT NULL,
  observed_at TIMESTAMPTZ NOT NULL,
  retrieved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  source_id TEXT REFERENCES public.data_sources(id) ON DELETE SET NULL,
  quality_status TEXT NOT NULL CHECK (quality_status IN ('verified', 'provisional', 'estimated', 'sample', 'stale', 'unavailable')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_observations_city_observed
  ON public.indicator_observations (city_id, observed_at DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_observations_unique_reading
  ON public.indicator_observations (city_id, indicator_id, observed_at);

-- 7. Source Claims
CREATE TABLE IF NOT EXISTS public.source_claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  case_study_id TEXT REFERENCES public.case_studies(id) ON DELETE CASCADE,
  source_id TEXT NOT NULL REFERENCES public.data_sources(id) ON DELETE CASCADE,
  claim_text TEXT NOT NULL,
  metric_context TEXT,
  caveat TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Ethical Assessments (User-operated Worksheets)
CREATE TABLE IF NOT EXISTS public.ethical_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 3 AND 160),
  city_id TEXT REFERENCES public.cities(id) ON DELETE SET NULL,
  policy_context TEXT NOT NULL CHECK (char_length(policy_context) <= 1000),
  assessor_label TEXT NOT NULL DEFAULT 'Anonymous Researcher',
  overall_average NUMERIC(3,2) CHECK (overall_average BETWEEN 1.00 AND 5.00),
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Assessment Scores (Per 10 Ethical Dimensions)
CREATE TABLE IF NOT EXISTS public.assessment_scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id UUID NOT NULL REFERENCES public.ethical_assessments(id) ON DELETE CASCADE,
  dimension_id TEXT NOT NULL,
  score SMALLINT NOT NULL CHECK (score BETWEEN 1 AND 5),
  confidence TEXT NOT NULL DEFAULT 'medium' CHECK (confidence IN ('low', 'medium', 'high')),
  UNIQUE (assessment_id, dimension_id)
);

-- 10. Assessment Notes
CREATE TABLE IF NOT EXISTS public.assessment_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id UUID NOT NULL REFERENCES public.ethical_assessments(id) ON DELETE CASCADE,
  dimension_id TEXT NOT NULL,
  note TEXT NOT NULL CHECK (char_length(note) <= 2000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Saved Comparisons
CREATE TABLE IF NOT EXISTS public.saved_comparisons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 2 AND 120),
  city_ids TEXT[] NOT NULL CHECK (array_length(city_ids, 1) BETWEEN 2 AND 6),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. AI Conversations (Service Role Persistence)
CREATE TABLE IF NOT EXISTS public.ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key TEXT NOT NULL,
  user_prompt TEXT NOT NULL CHECK (char_length(user_prompt) <= 2000),
  assistant_response TEXT NOT NULL,
  cited_source_ids TEXT[] NOT NULL DEFAULT '{}',
  provider TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Issue / Correction Reports
CREATE TABLE IF NOT EXISTS public.issue_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  target_section TEXT NOT NULL CHECK (char_length(target_section) BETWEEN 2 AND 120),
  issue_type TEXT NOT NULL CHECK (issue_type IN ('data_correction', 'missing_citation', 'accessibility_bug', 'ethical_gap', 'other')),
  description TEXT NOT NULL CHECK (char_length(description) BETWEEN 10 AND 2000),
  suggested_source_url TEXT,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  actor TEXT NOT NULL DEFAULT 'system',
  details JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =============================================================================
-- Row-Level Security (RLS) Policies — Least Privilege Public Research Access
-- =============================================================================
ALTER TABLE public.cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.indicators ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.indicator_observations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.source_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ethical_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_comparisons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.issue_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read cities" ON public.cities;
CREATE POLICY "Public read cities" ON public.cities FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read data_sources" ON public.data_sources;
CREATE POLICY "Public read data_sources" ON public.data_sources FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read case_studies" ON public.case_studies;
CREATE POLICY "Public read case_studies" ON public.case_studies FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read policies" ON public.policies;
CREATE POLICY "Public read policies" ON public.policies FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read indicators" ON public.indicators;
CREATE POLICY "Public read indicators" ON public.indicators FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read observations" ON public.indicator_observations;
CREATE POLICY "Public read observations" ON public.indicator_observations FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public read source_claims" ON public.source_claims;
CREATE POLICY "Public read source_claims" ON public.source_claims FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public read public assessments" ON public.ethical_assessments;
CREATE POLICY "Public read public assessments" ON public.ethical_assessments FOR SELECT USING (is_public = true);
DROP POLICY IF EXISTS "Public insert assessments" ON public.ethical_assessments;
CREATE POLICY "Public insert assessments" ON public.ethical_assessments FOR INSERT WITH CHECK (char_length(title) >= 3);
DROP POLICY IF EXISTS "Public read assessment_scores" ON public.assessment_scores;
CREATE POLICY "Public read assessment_scores" ON public.assessment_scores FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public insert assessment_scores" ON public.assessment_scores;
CREATE POLICY "Public insert assessment_scores" ON public.assessment_scores FOR INSERT WITH CHECK (score BETWEEN 1 AND 5);
DROP POLICY IF EXISTS "Public read assessment_notes" ON public.assessment_notes;
CREATE POLICY "Public read assessment_notes" ON public.assessment_notes FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public insert assessment_notes" ON public.assessment_notes;
CREATE POLICY "Public insert assessment_notes" ON public.assessment_notes FOR INSERT WITH CHECK (char_length(note) <= 2000);

DROP POLICY IF EXISTS "Public read saved_comparisons" ON public.saved_comparisons;
CREATE POLICY "Public read saved_comparisons" ON public.saved_comparisons FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public insert saved_comparisons" ON public.saved_comparisons;
CREATE POLICY "Public insert saved_comparisons" ON public.saved_comparisons FOR INSERT WITH CHECK (array_length(city_ids, 1) BETWEEN 2 AND 6);

DROP POLICY IF EXISTS "Public insert issue_reports" ON public.issue_reports;
CREATE POLICY "Public insert issue_reports" ON public.issue_reports FOR INSERT WITH CHECK (char_length(description) >= 10);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'indicator_observations'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.indicator_observations;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'ethical_assessments'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.ethical_assessments;
  END IF;
END $$;
