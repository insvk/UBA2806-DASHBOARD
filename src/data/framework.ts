import type { EthicalDimension } from "@/types/urban-zone";

export const ETHICAL_DIMENSIONS: EthicalDimension[] = [
  {
    id: "environmental_effectiveness",
    order: 1,
    title: "Environmental Effectiveness",
    shortTitle: "Environmental",
    summary:
      "Evaluates whether the zone measurably reduces harmful pollutants (NO₂, PM2.5, PM10), greenhouse gases, and noise without merely displacing emissions onto adjacent lower-income corridors.",
    whatToEvaluate: [
      "Net reduction in NO₂, PM2.5, PM10, and traffic noise inside and immediately outside the zone boundary.",
      "Boundary displacement ('spillover') onto peripheral ring roads and neighbouring residential streets.",
      "Distinction between tailpipe exhaust reductions and non-exhaust wear (brakes, tyres, road dust).",
    ],
    decisionQuestions: [
      "Are perimeter monitoring stations included alongside interior stations?",
      "Could vehicle rerouting increase congestion and idling in adjacent neighbourhoods?",
      "How does the policy account for heavier electric vehicles' tyre and brake particulate emissions?",
    ],
    evidenceToCollect: [
      "Multi-year pre/post NO₂ and PM2.5 time series from reference stations inside and outside the cordon.",
      "Traffic volume counts on boundary arterial roads.",
      "Weather-normalized trend models separating meteorological dispersion from policy impact.",
    ],
    failureModes: [
      "Publishing only interior street measurements while ignoring a spike on perimeter ring roads.",
      "Attributing region-wide fleet turnover or weather shifts solely to a local zone.",
    ],
    engineeringSafeguards: [
      "Deploy paired interior + perimeter monitoring stations before launch.",
      "Publish counterfactual or control-site comparisons alongside raw station trends.",
    ],
    exampleIndicators: [
      "Roadside NO₂ change vs control stations (µg/m³)",
      "Perimeter arterial AADT (Annual Average Daily Traffic)",
      "Share of monitoring sites exceeding WHO 2021 guidelines",
    ],
  },
  {
    id: "distributional_fairness",
    order: 2,
    title: "Distributional Fairness & Environmental Justice",
    shortTitle: "Fairness",
    summary:
      "Examines who captures clean-air benefits and public-space upgrades versus who bears compliance costs, longer detours, or displaced traffic.",
    whatToEvaluate: [
      "Socioeconomic and demographic profile of residents inside the zone versus on boundary corridors.",
      "Whether wealthier central districts receive pedestrian plazas while lower-income outer areas absorb rerouted freight.",
      "Green gentrification and commercial rent pressure following streetscape upgrades.",
    ],
    decisionQuestions: [
      "Do lower-income households own a disproportionate share of non-compliant older vehicles?",
      "Are clean-air investments paired with anti-displacement and affordable housing policies?",
    ],
    evidenceToCollect: [
      "Census/deprivation overlay with pollution reduction maps and traffic displacement data.",
      "Vehicle compliance rates disaggregated by household income or postcode.",
    ],
    failureModes: [
      "Regressive flat daily charges that penalize shift workers who lack overnight transit.",
      "Creating 'green enclaves' in affluent historic centres while worsening air on outer ring roads.",
    ],
    engineeringSafeguards: [
      "Means-tested scrappage/retrofit grants before enforcement begins.",
      "Prioritize school streets and high-pollution deprived wards first (as in Paris Rue aux Écoles).",
    ],
    exampleIndicators: [
      "NO₂ reduction across income deciles",
      "Grant uptake rate among low-income vehicle owners",
    ],
  },
  {
    id: "affordability_economic",
    order: 3,
    title: "Affordability & Economic Impact",
    shortTitle: "Affordability",
    summary:
      "Assesses financial impacts on low-income commuters, small tradespeople, care workers, and independent retailers reliant on kerbside logistics.",
    whatToEvaluate: [
      "Compliance cost relative to local median wages and small-business margins.",
      "Impact on retail footfall, delivery costs, and night-shift/care-worker commutes.",
    ],
    decisionQuestions: [
      "Can small traders and sole-proprietor vans access interest-free upgrade loans or cargo-bike subsidies?",
      "Are daily charges capped or phased for essential workers?",
    ],
    evidenceToCollect: [
      "Independent retail turnover and footfall counts (not merely vocal survey anecdotes).",
      "Cost-of-compliance modeling across van, taxi, and commuter cohorts.",
    ],
    failureModes: [
      "Sudden fines without transition grace periods, forcing small businesses to absorb unbudgeted debt.",
    ],
    engineeringSafeguards: [
      "Phased warning-letter periods (6–12 months) prior to financial penalties.",
      "Dedicated micro-hubs and shared electric cargo-bike fleets for last-mile deliveries.",
    ],
    exampleIndicators: [
      "Scrappage fund utilization (%)",
      "Local retail vacancy and pedestrian footfall index",
    ],
  },
  {
    id: "disability_accessibility",
    order: 4,
    title: "Disability Access & Universal Design",
    shortTitle: "Accessibility",
    summary:
      "Ensures car-free and low-emission rules never exclude disabled people, older adults, or patients who require door-to-door motorized access or accessible street geometry.",
    whatToEvaluate: [
      "Automatic or frictionless exemptions for disabled parking badge holders and medical transport.",
      "Physical street design: tactile paving, step-free kerbs, resting benches, and safe separation between pedestrians and fast e-bikes/scooters.",
    ],
    decisionQuestions: [
      "Do disabled residents have to register every trip in advance, or is access seamless?",
      "Does removing cars inadvertently introduce high-speed cycle clutter across blind or mobility-impaired pathways?",
    ],
    evidenceToCollect: [
      "Co-design audit logs with local disability advocacy organisations.",
      "Accessible bay count before and after parking removal.",
    ],
    failureModes: [
      "Shared-space plazas without tactile kerbs that disorient blind and low-vision pedestrians.",
      "Complex online-only exemption portals that fail elderly or digitally excluded users.",
    ],
    engineeringSafeguards: [
      "Preserve or increase dedicated accessible parking bays (e.g., Oslo Bilfritt byliv).",
      "Provide phone, postal, and in-person exemption registration alongside digital portals.",
    ],
    exampleIndicators: [
      "Accessible bays per 100m of zone street",
      "Exemption approval turnaround time & offline support availability",
    ],
  },
  {
    id: "public_participation",
    order: 5,
    title: "Public Participation & Procedural Justice",
    shortTitle: "Participation",
    summary:
      "Measures whether affected residents, workers, disabled groups, and youths had genuine voice in shaping rules rather than post-hoc consultation.",
    whatToEvaluate: [
      "Early-stage co-design versus performative tick-box surveys.",
      "Representation of non-driving commuters, renters, night workers, and peripheral communities.",
    ],
    decisionQuestions: [
      "Who was excluded from consultation meetings (e.g., due to timing, language, or digital-only access)?",
      "Which concrete design changes resulted from public feedback?",
    ],
    evidenceToCollect: [
      "Published consultation response matrices showing feedback -> design modification.",
      "Demographic breakdown of consultation respondents vs city population.",
    ],
    failureModes: [
      "Abrupt overnight rollouts without advance notice or stakeholder workshops, triggering political backlash.",
    ],
    engineeringSafeguards: [
      "Citizens' assemblies or neighbourhood co-design labs with funded translation and childcare.",
      "Reversible tactical urbanism pilots before permanent civil works.",
    ],
    exampleIndicators: [
      "Number of design amendments traced to public consultation",
      "Multilingual and offline consultation reach (%)",
    ],
  },
  {
    id: "privacy_surveillance",
    order: 6,
    title: "Privacy, Surveillance & Data Governance",
    shortTitle: "Privacy",
    summary:
      "Scrutinizes Automatic Number Plate Recognition (ANPR) cameras, smart sensors, and mobility tracking for purpose limitation, retention limits, and function creep.",
    whatToEvaluate: [
      "Camera density, retention duration for compliant vehicles, and data-sharing boundaries with police or third parties.",
      "Use of non-identifying aggregate counters vs persistent vehicle/device tracking.",
    ],
    decisionQuestions: [
      "Are compliant plate reads deleted immediately at the edge rather than stored in central databases?",
      "Is there an independent Data Protection Impact Assessment (DPIA) published openly?",
    ],
    evidenceToCollect: [
      "Published DPIA, camera placement map, and statutory retention schedules.",
      "Independent audit of ANPR edge-deletion guarantees.",
    ],
    failureModes: [
      "Indefinite storage of innocent citizens' movement logs enabling warrantless surveillance or mission creep.",
    ],
    engineeringSafeguards: [
      "Edge hashing/immediate purge of compliant plates within seconds.",
      "Physical modal filters (bollards/planters/sector loops as in Ghent) where camera enforcement isn't necessary.",
    ],
    exampleIndicators: [
      "Maximum retention hours for compliant plate captures",
      "Published DPIA & third-party access audit frequency",
    ],
  },
  {
    id: "transparency_accountability",
    order: 7,
    title: "Transparency, Accountability & Appeal Rights",
    shortTitle: "Transparency",
    summary:
      "Assesses clarity of boundary signage, availability of open raw data, and fairness of penalty appeal mechanisms.",
    whatToEvaluate: [
      "Legibility of zone entry signs and clear digital plate-checker tools.",
      "Accessible, timely, independent appeals for camera misreads, signage confusion, or medical emergencies.",
    ],
    decisionQuestions: [
      "Are raw hourly monitoring data and evaluation methodologies published openly?",
      "What percentage of contested Penalty Charge Notices (PCNs) are upheld vs overturned?",
    ],
    evidenceToCollect: [
      "Appeal overturn rates, average resolution days, and open-data API uptime.",
    ],
    failureModes: [
      "Confusing boundary signage creating 'fine traps' without warning grace periods.",
    ],
    engineeringSafeguards: [
      "First-offence warning notices for out-of-area visitors and clear multi-channel appeal routes.",
      "Independent ombudsman oversight and open publication of annual fine revenue allocation.",
    ],
    exampleIndicators: [
      "First-time warning notice policy (Yes/No)",
      "PCN appeal turnaround time (days)",
    ],
  },
  {
    id: "safety_public_space",
    order: 8,
    title: "Safety & Public-Space Quality",
    shortTitle: "Safety & Space",
    summary:
      "Evaluates road-injury reductions, emergency-vehicle response times, lighting, and whether reclaimed streets become inclusive civic spaces.",
    whatToEvaluate: [
      "Killed or Seriously Injured (KSI) collision trends for pedestrians and cyclists.",
      "Emergency services (ambulance, fire) routing through retractable bollards or bus gates.",
      "Night-time lighting, passive surveillance, and heat-island shading.",
    ],
    decisionQuestions: [
      "Do retractable bollards or sector loops preserve or improve fire/ambulance response times?",
      "Are newly pedestrianized streets safe and welcoming for women, children, and older people after dark?",
    ],
    evidenceToCollect: [
      "Police collision logs pre/post implementation.",
      "Fire and ambulance dispatch travel-time logs.",
    ],
    failureModes: [
      "Pedestrian-cyclist/e-scooter conflicts in narrow shared zones without speed calming.",
    ],
    engineeringSafeguards: [
      "Standardized emergency transponder/ANPR bollard access tested jointly with fire/EMS.",
      "10 km/h design speed chicanes, greenery, and accessible seating.",
    ],
    exampleIndicators: [
      "Pedestrian & cyclist KSI rate per million trips",
      "Emergency response time delta inside zone (seconds)",
    ],
  },
  {
    id: "transport_alternatives",
    order: 9,
    title: "Transport Alternatives & Service Reliability",
    shortTitle: "Alternatives",
    summary:
      "Checks whether reliable, frequent, affordable, and step-free public transit and safe active-travel networks exist BEFORE car restrictions bite.",
    whatToEvaluate: [
      "Bus/rail frequency, step-free station coverage, and park-and-ride capacity on zone edges.",
      "Continuous protected cycling network connecting outer suburbs, not just central tourists.",
    ],
    decisionQuestions: [
      "Can residents outside the ring reach jobs inside the zone reliably during early/late shifts without a car?",
      "Did bus capacity expand alongside car restrictions?",
    ],
    evidenceToCollect: [
      "Transit headway reliability, crowding metrics, and step-free access percentage.",
    ],
    failureModes: [
      "Enacting strict car bans before outer-suburb transit frequency is upgraded, trapping car-dependent commuters.",
    ],
    engineeringSafeguards: [
      "Synchronize zone launch with bus-lane priority, fare caps, and suburban feeder routes.",
    ],
    exampleIndicators: [
      "Transit frequency during off-peak & night shifts",
      "Protected cycleway continuity (%)",
    ],
  },
  {
    id: "resilience_adaptability",
    order: 10,
    title: "Long-Term Resilience & Adaptability",
    shortTitle: "Resilience",
    summary:
      "Tests whether the policy adapts to fleet electrification, extreme heat/flooding, legal challenges, and evolving urban demographics.",
    whatToEvaluate: [
      "Sunset/review clauses as Euro 6/EV adoption makes older emissions thresholds obsolete.",
      "Climate adaptation co-benefits: permeable paving, tree canopy, and emergency-route resilience.",
    ],
    decisionQuestions: [
      "What happens when 98% of cars meet Euro 6—does congestion or tyre wear still harm the street?",
      "Does the legal framework withstand judicial review (e.g., Madrid Central -> Madrid 360 transition)?",
    ],
    evidenceToCollect: [
      "Scheduled independent review cycles (1-year, 3-year, 5-year) and permeable surface share.",
    ],
    failureModes: [
      "Static regulations that celebrate compliance even as SUV weight and congestion rebound.",
    ],
    engineeringSafeguards: [
      "Built-in statutory review triggers and shift from pure emissions tags to space/weight/exposure metrics.",
    ],
    exampleIndicators: [
      "Scheduled independent audit cadence",
      "Permeable green surface gain (m²)",
    ],
  },
];

