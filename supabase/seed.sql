-- =============================================================================
-- UBA2806 Seed Data for Supabase — Tamil Nadu Edition
-- Cities, Indicators, Verified Data Sources, and Case Studies
-- Safe to re-run (uses ON CONFLICT DO NOTHING / DO UPDATE)
-- =============================================================================

-- Clear any legacy non-Tamil-Nadu sample cities if upgrading an existing database
DELETE FROM public.cities WHERE id IN ('london', 'madrid', 'barcelona', 'oslo', 'ghent', 'paris');

INSERT INTO public.cities (id, slug, name, country, region, latitude, longitude, timezone, population_approx)
VALUES
  ('chennai', 'chennai', 'Chennai', 'India', 'Tamil Nadu (Northern Coastal)', 13.0418, 80.2341, 'Asia/Kolkata', 7090000),
  ('coimbatore', 'coimbatore', 'Coimbatore', 'India', 'Tamil Nadu (Western Kongu)', 11.0018, 76.9735, 'Asia/Kolkata', 1601000),
  ('madurai', 'madurai', 'Madurai', 'India', 'Tamil Nadu (Southern Vaigai)', 9.9195, 78.1193, 'Asia/Kolkata', 1470000),
  ('trichy', 'trichy', 'Tiruchirappalli', 'India', 'Tamil Nadu (Central Cauvery)', 10.8270, 78.6915, 'Asia/Kolkata', 1022000),
  ('salem', 'salem', 'Salem', 'India', 'Tamil Nadu (North-Western)', 11.6643, 78.1460, 'Asia/Kolkata', 831000),
  ('thoothukudi', 'thoothukudi', 'Thoothukudi', 'India', 'Tamil Nadu (Southern Coastal)', 8.7642, 78.1348, 'Asia/Kolkata', 411000)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  country = EXCLUDED.country,
  region = EXCLUDED.region,
  latitude = EXCLUDED.latitude,
  longitude = EXCLUDED.longitude,
  timezone = EXCLUDED.timezone,
  population_approx = EXCLUDED.population_approx;

INSERT INTO public.indicators (id, name, category, unit, definition, who_guideline_value, who_averaging_period)
VALUES
  ('nitrogen_dioxide', 'Nitrogen Dioxide (NO₂)', 'air_quality', 'µg/m³', 'Traffic-linked gaseous pollutant. CPCB India NAAQS: 80 µg/m³ (24h), 40 µg/m³ (annual). WHO 2021: 25 µg/m³ (24h), 10 µg/m³ (annual).', 25, 'WHO 2021 24h mean (CPCB NAAQS 24h is 80 µg/m³)'),
  ('pm2_5', 'Fine Particulate Matter (PM2.5)', 'air_quality', 'µg/m³', 'Inhalable particulates ≤ 2.5 µm from exhaust, road dust, tyre/brake wear, and biomass/industry. CPCB NAAQS: 60 µg/m³ (24h), 40 µg/m³ (annual). WHO 2021: 15 µg/m³ (24h).', 15, 'WHO 2021 24h mean (CPCB NAAQS 24h is 60 µg/m³)'),
  ('pm10', 'Coarse Particulate Matter (PM10)', 'air_quality', 'µg/m³', 'Airborne particulates ≤ 10 µm including road dust and construction dust. CPCB NAAQS: 100 µg/m³ (24h), 60 µg/m³ (annual). WHO 2021: 45 µg/m³ (24h).', 45, 'WHO 2021 24h mean (CPCB NAAQS 24h is 100 µg/m³)'),
  ('ozone', 'Ground-Level Ozone (O₃)', 'air_quality', 'µg/m³', 'Secondary photochemical oxidant formed under strong tropical sunlight from NOx and VOCs. CPCB NAAQS 8h limit: 100 µg/m³.', 100, '8-hour daily max (WHO 2021 & CPCB NAAQS)'),
  ('european_aqi', 'Modelled Air Quality Index (EAQI)', 'air_quality', 'index', 'Composite atmospheric model index from Copernicus CAMS global feed.', NULL, 'Hourly modelled index')
ON CONFLICT (id) DO UPDATE SET
  definition = EXCLUDED.definition,
  who_guideline_value = EXCLUDED.who_guideline_value,
  who_averaging_period = EXCLUDED.who_averaging_period;

