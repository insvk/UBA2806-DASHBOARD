import type { EthicalDimension } from "@/types/urban-zone";

export const ETHICAL_DIMENSIONS: EthicalDimension[] = [
  {
    id: "environmental_effectiveness",
    order: 1,
    title: "Environmental Effectiveness",
    shortTitle: "Environmental",
    summary:
      "Evaluates whether the urban zone measurably reduces harmful pollutants (NO₂, PM2.5, PM10), greenhouse gases, and noise without merely displacing emissions onto adjacent lower-income wards.",
    whatToEvaluate: [
      "Net reduction in NO₂, PM2.5, PM10, and traffic noise inside and immediately outside the corridor.",
      "Boundary displacement ('spillover') onto peripheral ring roads and neighbouring residential streets.",
      "Comparison against both India CPCB NAAQS (PM2.5 60 µg/m³, NO₂ 80 µg/m³ 24h) and stricter WHO 2021 guidelines.",
    ],
    decisionQuestions: [
      "Are industrial/freight corridors (e.g., North Chennai Manali, SIDCO Coimbatore) monitored alongside flagship commercial plazas?",
      "Could vehicle rerouting increase idling and congestion on parallel residential streets?",
      "Does fleet electrification account for grid electricity mix and non-exhaust tyre/brake dust?",
    ],
    evidenceToCollect: [
      "Continuous TNPCB/CPCB CAAQMS time series inside and outside the zone.",
      "Traffic volume counts on parallel bypass and feeder streets.",
      "Meteorological normalization (wind speed, monsoon washout vs winter inversion).",
    ],
    failureModes: [
      "Claiming citywide air-quality success from a single green campus or affluent park monitor.",
      "Mistaking coastal wind dispersion for permanent emissions reduction.",
    ],
    engineeringSafeguards: [
      "Pair flagship NMT plazas with kerbside passive samplers and industrial-corridor CAAQMS tracking.",
      "Report both CPCB NAAQS and WHO 2021 benchmarks transparently.",
    ],
    exampleIndicators: [
      "Roadside NO₂ & PM2.5 (µg/m³) inside vs perimeter streets",
      "Share of hours exceeding WHO 2021 24h guidelines",
    ],
  },
  {
    id: "distributional_fairness",
    order: 2,
    title: "Distributional Fairness & Environmental Justice",
    shortTitle: "Fairness",
    summary:
      "Examines who receives clean, shaded, walkable streets versus who continues to absorb heavy diesel freight, industrial dust, or displacement.",
    whatToEvaluate: [
      "Geographic equity between affluent commercial centres (e.g., T. Nagar, Race Course) and industrial/working-class wards.",
      "Inclusion of informal street vendors, daily-wage commuters, and bus riders.",
      "Commercial rent escalation following Smart City street beautification.",
    ],
    decisionQuestions: [
      "Are lower-income residential wards receiving equal footpath and bus-shelter quality as flagship Smart City districts?",
      "Are street vendors given secure demarcated stalls rather than evicted?",
    ],
    evidenceToCollect: [
      "Ward-level NMT budget share and pollution exposure overlay.",
      "Street-vendor enumeration and post-project livelihood retention surveys.",
    ],
    failureModes: [
      "Creating isolated 'showcase plazas' in affluent wards while outer neighbourhoods lack basic footpaths.",
    ],
    engineeringSafeguards: [
      "Enforce citywide NMT budget floors (such as Chennai's 60% NMT policy target) across all zones.",
      "Incorporate formal vendor zones directly into street cross-sections (as in Pondy Bazaar).",
    ],
    exampleIndicators: [
      "Footpath & shade coverage across low-income vs high-income wards",
      "Vendor retention rate post-pedestrianisation (%)",
    ],
  },
  {
    id: "affordability_economic",
    order: 3,
    title: "Affordability & Economic Impact",
    shortTitle: "Affordability",
    summary:
      "Assesses financial impacts on street hawkers, small retail traders, auto-rickshaw drivers, and bus-dependent commuters.",
    whatToEvaluate: [
      "Impact of parking reorganization on independent shops versus pedestrian footfall gains.",
      "Bus fare affordability and MTC/STU electric bus subsidy sustainability.",
    ],
    decisionQuestions: [
      "Do small traders have timed loading bays or micro-freight carts for stock deliveries?",
      "Are EV transition costs absorbed without pricing out daily-wage bus commuters?",
    ],
    evidenceToCollect: [
      "Pedestrian footfall and retail turnover surveys pre/post pedestrianisation.",
      "Public transit fare-to-wage affordability ratios.",
    ],
    failureModes: [
      "Sudden vehicle bans or high parking fees without off-street bays and last-mile cargo support.",
    ],
    engineeringSafeguards: [
      "Provide timed morning/night goods loading windows and organized off-street parking bays.",
      "Invest in zero-emission public buses (TN EV Policy 2023) before restricting private commuters.",
    ],
    exampleIndicators: [
      "Pedestrian footfall change (%)",
      "Transit affordability index for minimum-wage commuters",
    ],
  },
  {
    id: "disability_accessibility",
    order: 4,
    title: "Disability Access & Universal Design",
    shortTitle: "Accessibility",
    summary:
      "Ensures pedestrian plazas and transit corridors are truly navigable by wheelchair users, blind/low-vision residents, older adults, and patients.",
    whatToEvaluate: [
      "Continuous tactile paving, slip-resistant surfaces (crucial in coastal/monsoon Tamil Nadu), and step-free kerb ramps.",
      "Last-mile mobility assistance such as Pondy Bazaar's battery-operated shuttle carts.",
      "Prevention of two-wheeler and vendor encroachments blocking tactile paths.",
    ],
    decisionQuestions: [
      "Are bollards spaced to block two-wheelers while allowing wheelchairs and strollers smoothly?",
      "Is shaded resting seating available every 50–100 m in 40°C+ summer heat?",
    ],
    evidenceToCollect: [
      "Accessibility audits conducted jointly with disability rights advocates.",
      "Footpath clear-width measurements (≥1.8 m minimum unobstructed).",
    ],
    failureModes: [
      "Designing wide footpaths that quickly fill with parked two-wheelers, transformers, or broken slabs.",
    ],
    engineeringSafeguards: [
      "Underground utility ducts (preventing open cables/boxes on footpaths), anti-slip paving, and battery shuttle carts.",
    ],
    exampleIndicators: [
      "Unobstructed footpath width ≥ 1.8 m (%)",
      "Shaded resting benches & accessible shuttle availability",
    ],
  },
  {
    id: "public_participation",
    order: 5,
    title: "Public Participation & Procedural Justice",
    shortTitle: "Participation",
    summary:
      "Measures whether local traders, street vendors, women, disabled citizens, and bus commuters co-designed the street transformation.",
    whatToEvaluate: [
      "Pre-implementation shopper/trader surveys and Tamil/multilingual ward consultations.",
      "Transparent grievance resolution for utility disruptions during construction.",
    ],
    decisionQuestions: [
      "Were street vendors, auto unions, and disability groups included in street-layout workshops?",
      "Did construction delays disproportionately hurt small shops without communication?",
    ],
    evidenceToCollect: [
      "Published public-engagement reports (e.g., Pondy Bazaar shopper & vendor surveys).",
      "Design changes traceable to local feedback.",
    ],
    failureModes: [
      "Top-down Smart City tenders finalized without trader or commuter consultation.",
    ],
    engineeringSafeguards: [
      "Run tactical weekend pilots with paint and barricades before permanent stone paving.",
    ],
    exampleIndicators: [
      "Stakeholder consultation count across wards",
      "Public support & satisfaction scores pre/post launch",
    ],
  },
  {
    id: "privacy_surveillance",
    order: 6,
    title: "Privacy, Surveillance & Data Governance",
    shortTitle: "Privacy",
    summary:
      "Evaluates whether enforcement relies on privacy-respecting physical geometry (bollards, wide kerbs) versus pervasive ANPR/CCTV tracking.",
    whatToEvaluate: [
      "Presence of Automated Number Plate Recognition (ANPR) or Smart City CCTV facial/plate analytics.",
      "Data retention policies, purpose limitation, and open non-personal environmental telemetry.",
    ],
    decisionQuestions: [
      "Can physical bollards and raised kerbs enforce pedestrian priority without storing every citizen's travel history?",
      "Are Smart City Command Centre camera retention rules published openly?",
    ],
    evidenceToCollect: [
      "Published Smart City CCTV/ANPR data governance and purge schedules.",
    ],
    failureModes: [
      "Installing mass tracking cameras under a 'green zone' label without retention limits.",
    ],
    engineeringSafeguards: [
      "Prefer self-enforcing street geometry (bollards, raised tables, wide stone walkways) for NMT zones.",
    ],
    exampleIndicators: [
      "Physical vs camera enforcement ratio",
      "Published camera data retention policy (Yes/No)",
    ],
  },
  {
    id: "transparency_accountability",
    order: 7,
    title: "Transparency, Accountability & Appeal Rights",
    shortTitle: "Transparency",
    summary:
      "Assesses open publication of TNPCB/CPCB monitoring data, Smart City project budgets, and fair appeal mechanisms for fines or vending disputes.",
    whatToEvaluate: [
      "Public accessibility of real-time CAAQMS boards and open APIs.",
      "Clear signage for timed delivery zones and off-street parking rules.",
    ],
    decisionQuestions: [
      "Are pre/post air-quality and pedestrian safety datasets published in open machine-readable formats?",
      "Do citizens and vendors have an accessible local grievance redressal channel?",
    ],
    evidenceToCollect: [
      "CAAQMS uptime %, open-data availability, and municipal grievance resolution timelines.",
    ],
    failureModes: [
      "Disconnected LED air-quality display boards or unpublished post-project impact audits.",
    ],
    engineeringSafeguards: [
      "Publish hourly station data via open feeds and fund independent university audits (e.g., Bharathidasan University TNPCB model).",
    ],
    exampleIndicators: [
      "CAAQMS station uptime (%)",
      "Published independent post-implementation audit (Yes/No)",
    ],
  },
  {
    id: "safety_public_space",
    order: 8,
    title: "Safety & Public-Space Quality",
    shortTitle: "Safety & Space",
    summary:
      "Evaluates pedestrian/cyclist injury reductions, night lighting for women's safety, emergency fire/ambulance access, and extreme-heat resilience.",
    whatToEvaluate: [
      "Road crash and fatality reductions at redesigned junctions (e.g., Kovai Junction Transformation).",
      "Tree canopy, shading, drinking water, and LED lighting in Tamil Nadu's tropical heat.",
    ],
    decisionQuestions: [
      "Can fire tenders and ambulances enter pedestrian plazas rapidly via removable/retractable bollards?",
      "Are walkways safe, bright, and welcoming for women and seniors after dark?",
    ],
    evidenceToCollect: [
      "Traffic police pedestrian collision records pre/post redesign.",
      "Surface temperature & shade canopy measurements.",
    ],
    failureModes: [
      "Unshaded granite plazas that radiate intense afternoon heat, deterring daytime walking.",
    ],
    engineeringSafeguards: [
      "Pair stone walkways with dense native shade trees, cool-surface coatings, and emergency-width clear lanes (≥3.5 m).",
    ],
    exampleIndicators: [
      "Pedestrian injury rate pre/post junction upgrade",
      "Shaded walkway percentage (%)",
    ],
  },
  {
    id: "transport_alternatives",
    order: 9,
    title: "Transport Alternatives & Service Reliability",
    shortTitle: "Alternatives",
    summary:
      "Checks whether high-frequency buses (MTC/TNSTC), suburban rail, metro, and safe feeder walks exist so citizens are not trapped by vehicle restrictions.",
    whatToEvaluate: [
      "Electric bus fleet frequency, reliable headways, and unified CUMTA ticketing/routing.",
      "Seamless walking transfer between bus stands, railway stations, and commercial plazas.",
    ],
    decisionQuestions: [
      "Can commuters from outer suburbs reach central plazas reliably by bus/rail without owning a two-wheeler or car?",
      "Are bus shelters shaded and step-free?",
    ],
    evidenceToCollect: [
      "Bus headway adherence, e-bus fleet share, and feeder footpath continuity.",
    ],
    failureModes: [
      "Restricting vehicles in a central market while feeder bus reliability deteriorates.",
    ],
    engineeringSafeguards: [
      "Synchronize pedestrianisation with dedicated bus lanes and electric bus procurement (TN EV Policy 2023).",
    ],
    exampleIndicators: [
      "Electric bus share of STU fleet (%)",
      "Peak bus headway adherence (%)",
    ],
  },
  {
    id: "resilience_adaptability",
    order: 10,
    title: "Long-Term Resilience & Adaptability",
    shortTitle: "Resilience",
    summary:
      "Tests whether street infrastructure survives northeast monsoon flooding, utility digs, and ongoing maintenance budgets.",
    whatToEvaluate: [
      "Stormwater drainage integration and underground utility ducts (preventing repeated footpath excavation).",
      "Dedicated multi-year municipal O&M budget for bollard repair, cleaning, and tree care.",
    ],
    decisionQuestions: [
      "Do newly paved footpaths flood during northeast monsoon downpours?",
      "Are telecom and power cables buried in accessible utility ducts?",
    ],
    evidenceToCollect: [
      "Monsoon waterlogging incident logs and annual O&M budget allocation.",
    ],
    failureModes: [
      "Capital-only Smart City builds that degrade within 3 years due to utility cuts and missing O&M contracts.",
    ],
    engineeringSafeguards: [
      "Standardize underground utility chambers and ring-fence multi-year maintenance contracts.",
    ],
    exampleIndicators: [
      "Monsoon drainage uptime",
      "Multi-year O&M maintenance allocation",
    ],
  },
];

