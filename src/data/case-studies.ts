import type { CaseStudy } from "@/types/urban-zone";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "chennai-pondy-bazaar",
    slug: "chennai",
    code: "CHE",
    city: "Chennai",
    country: "India",
    region: "Tamil Nadu (Northern Coastal)",
    policyName: "T. Nagar Pedestrian Plaza, GCC NMT Policy & MTC E-Bus Corridor",
    interventionType: "NMT Pedestrian Plaza",
    ethicalThemes: [
      "disability_accessibility",
      "affordability_livelihoods",
      "distributional_fairness",
      "child_health_safety",
    ],
    evidenceTier: "high",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 13.0418,
      longitude: 80.2341,
      zoom: 12,
      timezone: "Asia/Kolkata",
    },
    monitoringPoints: [
      {
        id: "che-pondy-bazaar",
        name: "T. Nagar Pondy Bazaar Pedestrian Plaza (Core)",
        stationType: "model_grid_centroid",
        latitude: 13.0405,
        longitude: 80.2337,
        notes: "700–800 m pedestrian promenade on Sir Thyagaraya Road with battery shuttle carts.",
      },
      {
        id: "che-alandur",
        name: "Alandur Bus Depot (CPCB CAAQMS)",
        stationType: "cpcb_caaqms",
        latitude: 13.0044,
        longitude: 80.2015,
        notes: "CPCB continuous monitoring station along major south-west transit corridor.",
      },
      {
        id: "che-kodungaiyur",
        name: "Kodungaiyur / Manali Belt (TNPCB CAAQMS)",
        stationType: "tnpcb_caaqms",
        latitude: 13.1409,
        longitude: 80.2489,
        notes: "North Chennai industrial & freight-exposed corridor highlighting spatial equity disparities.",
      },
    ],
    conceptualZoneRadiusKm: 4.5,
    boundaryDataNote:
      "Illustrative T. Nagar / Central Chennai corridor circle. Pondy Bazaar Pedestrian Plaza spans ~700–800 m on Sir Thyagaraya Road; not an official municipal statutory polygon.",
    summary:
      "Anchored by India's first municipal Non-Motorised Transport (NMT) Policy (2014) and the Pondy Bazaar Pedestrian Plaza (2019), paired with CUMTA multi-modal integration and MTC electric bus fleet electrification under the Tamil Nadu EV Policy 2023.",
    whatImplemented:
      "Converted ~700–800 m of congested Sir Thyagaraya Road into a barrier-free stone promenade (~₹40 crore) with 7 children's play areas, organized street-vendor spaces, underground utility ducts, battery shuttle carts, and wider Mega Streets + MTC e-bus feeder upgrades.",
    whereImplemented:
      "T. Nagar (Pondy Bazaar) in Central Chennai, extending into GCC Mega Streets (~110+ km planned) and MTC/CMRL transit corridors across Greater Chennai.",
    timeline: [
      {
        date: "2014-10",
        title: "GCC Non-Motorised Transport (NMT) Policy Adopted",
        detail: "First city in India to adopt an NMT policy, earmarking ≥60% of transport budgets for walking and cycling infrastructure.",
        verified: true,
        sourceId: "gcc-nmt-policy-2014",
      },
      {
        date: "2019-11-13",
        title: "Pondy Bazaar Pedestrian Plaza Inaugurated",
        detail: "700–800 m pedestrian-priority promenade opened with battery shuttles, play areas, and demarcated vendor zones.",
        verified: true,
        sourceId: "pondy-bazaar-plaza-2019",
      },
      {
        date: "2023",
        title: "Tamil Nadu EV Policy & MTC E-Bus Rollout",
        detail: "Set 30% electric STU bus target by 2030 alongside depot electrification and CUMTA multi-modal integration.",
        verified: true,
        sourceId: "tn-ev-policy-cumta-2023",
      },
    ],
    intendedObjectives: [
      "Reclaim hyper-congested commercial streets for pedestrians, children, elderly shoppers, and disabled visitors.",
      "Support street vendors formally instead of displacing informal livelihoods during street redesign.",
      "Reduce tailpipe NO₂ and PM2.5 along high-ridership bus corridors through MTC fleet electrification.",
    ],
    engineeringDesign: {
      accessRules: "Central Pondy Bazaar plaza restricts general private motorised traffic along the wide stone promenade; emergency vehicles, timed goods delivery, and battery shuttle carts retain structured access.",
      enforcementMechanism: "Physical bollard geometry, raised continuous footpaths, multi-level/off-street parking, and municipal street management.",
      exemptionsSummary: "Free/low-cost battery-operated shuttle carts assist elderly and mobility-impaired visitors along the 700–800 m corridor; emergency and service access maintained.",
      streetAndTransitDesign: "Integrated with T. Nagar bus terminus, Mambalam suburban rail, nearby Metro links, underground electrical/stormwater ducts, and MTC e-bus modernization.",
    },
    whoBenefits: [
      "Pedestrians, families, women, and children who previously navigated narrow, encroached kerbs beside heavy traffic.",
      "Retail shops and organized street vendors benefiting from higher dwell time and pedestrian footfall.",
      "MTC bus commuters along electrified feeder corridors.",
    ],
    whoFacesBurdens: [
      "Informal hawkers outside designated plaza stalls risking periodic enforcement crackdowns.",
      "North Chennai industrial/port neighbourhoods (Manali, Ennore, Kodungaiyur) where heavy diesel freight and industrial PM/NO₂ remain far higher than in affluent T. Nagar or Adyar.",
      "Two-wheeler commuters and shopkeepers on adjacent side streets absorbing displaced parking.",
    ],
    accessibilityAndExemptions:
      "Pondy Bazaar set a strong Tamil Nadu precedent with tactile paving, level stone crossings, and battery-powered shuttle carts; however, civic audits note uneven footpath maintenance and two-wheeler parking encroachment once outside the flagship plaza.",
    publicParticipationAndGovernance:
      "ITDP India and architecture-school user surveys during 2018–2019 documented >94% shopper support, shifting skeptical merchants toward endorsement—though citywide coordination across stormwater, TNEB, and Metro excavations remains complex.",
    privacyAndEnforcement:
      "Relies on physical street geometry and local municipal marshals rather than mass Automated Number Plate Recognition (ANPR) surveillance cameras, keeping citizen tracking minimal.",
    outcomeIndicators: [
      {
        label: "Pre-Implementation Shopper Support (ITDP Survey)",
        value: ">94%",
        unit: "surveyed shoppers supportive",
        comparisonBaseline: "2018–2019 Pondy Bazaar public surveys",
        period: "2018–2019",
        qualityStatus: "verified",
        causalCaveat: "Reflects stated preference of shoppers; does not independently measure long-term air-quality changes inside T. Nagar.",
        sourceId: "pondy-bazaar-plaza-2019",
      },
      {
        label: "NMT Budget Allocation Mandate (GCC Policy)",
        value: "≥60%",
        unit: "of municipal transport budget",
        comparisonBaseline: "Pre-2014 motorised road-widening norm",
        period: "2014 Policy Adoption",
        qualityStatus: "verified",
        causalCaveat: "Policy target; actual annual expenditure shares across all 15 Chennai zones have faced execution delays and utility-work disruptions.",
        sourceId: "gcc-nmt-policy-2014",
      },
      {
        label: "Tamil Nadu STU Electric Bus Target",
        value: "30%",
        unit: "of total STU bus fleet by 2030",
        comparisonBaseline: "2023 diesel-dominated fleet",
        period: "TN EV Policy 2023",
        qualityStatus: "verified",
        causalCaveat: "Statutory policy target; grid carbon intensity (coal vs solar/wind) determines lifecycle CO₂ reduction.",
        sourceId: "tn-ev-policy-cumta-2023",
      },
    ],
    evidenceLimitations: [
      "Lack of dedicated micro-scale pre/post NO₂ tube monitoring directly inside Pondy Bazaar compared to citywide CPCB/TNPCB stations.",
      "Sharp environmental justice gap between central/south NMT investments and north Chennai industrial/port emissions.",
    ],
    ethicalAssessment: {
      strengths: [
        "Privacy-friendly physical pedestrianisation paired with battery-shuttle disability/elderly access.",
        "Explicitly integrated formal vendor spaces rather than purging street hawkers.",
      ],
      weaknesses: [
        "Citywide execution of the 2014 NMT Policy lagged outside flagship Smart City plazas; two-wheeler footpath parking persists.",
      ],
      tradeOffs: [
        "High-visibility pedestrian upgrades in central commercial hubs versus slower relief for heavily polluted industrial/freight wards in North Chennai.",
      ],
      lessons: [
        "Pair flagship pedestrian plazas with strict two-wheeler kerb enforcement, utility duct coordination, and targeted air-quality relief in industrial wards.",
      ],
    },
    sourceIds: ["gcc-nmt-policy-2014", "pondy-bazaar-plaza-2019", "tn-ev-policy-cumta-2023", "cpcb-naaqs-tnpcb", "open-meteo-aq-api"],
  },
  {
    id: "coimbatore-race-course",
    slug: "coimbatore",
    code: "CBE",
    city: "Coimbatore",
    country: "India",
    region: "Tamil Nadu (Western Kongu)",
    policyName: "Race Course Model Road & CCMC NMT Network",
    interventionType: "Smart City NMT Corridor",
    ethicalThemes: [
      "distributional_fairness",
      "child_health_safety",
      "affordability_livelihoods",
      "disability_accessibility",
    ],
    evidenceTier: "high",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 11.0018,
      longitude: 76.9735,
      zoom: 13,
      timezone: "Asia/Kolkata",
    },
    monitoringPoints: [
      {
        id: "cbe-race-course",
        name: "Race Course Model Road (3-km NMT Loop)",
        stationType: "model_grid_centroid",
        latitude: 11.0018,
        longitude: 76.9735,
        notes: "3-km circular pedestrian & cycling smart corridor.",
      },
      {
        id: "cbe-ukkadam",
        name: "Ukkadam / Periyakulam Lakefront & Bus Interface",
        stationType: "tnpcb_caaqms",
        latitude: 10.9896,
        longitude: 76.9602,
        notes: "High-density southern arterial & Smart City lakefront eco-mobility node.",
      },
      {
        id: "cbe-sidco",
        name: "SIDCO Kurichi Industrial Monitoring Zone",
        stationType: "cpcb_caaqms",
        latitude: 10.9424,
        longitude: 76.9789,
        notes: "Industrial foundry/manufacturing particulate monitoring reference.",
      },
    ],
    conceptualZoneRadiusKm: 3.5,
    boundaryDataNote:
      "Illustrative radius around Race Course Road & central Coimbatore NMT corridors. Not a statutory vehicle restriction polygon.",
    summary:
      "Coimbatore City Municipal Corporation (CCMC) transformed the 3-km Race Course loop under the Smart Cities Mission into a pedestrian-and-cycling-first corridor, complemented by a citywide NMT Network Plan and the Kovai Junction Transformation Programme.",
    whatImplemented:
      "Wide segregated pedestrian walkways, dedicated cycle tracks, open-air fitness pockets, landscaped shading, smart LED lighting, demarcated vending spaces, and geometric intersection calming across high-risk junctions.",
    whereImplemented:
      "3-km circular Race Course Road, lakefront promenades, and major Kovai junctions within CCMC limits.",
    timeline: [
      {
        date: "2019–2021",
        title: "Race Course Model Road Redesign",
        detail: "Reallocated road cross-section to segregated walkways, cycle paths, and shaded civic amenities under Smart Cities Mission.",
        verified: true,
        sourceId: "coimbatore-nmt-racecourse",
      },
      {
        date: "2022",
        title: "CCMC NMT Network Plan & Kovai Junction Programme",
        detail: "Prioritized dozens of pedestrian hotspots and intersection geometry upgrades across Coimbatore.",
        verified: true,
        sourceId: "coimbatore-nmt-racecourse",
      },
    ],
    intendedObjectives: [
      "Create safe, continuous walking and cycling loops insulated from high-speed arterial traffic.",
      "Reduce pedestrian crossing risks at complex multi-arm Coimbatore junctions.",
      "Promote low-carbon recreational and commuter active mobility.",
    ],
    engineeringDesign: {
      accessRules: "Motorised lanes narrowed and speed-calmed while dedicating wide outer rings to pedestrians, cyclists, and demarcated vendors.",
      enforcementMechanism: "Physical kerb segregation, bollards, raised table crossings, and traffic police enforcement.",
      exemptionsSummary: "Full emergency, resident driveway, and accessible drop-off points preserved along the circular corridor.",
      streetAndTransitDesign: "Combines segregated NMT tracks with shaded tree canopy, stormwater drains, and lakefront trails.",
    },
    whoBenefits: [
      "Morning walkers, senior citizens, women, children, and recreational cyclists gaining safe off-carriageway space.",
      "Pedestrians navigating redesigned Kovai junctions with shorter crossing distances.",
    ],
    whoFacesBurdens: [
      "Working-class industrial corridors (e.g., SIDCO, Pollachi/Avinashi highway edges) that received less NMT investment than affluent Race Course.",
      "Street vendors and micro-retailers facing strict demarcation rules or monsoon drainage bottlenecks.",
    ],
    accessibilityAndExemptions:
      "Continuous level footpaths and benches improved comfort for older walkers, though missing tactile continuity and unauthorized two-wheeler parking on cycle tracks periodically reduce utility.",
    publicParticipationAndGovernance:
      "Led by CCMC and Coimbatore Smart City Limited with technical assistance from NIUA and ITDP India; strong civic engagement from walking clubs and neighbourhood associations.",
    privacyAndEnforcement:
      "Physical street geometry and bollards enforce modal separation with minimal digital surveillance.",
    outcomeIndicators: [
      {
        label: "Race Course NMT Corridor Length",
        value: "3.0 km",
        unit: "circular NMT loop",
        comparisonBaseline: "Prior car-dominated arterial cross-section",
        period: "2021–2022",
        qualityStatus: "verified",
        causalCaveat: "Measures built infrastructure; commuter modal-shift share outside recreational peak hours requires longitudinal counts.",
        sourceId: "coimbatore-nmt-racecourse",
      },
    ],
    evidenceLimitations: [
      "Limited longitudinal air-quality attribution isolating NMT corridors from industrial foundry and highway emissions.",
      "Monsoon waterlogging and maintenance of cycle-track bollards require continuous municipal funding.",
    ],
    ethicalAssessment: {
      strengths: [
        "Tangible public-health and safety gains for seniors, women, and families at neighbourhood scale.",
        "Junction redesigns proactively target pedestrian fatality risk.",
      ],
      weaknesses: [
        "Spatial concentration in affluent Race Course risks 'showcase urbanism' unless extended to industrial/outer commuter wards.",
      ],
      tradeOffs: [
        "Dedicated recreational & NMT quality in central wards versus high-volume bus/freight decarbonization on industrial corridors.",
      ],
      lessons: [
        "Scale Model Road standards from central showpiece avenues into high-density worker and school corridors across outer Coimbatore.",
      ],
    },
    sourceIds: ["coimbatore-nmt-racecourse", "tn-ev-policy-cumta-2023", "cpcb-naaqs-tnpcb", "open-meteo-aq-api"],
  },
  {
    id: "madurai-temple-precinct",
    slug: "madurai",
    code: "MDU",
    city: "Madurai",
    country: "India",
    region: "Tamil Nadu (Southern Vaigai)",
    policyName: "Meenakshi Temple Precinct Pedestrianisation & Heritage Ring Streets",
    interventionType: "Temple Precinct Pedestrianisation",
    ethicalThemes: [
      "disability_accessibility",
      "affordability_livelihoods",
      "traffic_displacement",
      "public_participation",
    ],
    evidenceTier: "moderate",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 9.9195,
      longitude: 78.1193,
      zoom: 14,
      timezone: "Asia/Kolkata",
    },
    monitoringPoints: [
      {
        id: "mdu-temple-core",
        name: "Meenakshi Amman Temple Concentric Core (Chithirai Streets)",
        stationType: "model_grid_centroid",
        latitude: 9.9195,
        longitude: 78.1193,
        notes: "Pedestrian-priority concentric heritage core.",
      },
      {
        id: "mdu-periyar",
        name: "Periyar Bus Stand / Town Hall Urban Corridor",
        stationType: "tnpcb_caaqms",
        latitude: 9.9154,
        longitude: 78.1135,
        notes: "Major transit and commercial interface west of temple core.",
      },
    ],
    conceptualZoneRadiusKm: 1.8,
    boundaryDataNote:
      "Illustrative concentric temple-precinct focus (Chithirai, Avani Moola, and Masi streets). Not an official legal boundary.",
    summary:
      "Madurai's Smart City Area-Based Development redesigned the ancient concentric streets encircling Sri Meenakshi Sundareswarar Temple—upgrading stone pedestrian platforms, burying overhead cables, and calming motorised traffic for tens of thousands of daily pilgrims and traders.",
    whatImplemented:
      "Stone-paved continuous pedestrian walkways, underground utility cabling, one-way traffic-calming loops, and a planned Heritage Pathway connecting 12 historical monuments.",
    whereImplemented:
      "Chithirai, Velli Veethi, Avani Moola, and Masi concentric streets in central Madurai.",
    timeline: [
      {
        date: "2018–2022",
        title: "Temple Precinct ABD Streetscape Redesign",
        detail: "Upgraded concentric temple streets with pedestrian platforms and underground utilities under Smart Cities Mission.",
        verified: true,
        sourceId: "madurai-smartcity-temple",
      },
    ],
    intendedObjectives: [
      "Protect high-density pilgrim and resident foot traffic from chaotic vehicular mixing in narrow historic lanes.",
      "Improve heritage tourism walkability and emergency access lanes.",
    ],
    engineeringDesign: {
      accessRules: "Pedestrian-priority inner Chithirai ring with one-way calming and restricted private vehicle entry during peak festival/pilgrim hours.",
      enforcementMechanism: "Traffic-police barricades, one-way street geometry, and stone kerb demarcation.",
      exemptionsSummary: "Emergency vehicles, temple logistics, and timed commercial goods carts permitted; battery/e-rickshaw feeder transfers support elderly pilgrims from outer Periyar transit hub.",
      streetAndTransitDesign: "Concentric pedestrian walkways linked to Periyar Bus Stand upgrades and Heritage Pathway signage.",
    },
    whoBenefits: [
      "Pilgrims, elderly devotees, and local families walking through the temple precinct.",
      "Heritage hospitality and textile/flower merchants attracting higher footfall.",
    ],
    whoFacesBurdens: [
      "Small shopkeepers and wholesale traders inside Masi/Avani Moola streets adjusting to timed goods loading.",
      "Outer ring streets absorbing diverted auto-rickshaws and tourist buses.",
    ],
    accessibilityAndExemptions:
      "Smooth stone paving improved step-free movement over uneven asphalt, though scorching afternoon Tamil Nadu heat and occasional encroachment by informal stalls challenge elderly and visually impaired pedestrians.",
    publicParticipationAndGovernance:
      "Implemented by Madurai City Municipal Corporation under Tamil Nadu Smart Cities Mission with periodic consultations alongside temple authorities and trader associations.",
    privacyAndEnforcement:
      "Managed primarily via physical street geometry and municipal/traffic-police stewardship rather than automated surveillance tolls.",
    outcomeIndicators: [
      {
        label: "Historic Concentric Street Rings Upgraded",
        value: "4 Rings",
        unit: "Chithirai, Velli, Avani Moola, Masi",
        comparisonBaseline: "Unseparated narrow historic carriageways",
        period: "2018–2022 ABD Phase",
        qualityStatus: "verified",
        causalCaveat: "Infrastructure milestone verified; quantitative micro-level NO₂ and footfall before/after studies are limited in public records.",
        sourceId: "madurai-smartcity-temple",
      },
    ],
    evidenceLimitations: [
      "Publicly available pre/post air-quality and collision counts specifically inside Chithirai streets are sparse.",
      "Maintenance of encroachment-free walkways and shaded cooling structures remains an ongoing challenge.",
    ],
    ethicalAssessment: {
      strengths: [
        "Demonstrates how historic Indian temple cities can prioritize massive pedestrian flows without erasing traditional commerce.",
      ],
      weaknesses: [
        "Insufficient shade/water-cooling integration for 40°C+ summer months and intermittent walkway encroachment.",
      ],
      tradeOffs: [
        "Calm, safe interior Chithirai streets versus concentrated auto-rickshaw and bus congestion on outer Masi/Periyar edges.",
      ],
      lessons: [
        "Integrate thermal comfort (tree canopy, cool roofs, misting/drinking water) and last-mile e-cart transfers from day one in hot-climate pedestrian zones.",
      ],
    },
    sourceIds: ["madurai-smartcity-temple", "tn-ev-policy-cumta-2023", "cpcb-naaqs-tnpcb", "open-meteo-aq-api"],
  },
  {
    id: "trichy-smart-corridors",
    slug: "trichy",
    code: "TRY",
    city: "Tiruchirappalli",
    country: "India",
    region: "Tamil Nadu (Central Cauvery)",
    policyName: "Trichy Smart City Pedestrian Corridors & TNPCB Research Monitoring",
    interventionType: "EV Transit & Clean Corridor",
    ethicalThemes: [
      "disability_accessibility",
      "public_participation",
      "distributional_fairness",
      "child_health_safety",
    ],
    evidenceTier: "moderate",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 10.8270,
      longitude: 78.6915,
      zoom: 12,
      timezone: "Asia/Kolkata",
    },
    monitoringPoints: [
      {
        id: "try-chatram-core",
        name: "Chatram Bus Stand / Rockfort Commercial Core",
        stationType: "model_grid_centroid",
        latitude: 10.8270,
        longitude: 78.6915,
        notes: "Primary transit-commercial pedestrian upgrade corridor.",
      },
      {
        id: "try-bdu-caaqms",
        name: "Bharathidasan University (TNPCB CAAQMS Research Node)",
        stationType: "tnpcb_caaqms",
        latitude: 10.6766,
        longitude: 78.7429,
        notes: "TNPCB-funded university CAAQMS monitoring air pollutants & meteorology.",
      },
    ],
    conceptualZoneRadiusKm: 3.0,
    boundaryDataNote:
      "Illustrative focus around Chatram/Rockfort commercial core. Exact Smart City street alignments are maintained by Tiruchirappalli City Corporation.",
    summary:
      "Tiruchirappalli paired Smart Cities continuous footpath and transit-hub upgrades with a dedicated TNPCB-funded Continuous Ambient Air Quality Monitoring Station (CAAQMS) at Bharathidasan University for scientific environmental tracking.",
    whatImplemented:
      "Continuous accessible footpaths linking major bus/commercial nodes, stormwater integration, barrier-free crossings, and academic-government CAAQMS ambient air tracking.",
    whereImplemented:
      "Core commercial and transit-adjacent corridors in Tiruchirappalli alongside TNPCB monitoring at Bharathidasan University.",
    timeline: [
      {
        date: "2019–2023",
        title: "Smart City Footpath & Transit Corridor Works",
        detail: "Upgraded pedestrian walkways and accessibility features around core commercial and bus-interchange zones.",
        verified: true,
        sourceId: "trichy-smartcity-bdu",
      },
    ],
    intendedObjectives: [
      "Ensure differently-abled and elderly commuters have step-free links between buses and commercial markets.",
      "Build transparent scientific air-quality telemetry capacity through university-TNPCB collaboration.",
    ],
    engineeringDesign: {
      accessRules: "Prioritizes separated pedestrian right-of-way along busy bus-feeder streets while preserving bus and emergency priority.",
      enforcementMechanism: "Raised kerbs, pedestrian guardrails at busy junctions, and municipal encroachment patrols.",
      exemptionsSummary: "Accessible kerb ramps and bus-bay boarding platforms built for wheelchair and low-vision users.",
      streetAndTransitDesign: "Connects Chatram/Central bus corridors with continuous stormwater-integrated footpaths.",
    },
    whoBenefits: [
      "Daily bus commuters, students, senior citizens, and differently-abled pedestrians navigating central Trichy.",
      "Researchers and regulators accessing open scientific CAAQMS data.",
    ],
    whoFacesBurdens: [
      "Informal market vendors and auto stands displaced from kerb edges during footpath widening.",
      "Peripheral industrial/quarry corridors outside central Smart City boundaries.",
    ],
    accessibilityAndExemptions:
      "Explicit focus on barrier-free walkways for differently-abled citizens, though consistent tactile tile maintenance across monsoon seasons remains critical.",
    publicParticipationAndGovernance:
      "Trichy Corporation worked with state Smart Cities agencies and Bharathidasan University, illustrating how public universities can strengthen independent environmental auditing.",
    privacyAndEnforcement:
      "Zero intrusive citizen tracking; monitoring focuses strictly on ambient air chemistry and meteorology.",
    outcomeIndicators: [
      {
        label: "Academic-TNPCB CAAQMS Integration",
        value: "Active",
        unit: "continuous monitoring node",
        comparisonBaseline: "Prior periodic manual sampling only",
        period: "2023–Present",
        qualityStatus: "verified",
        causalCaveat: "University campus station captures regional background well but reads lower than busy Rockfort/Junction kerbside traffic.",
        sourceId: "trichy-smartcity-bdu",
      },
    ],
    evidenceLimitations: [
      "University-sited CAAQMS cannot directly represent kerbside NO₂ spikes in congested market streets.",
      "Need disaggregated collision and walking mode-share audits post-construction.",
    ],
    ethicalAssessment: {
      strengths: [
        "Embedding a CAAQMS at a public university strengthens independent scientific transparency.",
        "Focuses on everyday bus-to-footpath connectivity rather than isolated luxury plazas.",
      ],
      weaknesses: [
        "Single background station understates kerbside exposure for street vendors and traffic police.",
      ],
      tradeOffs: [
        "Reclaiming kerb space for accessible footpaths versus competing demand from informal hawkers and short-term two-wheeler parking.",
      ],
      lessons: [
        "Pair university background CAAQMS stations with kerbside passive samplers in high-density market streets.",
      ],
    },
    sourceIds: ["trichy-smartcity-bdu", "cpcb-naaqs-tnpcb", "open-meteo-aq-api"],
  },
  {
    id: "salem-smart-roads",
    slug: "salem",
    code: "SLM",
    city: "Salem",
    country: "India",
    region: "Tamil Nadu (North-Western)",
    policyName: "Salem Model Smart Roads & Organized Parking Corridors",
    interventionType: "Smart Road & Freight Control",
    ethicalThemes: [
      "traffic_displacement",
      "affordability_livelihoods",
      "distributional_fairness",
    ],
    evidenceTier: "moderate",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 11.6643,
      longitude: 78.1460,
      zoom: 12,
      timezone: "Asia/Kolkata",
    },
    monitoringPoints: [
      {
        id: "slm-core",
        name: "Salem Old Bus Stand / Smart Road Commercial Core",
        stationType: "model_grid_centroid",
        latitude: 11.6643,
        longitude: 78.1460,
        notes: "Smart Cities model road and bus-terminal pedestrian corridor.",
      },
      {
        id: "slm-highway",
        name: "Salem Highway & Industrial Particulate Corridor",
        stationType: "tnpcb_caaqms",
        latitude: 11.6782,
        longitude: 78.1214,
        notes: "Tracks vehicular NH-corridor and regional steel/manufacturing dust.",
      },
    ],
    conceptualZoneRadiusKm: 3.0,
    boundaryDataNote:
      "Illustrative focus around Salem commercial & bus-stand Smart Road corridors.",
    summary:
      "Salem Corporation developed model smart roads under the Smart Cities Mission & TUFIDCO, combining structured pedestrian paths, cycle lanes, and organized off-street parking bays while TNPCB CAAQMS tracks highway and industrial emissions.",
    whatImplemented:
      "Model smart road cross-sections with footpaths, cycling tracks, organized parking bays, and modernized bus-stand access.",
    whereImplemented:
      "Commercial core around Salem Old Bus Stand and key arterial smart roads.",
    timeline: [
      {
        date: "2019–2023",
        title: "Salem Smart Roads & Bus Stand Modernization",
        detail: "Constructed structured pedestrian paths, cycle lanes, and off-street parking bays to decongest commercial centres.",
        verified: true,
        sourceId: "salem-smartcity-roads",
      },
    ],
    intendedObjectives: [
      "Separate chaotic on-street parking from pedestrian walkways in busy retail districts.",
      "Improve bus-terminal safety and monitor particulate burden near industrial/highway corridors.",
    ],
    engineeringDesign: {
      accessRules: "Restricts haphazard kerb parking through demarcated bays and continuous raised sidewalks.",
      enforcementMechanism: "Physical kerb design, off-street multi-level/bay parking, and municipal traffic regulation.",
      exemptionsSummary: "Dedicated drop-off zones at bus terminals and commercial loading bays.",
      streetAndTransitDesign: "Integrates pedestrian footpaths, cycle lanes, and stormwater drains along arterial corridors.",
    },
    whoBenefits: [
      "Bus passengers and pedestrians moving around the congested Old Bus Stand and central markets.",
    ],
    whoFacesBurdens: [
      "Roadside workers, freight handlers, and outer industrial-belt residents facing elevated PM10/PM2.5 from steel/highway traffic that central smart roads alone cannot resolve.",
      "Small shopkeepers sensitive to parking reorganization.",
    ],
    accessibilityAndExemptions:
      "Continuous walkways improve safety over unorganized roadside shoulders, though enforcement against parked two-wheelers on cycle lanes remains inconsistent.",
    publicParticipationAndGovernance:
      "Executed by Salem City Municipal Corporation and TUFIDCO; public communication focused on congestion relief and commercial access.",
    privacyAndEnforcement:
      "Non-intrusive street geometry and local parking management.",
    outcomeIndicators: [
      {
        label: "India CPCB NAAQS 24h PM10 Benchmark",
        value: "100 µg/m³",
        unit: "statutory limit (WHO 2021: 45 µg/m³)",
        comparisonBaseline: "CPCB vs WHO health threshold",
        period: "Current Live Feed",
        qualityStatus: "verified",
        causalCaveat: "Salem's ambient PM10 reflects combined highway freight, steel/mineral industry, and road dust—not urban traffic alone.",
        sourceId: "cpcb-naaqs-tnpcb",
      },
    ],
    evidenceLimitations: [
      "Limited publicly published evaluations quantifying cycling mode-share uptake on Salem smart roads.",
      "Heavy highway freight requires regional bypass & emissions enforcement beyond municipal street design.",
    ],
    ethicalAssessment: {
      strengths: [
        "Addresses on-street parking chaos as a prerequisite for reclaiming pedestrian space.",
      ],
      weaknesses: [
        "Cycle lanes risk becoming overflow parking strips without physical bollards and consistent policing.",
      ],
      tradeOffs: [
        "Focusing investment on central retail smart roads versus tackling industrial/highway particulate exposure in outer wards.",
      ],
      lessons: [
        "In industrial-highway cities, pair municipal NMT upgrades with heavy-duty freight routing and industrial dust controls.",
      ],
    },
    sourceIds: ["salem-smartcity-roads", "cpcb-naaqs-tnpcb", "open-meteo-aq-api"],
  },
  {
    id: "thoothukudi-healthy-streets",
    slug: "thoothukudi",
    code: "TTK",
    city: "Thoothukudi",
    country: "India",
    region: "Tamil Nadu (Southern Coastal)",
    policyName: "Thoothukudi Healthy Streets & Coastal NMT Footpath Programme",
    interventionType: "Healthy Streets & Coastal NMT",
    ethicalThemes: [
      "distributional_fairness",
      "disability_accessibility",
      "child_health_safety",
    ],
    evidenceTier: "emerging",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 8.7642,
      longitude: 78.1348,
      zoom: 12,
      timezone: "Asia/Kolkata",
    },
    monitoringPoints: [
      {
        id: "ttk-core",
        name: "Thoothukudi Commercial Core (Healthy Streets NMT)",
        stationType: "model_grid_centroid",
        latitude: 8.7642,
        longitude: 78.1348,
        notes: "Anti-slip continuous footpaths and off-street parking zones.",
      },
      {
        id: "ttk-port-edge",
        name: "Coastal & Port-Corridor Environmental Edge",
        stationType: "tnpcb_caaqms",
        latitude: 8.7536,
        longitude: 78.1725,
        notes: "Represents port-logistics freight and industrial coastal interface.",
      },
    ],
    conceptualZoneRadiusKm: 3.0,
    boundaryDataNote:
      "Illustrative coastal municipal core scope. Does not depict statutory port or industrial zoning boundaries.",
    summary:
      "Under the Smart Cities Healthy Streets framework, Thoothukudi Municipal Corporation upgraded commercial corridors with wide, continuous anti-slip footpaths and organized off-street parking alongside coastal TNPCB air-quality oversight.",
    whatImplemented:
      "Wide anti-slip pedestrian walkways, shaded crossings, off-street parking bays, and coastal environmental monitoring.",
    whereImplemented:
      "Central commercial streets and transit corridors in Thoothukudi.",
    timeline: [
      {
        date: "2020–2023",
        title: "Healthy Streets & Anti-Slip NMT Walkways",
        detail: "Constructed wide barrier-free footpaths and off-street parking to keep walkways obstruction-free.",
        verified: true,
        sourceId: "thoothukudi-healthy-streets",
      },
    ],
    intendedObjectives: [
      "Provide safe, slip-resistant walkways for elderly residents, schoolchildren, and coastal commuters.",
      "Eliminate illegal footpath parking via dedicated off-street bays.",
    ],
    engineeringDesign: {
      accessRules: "Keeps pedestrian walkways strictly vehicle-free through raised kerbs and designated off-street parking lots.",
      enforcementMechanism: "Physical anti-encroachment kerb geometry and municipal monitoring.",
      exemptionsSummary: "Barrier-free ramped crossings for wheelchair users and emergency access lanes.",
      streetAndTransitDesign: "Anti-slip paving suited to coastal humidity/monsoon rain, paired with shaded street segments.",
    },
    whoBenefits: [
      "Pedestrians, schoolchildren, and older adults gaining safer, non-slip walking surfaces.",
    ],
    whoFacesBurdens: [
      "Communities near port-logistics freight arteries and coastal industrial corridors facing heavy-vehicle dust and emissions.",
    ],
    accessibilityAndExemptions:
      "Anti-slip paving and barrier-free ramps directly improve safety for elderly and mobility-impaired walkers during coastal rains.",
    publicParticipationAndGovernance:
      "Administered by Thoothukudi City Municipal Corporation under Smart Cities Mission alongside TNPCB environmental compliance.",
    privacyAndEnforcement:
      "Physical infrastructure design avoids invasive digital surveillance.",
    outcomeIndicators: [
      {
        label: "WHO 2021 vs CPCB NAAQS Gap (PM2.5 24h)",
        value: "15 vs 60",
        unit: "µg/m³ (WHO vs India NAAQS)",
        comparisonBaseline: "Regulatory vs health-based standard",
        period: "Live CAMS Context",
        qualityStatus: "verified",
        causalCaveat: "Highlights why meeting national CPCB standards does not automatically guarantee WHO health-safe air.",
        sourceId: "who-aqg-2021",
      },
    ],
    evidenceLimitations: [
      "Sparse peer-reviewed longitudinal health and traffic-displacement studies specifically evaluating Thoothukudi's NMT works.",
      "Coastal wind dispersion can mask localized port-freight spikes on coarse atmospheric grids.",
    ],
    ethicalAssessment: {
      strengths: [
        "Attention to climate-appropriate anti-slip materials and barrier-free geometry in a humid coastal city.",
      ],
      weaknesses: [
        "Requires stronger integration with port-freight electrification and public bus frequency.",
      ],
      tradeOffs: [
        "Retail-corridor walkability gains versus persistent heavy-freight diesel exposure near coastal logistics routes.",
      ],
      lessons: [
        "Even smaller coastal Smart Cities benefit from NMT design—but must integrate port/freight emissions into urban air governance.",
      ],
    },
    sourceIds: ["thoothukudi-healthy-streets", "cpcb-naaqs-tnpcb", "who-aqg-2021", "open-meteo-aq-api"],
  },
];

export const CASE_STUDY_BY_SLUG: Record<string, CaseStudy> = Object.fromEntries(
  CASE_STUDIES.map((cs) => [cs.slug, cs])
);
