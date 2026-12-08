-- =============================================================================
-- UBA2806 Seed Data for Supabase (Cities, Indicators, Data Sources, Case Studies)
-- Safe to re-run (uses ON CONFLICT DO NOTHING)
-- =============================================================================

INSERT INTO public.cities (id, slug, name, country, region, latitude, longitude, timezone, population_approx)
VALUES
  ('london', 'london', 'London', 'United Kingdom', 'Western Europe', 51.5074, -0.1278, 'Europe/London', 8900000),
  ('madrid', 'madrid', 'Madrid', 'Spain', 'Southern Europe', 40.4168, -3.7038, 'Europe/Madrid', 3330000),
  ('barcelona', 'barcelona', 'Barcelona', 'Spain', 'Southern Europe', 41.3874, 2.1686, 'Europe/Madrid', 1660000),
  ('oslo', 'oslo', 'Oslo', 'Norway', 'Northern Europe', 59.9139, 10.7522, 'Europe/Oslo', 717000),
  ('ghent', 'ghent', 'Ghent', 'Belgium', 'Western Europe', 51.0543, 3.7174, 'Europe/Brussels', 269000),
  ('paris', 'paris', 'Paris', 'France', 'Western Europe', 48.8566, 2.3522, 'Europe/Paris', 2100000)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.indicators (id, name, category, unit, definition, who_guideline_value, who_averaging_period)
VALUES
  ('nitrogen_dioxide', 'Nitrogen Dioxide (NO₂)', 'air_quality', 'µg/m³', 'Traffic-linked gaseous pollutant measured near surface (~10m model or roadside station). Major contributor to respiratory inflammation.', 25, '24-hour mean (WHO 2021; annual guideline is 10 µg/m³)'),
  ('pm2_5', 'Fine Particulate Matter (PM2.5)', 'air_quality', 'µg/m³', 'Inhalable airborne particles ≤ 2.5 micrometres from exhaust, brake/tyre wear, heating, and secondary aerosols.', 15, '24-hour mean (WHO 2021; annual guideline is 5 µg/m³)'),
  ('pm10', 'Coarse Particulate Matter (PM10)', 'air_quality', 'µg/m³', 'Airborne particles ≤ 10 micrometres including road dust, tyre/brake abrasion, and construction particulates.', 45, '24-hour mean (WHO 2021; annual guideline is 15 µg/m³)'),
  ('ozone', 'Ground-Level Ozone (O₃)', 'air_quality', 'µg/m³', 'Secondary pollutant formed by photochemical reactions of NOx and VOCs in sunlight; can rise locally when NO titration drops.', 100, '8-hour daily max (WHO 2021)'),
  ('european_aqi', 'European Air Quality Index (EAQI)', 'air_quality', 'index', 'Composite EU index (0–100+ scale in CAMS) reflecting overall ambient air pollution burden.', NULL, 'Hourly modelled index')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.data_sources (id, title, publisher, source_type, published_date, accessed_date, url, reliability_tier, notes)