export const ENGINEERING_LIFECYCLE = [
  {
    stage: 1,
    name: "Diagnose",
    detail:
      "Map pedestrian crash hotspots, TNPCB/CPCB pollution exposure disparities, flood zones, and transit deserts before choosing a corridor.",
  },
  {
    stage: 2,
    name: "Design",
    detail:
      "Select cross-sections (pedestrian plaza, segregated cycle track, temple loop), underground utility ducts, shade trees, and accessible shuttle bays.",
  },
  {
    stage: 3,
    name: "Consult",
    detail:
      "Engage local shoppers, street vendors, auto unions, disability advocates, and women's groups in Tamil & local ward workshops.",
  },
  {
    stage: 4,
    name: "Pilot",
    detail:
      "Test street closures or junction islands using tactical paint and planters to observe traffic spillover and emergency vehicle turning radii.",
  },
  {
    stage: 5,
    name: "Implement",
    detail:
      "Build anti-slip barrier-free paving, demarcated vendor stalls, off-street parking bays, and synchronized electric bus feeders.",
  },
  {
    stage: 6,
    name: "Monitor",
    detail:
      "Stream live meteorological and air-quality metrics (Open-Meteo CAMS + TNPCB CAAQMS) alongside pedestrian footfall and crash logs.",
  },
  {
    stage: 7,
    name: "Audit",
    detail:
      "Publish independent university/civic audits of equity, maintenance, monsoon drainage, and air-quality outcomes.",
  },
  {
    stage: 8,
    name: "Improve",
    detail:
      "Enforce against two-wheeler footpath encroachment, expand shade canopy, and replicate proven designs into underserved outer wards.",
  },
];