export const ENGINEERING_LIFECYCLE = [
  {
    stage: 1,
    name: "Diagnose",
    detail:
      "Map baseline pollution hotspots, collision clusters, transit deserts, and socioeconomic vulnerability before choosing an instrument.",
  },
  {
    stage: 2,
    name: "Design",
    detail:
      "Select zone geometry (cordon, sector circulation, superblock, or school street), exemptions, transit upgrades, and privacy-preserving enforcement.",
  },
  {
    stage: 3,
    name: "Consult",
    detail:
      "Co-design with residents, disability advocates, small traders, delivery workers, and peripheral neighbourhoods using accessible offline + online channels.",
  },
  {
    stage: 4,
    name: "Pilot",
    detail:
      "Run time-bounded tactical trials or grace periods with paired interior/perimeter sensors to test spillover and transit load.",
  },
  {
    stage: 5,
    name: "Implement",
    detail:
      "Launch transit capacity expansions and scrappage/retrofit grants ahead of enforcement, accompanied by clear signage and warning notices.",
  },
  {
    stage: 6,
    name: "Monitor",
    detail:
      "Continuously publish weather-normalized air quality, collision, retail footfall, and displacement metrics with explicit quality flags.",
  },
  {
    stage: 7,
    name: "Audit",
    detail:
      "Commission independent equity, privacy (DPIA), and causal impact evaluations—acknowledging counterfactual uncertainty.",
  },
  {
    stage: 8,
    name: "Improve",
    detail:
      "Adapt exemptions, perimeter traffic calming, and streetscape accessibility based on appeals data and community feedback.",
  },
];

