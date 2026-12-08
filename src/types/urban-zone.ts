export type DataQualityStatus =
  | "verified"
  | "provisional"
  | "estimated"
  | "stale"
  | "unavailable";

export type InterventionType =
  | "NMT Pedestrian Plaza"
  | "Smart City NMT Corridor"
  | "Temple Precinct Pedestrianisation"
  | "EV Transit & Clean Corridor"
  | "Smart Road & Freight Control"
  | "Healthy Streets & Coastal NMT";

export type EvidenceTier = "high" | "moderate" | "emerging";

export type EthicalTheme =
  | "distributional_fairness"
  | "disability_accessibility"
  | "privacy_surveillance"
  | "affordability_livelihoods"
  | "public_participation"
  | "traffic_displacement"
  | "child_health_safety";

export interface SourceRecord {
  id: string;
  title: string;
  publisher: string;
  sourceType:
    | "official_city"
    | "government_agency"
    | "peer_reviewed"
    | "research_institute"
    | "international_org"
    | "open_data_api";
  publishedDate: string;
  accessedDate: string;
  url: string;
  reliabilityTier:
    | "primary_official"
    | "peer_reviewed"
    | "reputable_synthesis"
    | "live_api";
  relevantClaims: string[];
  citySlugs: string[];
}

export interface TimelineMilestone {
  date: string;
  title: string;
  detail: string;
  verified: boolean;
  sourceId: string;
}

export interface OutcomeIndicator {
  label: string;
  value: string;
  unit: string;
  comparisonBaseline: string;
  period: string;
  qualityStatus: DataQualityStatus;
  causalCaveat: string;
  sourceId: string;
}

export interface MonitoringStationPoint {
  id: string;
  name: string;
  stationType: "tnpcb_caaqms" | "cpcb_caaqms" | "model_grid_centroid";
  latitude: number;
  longitude: number;
  notes: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  code: string;
  city: string;
  country: string;
  region: string;
  policyName: string;
  interventionType: InterventionType;
  ethicalThemes: EthicalTheme[];
  evidenceTier: EvidenceTier;
  lastVerifiedDate: string;
  coordinates: {
    latitude: number;
    longitude: number;
    zoom: number;
    timezone: string;
  };
  monitoringPoints: MonitoringStationPoint[];
  conceptualZoneRadiusKm: number;
  boundaryDataNote: string;
  summary: string;
  whatImplemented: string;
  whereImplemented: string;
  timeline: TimelineMilestone[];
  intendedObjectives: string[];
  engineeringDesign: {
    accessRules: string;
    enforcementMechanism: string;
    exemptionsSummary: string;
    streetAndTransitDesign: string;
  };
  whoBenefits: string[];
  whoFacesBurdens: string[];
  accessibilityAndExemptions: string;
  publicParticipationAndGovernance: string;
  privacyAndEnforcement: string;
  outcomeIndicators: OutcomeIndicator[];
  evidenceLimitations: string[];
  ethicalAssessment: {
    strengths: string[];
    weaknesses: string[];
    tradeOffs: string[];
    lessons: string[];
  };
  sourceIds: string[];
}

export type TelemetryMetricKey =
  | "nitrogen_dioxide"
  | "pm2_5"
  | "pm10"
  | "ozone"
  | "european_aqi";

export interface TelemetryHourlyPoint {
  timestamp: string;
  label: string;
  nitrogen_dioxide: number | null;
  pm2_5: number | null;
  pm10: number | null;
  ozone: number | null;
  european_aqi: number | null;
}

export interface WeatherSnapshot {
  temperatureC: number | null;
  windSpeedKmh: number | null;
  relativeHumidityPct: number | null;
  observedAt: string | null;
  sourceName: string;
  qualityStatus: DataQualityStatus;
}

export interface OpenAqStationReading {
  locationId: number;
  locationName: string;
  parameter: string;
  value: number;
  unit: string;
  observedAt: string;
}

export interface CityTelemetry {
  citySlug: string;
  cityName: string;
  country: string;
  region: string;
  code: string;
  latitude: number;
  longitude: number;
  geographicScope: string;
  latest: {
    nitrogen_dioxide: number | null;
    pm2_5: number | null;
    pm10: number | null;
    ozone: number | null;
    european_aqi: number | null;
  };
  hourly: TelemetryHourlyPoint[];
  weather: WeatherSnapshot;
  openaqStations: OpenAqStationReading[];
  observedAt: string | null;
  retrievedAt: string;
  providerName: string;
  providerUrl: string;
  qualityStatus: DataQualityStatus;
  caveat: string;
}

export interface TelemetryResponse {
  cities: CityTelemetry[];
  range: "24h" | "72h" | "7d";
  retrievedAt: string;
  upstreamStatus: "live" | "partial" | "unavailable";
  openaqConfigured: boolean;
  supabaseSyncedCount: number;
  notice: string;
}

export interface EthicalDimension {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  summary: string;
  whatToEvaluate: string[];
  decisionQuestions: string[];
  evidenceToCollect: string[];
  failureModes: string[];
  engineeringSafeguards: string[];
  exampleIndicators: string[];
}

export interface AssessmentDimensionScore {
  dimensionId: string;
  score: number;
  confidence: "low" | "medium" | "high";
  note: string;
}

export interface EthicalAssessmentRecord {
  id: string;
  title: string;
  citySlug: string | "hypothetical";
  policyContext: string;
  assessorLabel: string;
  scores: AssessmentDimensionScore[];
  overallAverage: number;
  createdAt: string;
  storageMode: "supabase" | "local";
}

export interface AiCitation {
  sourceId: string;
  title: string;
  publisher: string;
  url: string;
  publishedDate: string;
}

export interface AiChatResponse {
  answer: string;
  citations: AiCitation[];
  retrievedContextCount: number;
  provider: string;
  model: string;
  configured: boolean;
  notice: string;
}