export const ETHICAL_DECISION_SEQUENCE = [
  "1. Define the urban corridor and affected wards (including industrial and outer corridors, not just flagship centres).",
  "2. Identify all stakeholders: pedestrians, street hawkers, disabled residents, elderly shoppers, bus commuters, and traders.",
  "3. Establish baseline conditions (TNPCB/CPCB air quality, crash clusters, heat stress, and transit headways).",
  "4. Compare engineering alternatives (pedestrian plaza vs NMT corridor vs EV bus priority vs off-street parking).",
  "5. Assess benefits, livelihood impacts, thermal comfort, and displacement risks across every group.",
  "6. Consult affected communities transparently and incorporate vendor & accessibility accommodations.",
  "7. Pilot street changes and monitor both interior and parallel perimeter streets.",
  "8. Publish transparent live environmental and audit data with explicit quality labels.",
  "9. Provide clear grievance redressal, timed delivery exemptions, and accessible shuttle alternatives.",
  "10. Maintain, enforce against footpath encroachment, and scale equitably across the city.",
];

export const ZONE_TYPOLOGY = [
  {
    type: "NMT Pedestrian Plaza",
    accessRule: "Private vehicles restricted; wide stone promenade reserved for pedestrians, play, vendors, and battery shuttles (e.g., Pondy Bazaar, Chennai).",
    enforcement: "Physical bollards, raised continuous paving, off-street parking, and municipal marshals.",
    strengths: "Dramatically improves pedestrian safety, retail footfall, and accessibility with zero ANPR surveillance.",
    risks: "Risk of two-wheeler encroachment outside the core and displacement onto parallel residential lanes.",
  },
  {
    type: "Smart City NMT Corridor",
    accessRule: "Motorised lanes calmed and narrowed; segregated walking & cycling tracks along arterial loops (e.g., Race Course, Coimbatore).",
    enforcement: "Physical kerb separation, table-top crossings, and intersection redesign.",
    strengths: "Protects vulnerable road users while preserving arterial bus and emergency access.",
    risks: "Can become isolated 'showcase streets' unless connected into a citywide network.",
  },
  {
    type: "Temple Precinct Pedestrianisation",
    accessRule: "High-density pilgrim walking priority around concentric historic streets with timed logistics (e.g., Meenakshi Temple, Madurai).",
    enforcement: "Traffic-police barricades, one-way calming, and stone pedestrian platforms.",
    strengths: "Safeguards huge pedestrian volumes in narrow historic grids.",
    risks: "Requires heat shading, water cooling, and seamless e-cart links for elderly pilgrims.",
  },
  {
    type: "EV Transit & Clean Corridor",
    accessRule: "Zero-emission public bus prioritization paired with barrier-free bus-to-footpath hubs (e.g., CUMTA/MTC Chennai, Trichy).",
    enforcement: "Bus-bay design, STU fleet procurement mandates (TN EV Policy 2023), and depot charging.",
    strengths: "Cuts corridor tailpipe NOx/PM2.5 without penalizing lower-income bus riders.",
    risks: "Requires multi-agency coordination (CUMTA, MTC, CMRL, TNEB) and clean grid power.",
  },
];