export const ETHICAL_DECISION_SEQUENCE = [
  "1. Define the problem and affected area (avoid arbitrary boundaries that shift harm next door).",
  "2. Identify stakeholders, explicitly including groups often excluded (disabled riders, night workers, renters, small traders).",
  "3. Establish baseline conditions (air quality, collisions, transit headways, vehicle ownership by income).",
  "4. Compare policy and engineering alternatives (ULEZ pricing vs physical sector circulation vs street reallocation).",
  "5. Assess benefits, burdens, rights, and risks across every group.",
  "6. Consult affected communities transparently and document what changed.",
  "7. Pilot and monitor both interior and perimeter corridors.",
  "8. Publish transparent, raw, and uncertainty-labelled results.",
  "9. Provide accessible appeals, warning periods, and corrective mechanisms.",
  "10. Reassess and adapt as fleets, climate risks, and demographics evolve.",
];

export const ZONE_TYPOLOGY = [
  {
    type: "Car-Free Zone",
    accessRule: "Private motorised vehicles prohibited except emergency, utility, and authorized accessibility/loading windows.",
    enforcement: "Physical bollards, modal filters, timed delivery windows, or targeted ANPR.",
    strengths: "Maximizes pedestrian safety, noise drop, and civic space reclamation.",
    risks: "Can isolate mobility-impaired residents or disrupt deliveries if micro-hubs and exemptions are weak.",
  },
  {
    type: "Pedestrian-Priority Zone",
    accessRule: "Pedestrians hold legal right-of-way; essential vehicles allowed at walking pace (e.g., 10–15 km/h).",
    enforcement: "Raised shared surfaces, planters, chicanes, and time-restricted access.",
    strengths: "Balances universal door-to-door accessibility with dramatic traffic calming (e.g., Superblocks).",
    risks: "Fast e-bikes/scooters and flush kerbs can create hazards for blind or low-vision pedestrians.",
  },
  {
    type: "Low-Emission Zone (LEZ)",
    accessRule: "Restricts or charges older high-emission vehicles (typically pre-Euro 4/5/6 diesel) inside a defined boundary.",
    enforcement: "ANPR cameras, windshield vignettes (Crit'Air / DGT), or manual checks.",
    strengths: "Accelerates fleet modernization across large metropolitan basins.",
    risks: "Regressive cost burden on low-income drivers unless paired with targeted scrappage grants.",
  },
  {
    type: "Ultra-Low-Emission Zone (ULEZ)",
    accessRule: "Stricter tailpipe threshold (e.g., Euro 4 petrol & Euro 6 diesel) operating 24/7 with daily non-compliance charge.",
    enforcement: "Automated ANPR camera network cross-checked against national vehicle registries.",
    strengths: "Rapidly reduces high-NOx diesel fleet share across broad urban areas (e.g., London).",
    risks: "High surveillance footprint; does not directly reduce total vehicle volume or tyre/brake PM if compliant cars replace old ones.",
  },
];