INSERT INTO public.data_sources (id, title, publisher, source_type, published_date, accessed_date, url, reliability_tier, notes)
VALUES
  ('gcc-nmt-policy-2014', 'Greater Chennai Corporation Non-Motorised Transport (NMT) Policy', 'Greater Chennai Corporation (GCC) & ITDP India', 'official_city', '2014-10', '2026-12-08', 'https://www.itdp.org/publication/non-motorised-transport-policy-chennai/', 'primary_official', 'First municipal NMT policy in India'),
  ('pondy-bazaar-plaza-2019', 'Pondy Bazaar Pedestrian Plaza (T. Nagar Smart City) Evaluation & Design Brief', 'Chennai Smart City Limited (CSCL), DMEO & ITDP India', 'official_city', '2020-02', '2026-12-08', 'https://www.itdp.in/resource/pondy-bazaar-pedestrian-plaza/', 'primary_official', '700-800m T. Nagar pedestrianisation'),
  ('tn-ev-policy-cumta-2023', 'Tamil Nadu Electric Vehicle Policy 2023 & CUMTA/MTC Electric Bus Fleet Transition', 'Government of Tamil Nadu (Industries Dept) & CUMTA / ITDP', 'government_agency', '2023-02', '2026-12-08', 'https://www.itdp.org/2023/08/21/chennais-road-to-decarbonising-public-transport/', 'primary_official', '30% STU electric bus target by 2030'),
  ('coimbatore-nmt-racecourse', 'Coimbatore Race Course Model Road & CCMC NMT Network Plan', 'Coimbatore City Municipal Corporation (CCMC) & NIUA / ITDP India', 'official_city', '2022-06', '2026-12-08', 'https://ccmc.gov.in/', 'primary_official', '3-km NMT corridor & junction upgrades'),
  ('madurai-smartcity-temple', 'Madurai Smart City Area-Based Development: Meenakshi Temple Precinct & Heritage Streets', 'Madurai City Municipal Corporation & TN Smart Cities Mission', 'official_city', '2022-09', '2026-12-08', 'https://www.tn.gov.in/', 'primary_official', 'Concentric Chithirai/Masi street upgrades'),
  ('trichy-smartcity-bdu', 'Tiruchirappalli Smart City Corridors & Bharathidasan University TNPCB CAAQMS Hub', 'Tiruchirappalli City Corporation & TNPCB / Bharathidasan University', 'government_agency', '2023-04', '2026-12-08', 'https://www.bdu.ac.in/', 'primary_official', 'Regional CAAQMS & NMT integration'),
  ('salem-smartcity-roads', 'Salem Smart City Limited Model Roads, NMT & TUFIDCO Urban Mobility Projects', 'Salem City Municipal Corporation & TUFIDCO', 'official_city', '2023-01', '2026-12-08', 'https://www.tufidco.in/', 'primary_official', 'Model smart roads & organized parking'),
  ('thoothukudi-healthy-streets', 'Thoothukudi Municipal Corporation Healthy Streets & NMT Footpath Transformation', 'Thoothukudi City Municipal Corporation & Smart Cities Mission', 'official_city', '2023-07', '2026-12-08', 'https://www.thoothukudicorporation.org/', 'primary_official', 'Anti-slip walkways & off-street parking'),
  ('cpcb-naaqs-tnpcb', 'National Ambient Air Quality Standards (NAAQS) & Tamil Nadu CAAQMS Network', 'Central Pollution Control Board (CPCB) & Tamil Nadu Pollution Control Board (TNPCB)', 'government_agency', '2024-01', '2026-12-08', 'https://cpcb.nic.in/air-quality-standard/', 'primary_official', 'Statutory Indian PM2.5/NO2 thresholds'),
  ('who-aqg-2021', 'WHO Global Air Quality Guidelines (2021)', 'World Health Organization (WHO)', 'international_org', '2021-09-22', '2026-12-08', 'https://www.who.int/publications/i/item/9789240034228', 'primary_official', 'Global health-based benchmarks'),
  ('open-meteo-aq-api', 'Open-Meteo Air Quality & Weather API (Copernicus CAMS Global)', 'Open-Meteo / ECMWF CAMS', 'open_data_api', '2026-12', '2026-12-08', 'https://open-meteo.com/en/docs/air-quality-api', 'live_api', 'Keyless real-time hourly telemetry'),
  ('openaq-v3-api', 'OpenAQ v3 Ground-Level Air Quality Station Network API (CPCB/TNPCB)', 'OpenAQ', 'open_data_api', '2026-12', '2026-12-08', 'https://docs.openaq.org/', 'live_api', 'Physical CAAQMS station readings')
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  publisher = EXCLUDED.publisher,
  url = EXCLUDED.url;