VALUES
  ('tfl-ulez-2023-2024', 'London-wide Ultra Low Emission Zone (ULEZ) Six-Month & One-Year Evaluation Reports', 'Transport for London (TfL) & Greater London Authority (GLA)', 'official_city', '2024-07', '2026-12-08', 'https://tfl.gov.uk/modes/driving/ultra-low-emission-zone', 'primary_official', 'Primary UK city transport evaluation'),
  ('gla-ulez-inner-2022', 'Inner London Ultra Low Emission Zone Expansion — First Year Report', 'Greater London Authority (GLA)', 'official_city', '2023-02', '2026-12-08', 'https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/pollution-and-air-quality/ultra-low-emission-zone-ulez', 'primary_official', 'Inner expansion evaluation'),
  ('isglobal-superblocks-2019', 'Health Impact Assessment of Barcelona Superblocks (Environment International)', 'Barcelona Institute for Global Health (ISGlobal)', 'peer_reviewed', '2019-09', '2026-12-08', 'https://www.isglobal.org/en/-/el-despliegue-de-las-supermanzanas-en-barcelona-evitaria-casi-700-muertes-prematuras-cada-ano', 'peer_reviewed', 'HIA modelling 503 superblocks'),
  ('bcn-superilles-official', 'Barcelona Superblocks (Superilles) & Green Axes Urban Transformation Programme', 'Ajuntament de Barcelona', 'official_city', '2023-05', '2026-12-08', 'https://ajuntament.barcelona.cat/superilles/en/', 'primary_official', 'Official city superblocks portal'),
  ('bcnuej-gentrification', 'Green Gentrification and Equity Risks in Barcelona Urban Greening & Superblocks', 'Barcelona Lab for Urban Environmental Justice and Sustainability (BCNUEJ)', 'research_institute', '2022-06', '2026-12-08', 'https://www.bcnuej.org/', 'peer_reviewed', 'Equity and displacement critique'),
  ('oslo-bilfritt-byliv', 'Car-Free Livability Programme (Bilfritt byliv) Evaluation & Street Space Reallocation', 'City of Oslo (Oslo Kommune)', 'official_city', '2020-03', '2026-12-08', 'https://www.oslo.kommune.no/english/politics-and-administration/projects/car-free-livability-programme/', 'primary_official', 'Ring 1 curb space reallocation'),
  ('ghent-circulation-plan', 'Ghent Circulation Plan (Circulatieplan) Mobility & Sector Access Evaluation', 'City of Ghent (Stad Gent) & Transport & Mobility Leuven (TML)', 'official_city', '2019-04', '2026-12-08', 'https://stad.gent/en/mobility-ghent/circulation-plan', 'primary_official', '6-sector circulation evaluation'),
  ('madrid-360-official', 'Madrid 360 Environmental Sustainability Strategy & Low Emission Zones (ZBEDEP)', 'Ayuntamiento de Madrid', 'official_city', '2024-01', '2026-12-08', 'https://www.madrid360.es/', 'primary_official', 'Madrid 360 & DGT phased LEZ'),
  ('paris-rue-ecoles-airparif', 'Paris Rue aux Écoles, ZFE-m & Airparif School Air Quality Monitoring Campaign', 'Ville de Paris & Airparif', 'official_city', '2023-10', '2026-12-08', 'https://www.airparif.fr/', 'primary_official', '44-school NO2 gradient study'),
  ('who-aqg-2021', 'WHO Global Air Quality Guidelines (2021)', 'World Health Organization (WHO)', 'international_org', '2021-09-22', '2026-12-08', 'https://www.who.int/publications/i/item/9789240034228', 'primary_official', 'Global health benchmark thresholds'),
  ('open-meteo-aq-api', 'Open-Meteo Air Quality & Weather API (Copernicus CAMS)', 'Open-Meteo / ECMWF CAMS', 'open_data_api', '2026-12', '2026-12-08', 'https://open-meteo.com/en/docs/air-quality-api', 'live_api', 'Keyless hourly surface air quality'),
  ('openaq-v3-api', 'OpenAQ v3 Global Ground-Level Air Quality Station Network API', 'OpenAQ', 'open_data_api', '2026-12', '2026-12-08', 'https://docs.openaq.org/', 'live_api', 'Optional physical station network')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.case_studies (id, city_id, slug, policy_name, intervention_type, summary, what_implemented, where_implemented, evidence_tier, last_verified_date)
VALUES
  ('london-ulez', 'london', 'london', 'London Ultra Low Emission Zone (ULEZ)', 'ULEZ', '24/7 emissions-standard cordon requiring Euro 4 petrol and Euro 6 diesel compliance or £12.50 daily charge across Greater London.', 'Daily charge on non-compliant vehicles paired with scrappage grants and bus electrification.', 'Central London (2019), Inner London (2021), All 32 London Boroughs (2023).', 'high', '2026-12-08'),
  ('madrid-360', 'madrid', 'madrid', 'Madrid Central / Madrid 360 Low-Emission Strategy', 'LEZ', 'Phased DGT environmental-label restrictions across Centro, Plaza Elíptica, M-30, and citywide alongside EMT bus electrification.', 'Progressive bans on unlabelled Category A non-resident vehicles with municipal fleet upgrades.', 'Distrito Centro, Plaza Elíptica, M-30 ring, and Madrid municipality.', 'high', '2026-12-08'),
  ('barcelona-superblocks', 'barcelona', 'barcelona', 'Barcelona Superblocks (Superilles) & Eixample Green Axes', 'Superblock', 'Physical street-grid redesign clustering 3x3 blocks into 10 km/h pedestrian-priority interiors.', 'Looping traffic geometry, planters, bollards, play areas, and green cooling corridors.', 'Poblenou, Sant Antoni, Horta, and Eixample Green Axes.', 'high', '2026-12-08'),
  ('oslo-car-free', 'oslo', 'oslo', 'Oslo Car-Free Livability Programme (Bilfritt byliv)', 'Car-Free Zone', 'Systematic removal of ~760-800 central on-street parking bays while preserving disabled HC parking and emergency access.', 'Curb-space reallocation to seating, playgrounds, winter-cleared cycleways, and transit.', 'Central Oslo inside Ring 1 (~1.9 km²).', 'moderate', '2026-12-08'),
  ('ghent-circulation-plan', 'ghent', 'ghent', 'Ghent Circulation Plan (Circulatieplan)', 'Circulation Plan', 'Divided historic inner city into six traffic sectors around a pedestrian core to eliminate cut-through traffic.', 'Physical modal filters (knips) and selective ANPR bus/tram gates paired with R40 ring routing.', 'Historic inner city of Ghent inside the R40 ring road.', 'high', '2026-12-08'),
  ('paris-zfe-pedestrian', 'paris', 'paris', 'Paris Pedestrianisation, Rue aux Écoles & ZFE-m', 'Pedestrianisation', 'Child-protection pedestrianisation of 210+ school streets combined with central ZTL and metropolitan Crit-Air ZFE-m.', 'Permanent school street closures, greenery, and phased Crit-Air emissions restrictions.', 'All 20 Paris arrondissements and Métropole du Grand Paris.', 'high', '2026-12-08')
ON CONFLICT (id) DO NOTHING;