export const GLOSSARY_TERMS = [
  {
    term: "NO₂ (Nitrogen Dioxide)",
    definition:
      "A reactive gas formed primarily from fossil-fuel combustion in motor vehicles and heating; strongly linked to asthma exacerbation and respiratory inflammation. WHO 2021 guideline: 10 µg/m³ annual mean, 25 µg/m³ 24-hour mean.",
  },
  {
    term: "PM2.5 & PM10 (Particulate Matter)",
    definition:
      "Inhalable solid/liquid particles ≤ 2.5 µm (deep lung penetration) and ≤ 10 µm. Urban transport contributes via both exhaust and non-exhaust sources (brake pads, tyre wear, resuspended road dust).",
  },
  {
    term: "ANPR (Automatic Number Plate Recognition)",
    definition:
      "Optical camera and OCR technology used to enforce cordon charges or LEZ rules by matching licence plates against emissions registries. Raises privacy/retention governance requirements.",
  },
  {
    term: "Traffic Displacement (Boundary Spillover)",
    definition:
      "Phenomenon where restricting vehicles inside a zone causes drivers to reroute onto adjacent boundary roads, potentially shifting congestion and emissions to neighbouring communities.",
  },
  {
    term: "Modal Filter",
    definition:
      "A physical street barrier (bollard, planter, bus gate) that blocks private through-traffic while allowing pedestrians, cyclists, and often emergency vehicles or buses to pass.",
  },
  {
    term: "Green Gentrification",
    definition:
      "Process in which environmental upgrades (parks, pedestrianised plazas, clean-air zones) raise local property values and rents, risking displacement of lower-income residents and small shops.",
  },
  {
    term: "Counterfactual Baseline",
    definition:
      "A modelled estimate of what pollution or traffic levels would have been in the absence of a policy, used to separate policy effects from background fleet renewal and weather.",
  },
  {
    term: "Procedural Justice",
    definition:
      "Fairness in how urban transport decisions are made—who is consulted, whose evidence counts, whether disabled and marginalized residents can participate, and whether appeal rights exist.",
  },
];