INSERT INTO public.case_studies (id, city_id, slug, policy_name, intervention_type, summary, what_implemented, where_implemented, evidence_tier, last_verified_date)
VALUES
  ('chennai-pondy-bazaar', 'chennai', 'chennai', 'T. Nagar Pedestrian Plaza, GCC NMT Policy & MTC E-Bus Corridor', 'NMT Pedestrian Plaza', 'India''s first municipal NMT policy (2014) anchored by the 700–800 m Pondy Bazaar Pedestrian Plaza (2019) and CUMTA/MTC electric bus transition.', 'Wide barrier-free stone footpaths, battery shuttle carts, organized vendor zones, children''s play pockets, underground utility ducts, and MTC e-bus depot electrification.', 'Sir Thyagaraya Road (Pondy Bazaar, T. Nagar) and Mega Streets corridors across Greater Chennai.', 'high', '2026-12-08'),
  ('coimbatore-race-course', 'coimbatore', 'coimbatore', 'Race Course Model Road & CCMC NMT Network', 'Smart City NMT Corridor', '3-km circular smart-street transformation pairing segregated pedestrian walkways, cycle tracks, and Kovai junction safety redesigns.', 'Segregated walking and cycling tracks, shaded seating, open-air fitness pockets, demarcated vending spaces, and junction geometry redesign.', 'Race Course Road, RS Puram / Cross Cut connections, and Kovai NMT junctions in Coimbatore.', 'high', '2026-12-08'),
  ('madurai-temple-precinct', 'madurai', 'madurai', 'Meenakshi Temple Precinct Pedestrianisation & Heritage Ring Streets', 'Temple Precinct Pedestrianisation', 'Concentric historic streetscape redesign around Sri Meenakshi Sundareswarar Temple prioritizing high-density pilgrim walking and heritage access.', 'Wide stone-paved pedestrian platforms, underground utility cabling, traffic-calmed concentric loops, and a 12-monument Heritage Pathway.', 'Chithirai, Velli Veethi, Avani Moola, and Masi streets in Madurai core.', 'moderate', '2026-12-08'),
  ('trichy-smart-corridors', 'trichy', 'trichy', 'Tiruchirappalli Smart City Transit-Pedestrian Corridors & TNPCB Hub', 'EV Transit & Clean Corridor', 'Continuous footpaths and transit-hub accessibility links paired with TNPCB scientific air-quality monitoring at Bharathidasan University.', 'Barrier-free pedestrian footpaths, stormwater integration, bus-rail transfer plazas, and continuous CAAQMS urban monitoring.', 'Chatram / Rockfort commercial core and Bharathidasan University CAAQMS corridor, Tiruchirappalli.', 'moderate', '2026-12-08'),
  ('salem-smart-roads', 'salem', 'salem', 'Salem Model Smart Roads & Organized Parking Corridors', 'Smart Road & Freight Control', 'Smart Cities street redesign combining continuous pedestrian paths, cycle lanes, and off-street parking to relieve commercial core congestion.', 'Structured walkways, cycle tracks, organized off-street parking bays, and highway-edge TNPCB air-quality monitoring.', 'Salem Junction, Old Bus Stand core, and major arterial corridors in Salem.', 'moderate', '2026-12-08'),
  ('thoothukudi-healthy-streets', 'thoothukudi', 'thoothukudi', 'Thoothukudi Healthy Streets & Coastal NMT Footpath Programme', 'Healthy Streets & Coastal NMT', 'Anti-slip continuous footpaths and off-street parking designed to reclaim commercial walkways alongside TNPCB coastal air monitoring.', 'Wide anti-slip pedestrian walkways, shaded crossings, off-street parking bays, and port-corridor CAAQMS tracking.', 'Thoothukudi Municipal Corporation commercial core and coastal corridors.', 'emerging', '2026-12-08')
ON CONFLICT (id) DO UPDATE SET
  policy_name = EXCLUDED.policy_name,
  intervention_type = EXCLUDED.intervention_type,
  summary = EXCLUDED.summary,
  what_implemented = EXCLUDED.what_implemented,
  where_implemented = EXCLUDED.where_implemented;