export const GLOSSARY_TERMS = [
  {
    term: "NMT (Non-Motorised Transport)",
    definition:
      "Walking, cycling, and human/battery-assisted micro-mobility. Greater Chennai Corporation adopted India's first municipal NMT Policy in October 2014, mandating ≥60% of transport budgets for NMT.",
  },
  {
    term: "CPCB NAAQS (National Ambient Air Quality Standards)",
    definition:
      "India's statutory ambient air-quality limits set by the Central Pollution Control Board: 24h limits are PM2.5 = 60 µg/m³, PM10 = 100 µg/m³, NO₂ = 80 µg/m³—substantially less strict than WHO 2021 health guidelines.",
  },
  {
    term: "TNPCB CAAQMS",
    definition:
      "Continuous Ambient Air Quality Monitoring Stations operated by the Tamil Nadu Pollution Control Board and CPCB across Chennai, Coimbatore, Madurai, Trichy, Salem, and Thoothukudi.",
  },
  {
    term: "CUMTA (Chennai Unified Metropolitan Transport Authority)",
    definition:
      "Statutory authority coordinating multi-modal transport across the Chennai Metropolitan Area—integrating MTC electric buses, Chennai Metro (CMRL), suburban rail, and NMT feeders.",
  },
  {
    term: "NO₂ (Nitrogen Dioxide) & PM2.5",
    definition:
      "Key combustion and particulate pollutants tracked in µg/m³. WHO 2021 24h benchmarks are 25 µg/m³ (NO₂) and 15 µg/m³ (PM2.5).",
  },
  {
    term: "Livelihood & Vendor Integration",
    definition:
      "Designing demarcated, shaded vending spaces directly inside pedestrian plazas (as in Pondy Bazaar) so street hawkers share economic benefits rather than facing eviction.",
  },
  {
    term: "Utility Ducting",
    definition:
      "Burying electrical, telecom, and stormwater lines beneath sidewalks so repeated utility repairs do not break newly built accessible footpaths.",
  },
  {
    term: "Boundary Spillover",
    definition:
      "Traffic, parking, or emissions shifting onto adjacent side streets or industrial outer wards when one central corridor is restricted without wider transit upgrades.",
  },
];
