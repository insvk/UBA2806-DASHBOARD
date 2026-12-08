import type { CaseStudy } from "@/types/urban-zone";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "london-ulez",
    slug: "london",
    code: "LON",
    city: "London",
    country: "United Kingdom",
    region: "Western Europe",
    policyName: "London Ultra Low Emission Zone (ULEZ)",
    interventionType: "ULEZ",
    ethicalThemes: [
      "affordability_livelihoods",
      "distributional_fairness",
      "privacy_surveillance",
      "disability_accessibility",
    ],
    evidenceTier: "high",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 51.5074,
      longitude: -0.1278,
      zoom: 11,
      timezone: "Europe/London",
    },
    monitoringPoints: [
      {
        id: "lon-marylebone",
        name: "Central London Urban Grid (Marylebone / West End)",
        stationType: "model_grid_centroid",
        latitude: 51.5225,
        longitude: -0.1546,
        notes: "High-traffic inner-city arterial reference coordinate; CAMS grid reflects urban background.",
      },
      {
        id: "lon-bloomsbury",
        name: "Bloomsbury Urban Background Reference",
        stationType: "urban_background",
        latitude: 51.5223,
        longitude: -0.1259,
        notes: "Central London background reference location.",
      },
      {
        id: "lon-outer-boundary",
        name: "Outer London Boundary Corridor (Croydon / M25 Fringe)",
        stationType: "roadside",
        latitude: 51.3762,
        longitude: -0.0982,
        notes: "Represents outer-borough compliance & transit-dependency transition area.",
      },
    ],
    conceptualZoneRadiusKm: 18,
    boundaryDataNote:
      "Illustrative conceptual circle around Greater London centre. Exact statutory Greater London ULEZ polygon should be sourced directly from TfL GIS open data before legal or boundary-level analysis.",
    summary:
      "A 24/7 emissions-standard cordon requiring Euro 4 petrol and Euro 6 diesel compliance (or a £12.50 daily charge), scaled in three phases from central London (2019) to all Greater London boroughs (2023).",
    whatImplemented:
      "Daily charge (£12.50 for cars/vans) on vehicles failing Euro 4 (petrol) or Euro 6 (diesel) standards, paired with a £210M+ vehicle scrappage and retrofit grant programme and bus fleet electrification.",
    whereImplemented:
      "Central London (2019), expanded to the North/South Circular Roads (2021), and expanded across all 32 London boroughs and the City of London (August 2023).",
    timeline: [
      {
        date: "2019-04-08",
        title: "Central London ULEZ Launch",
        detail: "Replaced the T-Charge 24/7 within the existing Congestion Charge boundary.",
        verified: true,
        sourceId: "tfl-ulez-2023-2024",
      },
      {
        date: "2021-10-25",
        title: "Inner London Expansion",
        detail: "Expanded ~18x in area up to the North and South Circular roads.",
        verified: true,
        sourceId: "gla-ulez-inner-2022",
      },
      {
        date: "2023-08-29",
        title: "London-Wide Expansion",
        detail: "Extended across all Greater London boroughs alongside expanded scrappage grants.",
        verified: true,
        sourceId: "tfl-ulez-2023-2024",
      },
    ],
    intendedObjectives: [
      "Accelerate retirement or replacement of high-NOx pre-Euro 6 diesel vehicles.",
      "Reduce roadside NO₂ exceedances across inner and outer London boroughs.",
      "Protect children's and vulnerable residents' respiratory health without a blanket car ban.",
    ],
    engineeringDesign: {
      accessRules: "Open 24/7 to all compliant vehicles (Euro 4 petrol, Euro 6 diesel, zero-emission); £12.50/day charge for non-compliant light vehicles.",
      enforcementMechanism: "Automated ANPR camera network cross-referenced against DVLA emissions database.",
      exemptionsSummary: "Grace periods and exemptions for disabled tax-class vehicles, wheelchair-accessible vehicles, NHS patient transport, historic vehicles (40+ years), and community minibuses.",
      streetAndTransitDesign: "Does not physically remove road space; relies on fleet standards alongside London bus upgrades (Euro VI / zero-emission) and rail/Overground alternatives.",
    },
    whoBenefits: [
      "Residents living near heavily trafficked urban roads, where roadside NO₂ concentrations declined fastest.",
      "Children attending schools along main inner and outer arterial corridors.",
      "Zero-emission and compliant bus passengers benefiting from fleet modernization.",
    ],
    whoFacesBurdens: [
      "Lower-income outer-borough commuters and shift workers where orbital bus/rail links are sparser than central Tube lines.",
      "Small tradespeople, sole-trader vans, and care workers facing vehicle replacement costs despite scrappage caps.",
      "Residents just outside the Greater London boundary facing potential boundary rerouting or ineligible for London-only scrappage grants.",
    ],
    accessibilityAndExemptions:
      "Disabled tax-class and wheelchair-accessible vehicles received multi-year grace periods and exemptions; however, critics noted that some disabled drivers relying on older adapted family vehicles outside narrow tax-class definitions faced administrative hurdles.",
    publicParticipationAndGovernance:
      "Administered by Transport for London (TfL) and the Greater London Authority (GLA). Public consultations preceded each expansion, though outer-borough political opposition and legal challenges (High Court, July 2023) highlighted intense contestation over outer-London fairness.",
    privacyAndEnforcement:
      "Relies on dense ANPR camera networks. While TfL states non-chargeable reads are purged under statutory data protection policies, civil-liberty advocates raise ongoing concerns regarding mass ANPR infrastructure expansion and vandalism.",
    outcomeIndicators: [
      {
        label: "London-Wide Roadside NO₂ (vs no-ULEZ counterfactual)",
        value: "-27%",
        unit: "relative reduction",
        comparisonBaseline: "Modelled counterfactual without ULEZ",
        period: "2023–2024 One-Year Report",
        qualityStatus: "verified",
        causalCaveat: "Counterfactual modelling separates ULEZ impact from background fleet turnover; independent researchers debate exact attribution magnitude.",
        sourceId: "tfl-ulez-2023-2024",
      },
      {
        label: "Central London Roadside NO₂ (Inner Expansion Report)",
        value: "-46%",
        unit: "relative reduction",
        comparisonBaseline: "Modelled no-ULEZ baseline",
        period: "2021–2022 First-Year Report",
        qualityStatus: "verified",
        causalCaveat: "Includes cumulative central ULEZ effects since 2019 plus pandemic travel pattern shifts accounted for via control sites.",
        sourceId: "gla-ulez-inner-2022",
      },
      {
        label: "City-Wide Vehicle Compliance Share",
        value: "~97%",
        unit: "% of observed vehicles",
        comparisonBaseline: "Pre-expansion outer London baseline",
        period: "2024",
        qualityStatus: "verified",
        causalCaveat: "Compliance reflects tailpipe Euro standards; does not measure total vehicle-kilometres or non-exhaust PM from tyre/brake wear.",
        sourceId: "tfl-ulez-2023-2024",
      },
    ],
    evidenceLimitations: [
      "ULEZ targets tailpipe emissions (NOx/PM) rather than total congestion or non-exhaust brake/tyre particulates from heavier compliant vehicles.",
      "Outer-London transit alternatives remain uneven compared to Zone 1–2 rail density.",
      "Long-term causal separation from national fleet electrification requires multi-year independent replication.",
    ],
    ethicalAssessment: {
      strengths: [
        "Clear, transparent compliance checker and predictable phased timeline (2019 -> 2021 -> 2023).",
        "Substantial scrappage funding paired with exemptions for disabled vehicle classes.",
        "Regularly published TfL evaluation reports with interior and counterfactual data.",
      ],
      weaknesses: [
        "Outer-London orbital public transport gaps left some shift workers with limited non-car options.",
        "Flat £12.50 daily fee is proportionally heavier on low-income drivers than wealthy owners of new SUVs.",
      ],
      tradeOffs: [
        "Rapid citywide fleet turnover via pricing & ANPR versus higher camera surveillance footprint and political friction at the suburban boundary.",
      ],
      lessons: [
        "Pair emissions pricing with cross-boundary scrappage eligibility and orbital bus investments BEFORE expanding into car-dependent suburbs.",
      ],
    },
    sourceIds: ["tfl-ulez-2023-2024", "gla-ulez-inner-2022", "who-aqg-2021", "open-meteo-aq-api"],
  },
  {
    id: "madrid-360",
    slug: "madrid",
    code: "MAD",
    city: "Madrid",
    country: "Spain",
    region: "Southern Europe",
    policyName: "Madrid Central / Madrid 360 Low-Emission Strategy",
    interventionType: "LEZ",
    ethicalThemes: [
      "public_participation",
      "affordability_livelihoods",
      "privacy_surveillance",
      "distributional_fairness",
    ],
    evidenceTier: "high",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 40.4168,
      longitude: -3.7038,
      zoom: 12,
      timezone: "Europe/Madrid",
    },
    monitoringPoints: [
      {
        id: "mad-centro",
        name: "Centro District (ZBEDEP Distrito Centro)",
        stationType: "urban_background",
        latitude: 40.4168,
        longitude: -3.7038,
        notes: "Historic core covered by strict non-resident entry restrictions.",
      },
      {
        id: "mad-plaza-eliptica",
        name: "Plaza Elíptica (Southern M-30 Corridor)",
        stationType: "roadside",
        latitude: 40.3847,
        longitude: -3.7186,
        notes: "Historically one of Madrid's highest NO₂ exceedance hotspots; designated Special Protection LEZ.",
      },
    ],
    conceptualZoneRadiusKm: 8,
    boundaryDataNote:
      "Conceptual radius covering Distrito Centro and M-30 ring context. Official ZBEDEP boundaries follow specific street perimeters published by Ayuntamiento de Madrid.",
    summary:
      "A politically contested evolution from Madrid Central (2018) to Madrid 360 (2019–2025), combining DGT environmental-label restrictions across the M-30 and citywide with fleet electrification.",
    whatImplemented:
      "Phased access bans for unlabelled (Category A) non-resident vehicles inside the M-30 ring (from Jan 2022) and across the entire municipality (2024–2025), plus stricter Centro and Plaza Elíptica special-protection zones.",
    whereImplemented:
      "Distrito Centro (4.72 km² core), Plaza Elíptica corridor, inside the M-30 ring road, and progressively all Madrid municipal districts.",
    timeline: [
      {
        date: "2018-11-30",
        title: "Madrid Central Launch",
        detail: "Core central low-emission zone restricting non-resident private cars.",
        verified: true,
        sourceId: "madrid-360-official",
      },
      {
        date: "2019-09",
        title: "Madrid 360 Strategy Unveiled",
        detail: "Successor framework retaining central restrictions while integrating municipal bus electrification and grants after court challenges to Madrid Central.",
        verified: true,
        sourceId: "madrid-360-official",
      },
      {
        date: "2022-01-01",
        title: "M-30 Category-A Restriction Phase",
        detail: "Prohibited non-resident vehicles without DGT environmental badges inside the M-30 ring.",
        verified: true,
        sourceId: "madrid-360-official",
      },
    ],
    intendedObjectives: [
      "Bring Madrid into compliance with European Union NO₂ limit values after repeated infringement warnings.",
      "Reduce chronic pollution hotspots such as Plaza Elíptica in southern Madrid.",
      "Replace diesel municipal buses with electric and CNG vehicles while expanding cycle lanes.",
    ],
    engineeringDesign: {
      accessRules: "Tied to Spain's DGT windshield sticker taxonomy (0, ECO, C, B, and unlabelled A); progressively phases out unlabelled older petrol/diesel vehicles.",
      enforcementMechanism: "ANPR perimeter cameras plus DGT registry verification and municipal traffic enforcement.",
      exemptionsSummary: "Resident transitions, reduced-mobility PRM badge holders, essential logistics windows, and specific trader exemptions.",
      streetAndTransitDesign: "Combines cordon rules with EMT electric bus fleet renewal, park-and-ride hubs, and targeted arterial speed reductions.",
    },
    whoBenefits: [
      "Residents of Distrito Centro and high-exposure corridors like Plaza Elíptica experiencing fewer EU exceedance days.",
      "Public transit users benefiting from upgraded electric bus fleets.",
    ],
    whoFacesBurdens: [
      "Lower-income households in southern and outer districts still driving older Category A vehicles as citywide restrictions tighten.",
      "Small commercial operators navigating shifting legal rules during 2019–2021 court annulments and re-enactments.",
    ],
    accessibilityAndExemptions:
      "Persons with Reduced Mobility (PRM) and authorized medical transport hold registered access exemptions, though bureaucratic registration errors triggered early appeal spikes.",
    publicParticipationAndGovernance:
      "Demonstrates how legal procedural flaws (insufficient economic-impact documentation in the original Madrid Central ordinance) can trigger judicial annulment, requiring stronger administrative impact analysis under Madrid 360.",
    privacyAndEnforcement:
      "Camera-based cordon enforcement across Centro, Plaza Elíptica, and M-30 portals; high reliance on automated plate recognition and municipal fine administration.",
    outcomeIndicators: [
      {
        label: "EU Annual NO₂ Directive Compliance",
        value: "Achieved",
        unit: "post-2022 compliance milestone",
        comparisonBaseline: "Pre-2020 chronic EU exceedances",
        period: "2022–2024",
        qualityStatus: "verified",
        causalCaveat: "Compliance reflects combined effects of Madrid Central/360, fleet renewal, remote work shifts, and meteorological conditions.",
        sourceId: "madrid-360-official",
      },
      {
        label: "Station-level NO₂ & PM2.5 Live Context",
        value: "Live API",
        unit: "µg/m³",
        comparisonBaseline: "WHO 2021 (10 µg/m³ annual NO₂)",
        period: "Current hourly feed",
        qualityStatus: "provisional",
        causalCaveat: "Open-Meteo CAMS grid values represent urban background; roadside hotspots like Plaza Elíptica can read higher.",
        sourceId: "open-meteo-aq-api",
      },
    ],
    evidenceLimitations: [
      "Frequent policy revisions between municipal administrations complicate clean before/after causal attribution.",
      "Legal disputes in Spanish courts created temporary enforcement pauses and confusion for residents.",
    ],
    ethicalAssessment: {
      strengths: [
        "Paired restrictions with visible municipal bus electrification rather than relying purely on fines.",
        "Targeted high-burden lower-income hotspot (Plaza Elíptica) alongside the wealthy city centre.",
      ],
      weaknesses: [
        "Legal and political instability eroded public certainty over exemptions and fine validity.",
      ],
      tradeOffs: [
        "National DGT sticker tiers are simple to enforce, yet allow heavy modern petrol/hybrid SUVs while excluding older light cars owned by lower-income residents.",
      ],
      lessons: [
        "Robust statutory impact assessments and procedural rigour are engineering prerequisites—not bureaucratic extras—so clean-air protections survive court challenges.",
      ],
    },
    sourceIds: ["madrid-360-official", "who-aqg-2021", "open-meteo-aq-api"],
  },
  {
    id: "barcelona-superblocks",
    slug: "barcelona",
    code: "BCN",
    city: "Barcelona",
    country: "Spain",
    region: "Southern Europe",
    policyName: "Barcelona Superblocks (Superilles) & Eixample Green Axes",
    interventionType: "Superblock",
    ethicalThemes: [
      "child_health_safety",
      "distributional_fairness",
      "traffic_displacement",
      "disability_accessibility",
    ],
    evidenceTier: "high",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 41.3874,
      longitude: 2.1686,
      zoom: 12,
      timezone: "Europe/Madrid",
    },
    monitoringPoints: [
      {
        id: "bcn-eixample",
        name: "Eixample (Consell de Cent Green Axis)",
        stationType: "roadside",
        latitude: 41.3888,
        longitude: 2.1619,
        notes: "Flagship pedestrian-priority green axis inside Eixample grid.",
      },
      {
        id: "bcn-poblenou",
        name: "Poblenou Pilot Superblock",
        stationType: "urban_background",
        latitude: 41.3999,
        longitude: 2.2016,
        notes: "2016 pilot superblock converting 3x3 blocks to 10 km/h interior priority.",
      },
      {
        id: "bcn-sant-antoni",
        name: "Sant Antoni Superblock",
        stationType: "urban_background",
        latitude: 41.3792,
        longitude: 2.1621,
        notes: "2018-2019 superblock evaluation site with market plaza.",
      },
    ],
    conceptualZoneRadiusKm: 4.5,
    boundaryDataNote:
      "Illustrative Eixample/central district scope. Superblocks operate at neighbourhood grid scale (typically 3x3 blocks or linear Green Axes) rather than a single citywide cordon.",
    summary:
      "A physical street-grid redesign clustering 3x3 city blocks into pedestrian-priority interiors (10 km/h) where through-traffic is diverted to perimeter avenues, reclaiming intersections as plazas and greenery.",
    whatImplemented:
      "Looping traffic design (no straight-through driving across interior blocks), speed caps at 10–20 km/h, shaded seating, children's play areas, tree planting, and permeable surfaces.",
    whereImplemented:
      "Poblenou (2016 pilot), Sant Antoni (2018), Horta, and Eixample Green Axes (Consell de Cent, 2022–2023), alongside a broader Barcelona LEZ (ZBE).",
    timeline: [
      {
        date: "2016-09",
        title: "Poblenou Pilot Superblock",
        detail: "First tactical urbanism implementation using paint, planters, and loop turns.",
        verified: true,
        sourceId: "bcn-superilles-official",
      },
      {
        date: "2019-09",
        title: "ISGlobal Health Impact Assessment Published",
        detail: "Peer-reviewed study in Environment International modelled impacts across 503 planned superblocks.",
        verified: true,
        sourceId: "isglobal-superblocks-2019",
      },
      {
        date: "2023-05",
        title: "Eixample Green Axes Completion",
        detail: "Transformed Consell de Cent and cross streets into continuous green pedestrian corridors.",
        verified: true,
        sourceId: "bcn-superilles-official",
      },
    ],
    intendedObjectives: [
      "Reclaim ~60%+ of street asphalt dedicated to private cars for civic, play, and cooling space.",
      "Lower NO₂, ambient noise, and urban heat-island temperatures at neighbourhood scale.",
      "Encourage walking, social cohesion, and safer routes to school.",
    ],
    engineeringDesign: {
      accessRules: "Residents, deliveries, emergency vehicles, and disabled access retain entry via one-way loop turns at 10 km/h; through-traffic is physically prevented.",
      enforcementMechanism: "Geometric street design (planters, bollards, raised crossings, loop turn arrows) rather than heavy ANPR surveillance.",
      exemptionsSummary: "Full local access for residents, taxis dropping off passengers with mobility needs, timed freight loading, and emergency services.",
      streetAndTransitDesign: "Perimeter streets absorb arterial bus routes and perimeter circulation while interior intersections become car-free plazas.",
    },
    whoBenefits: [
      "Children, older adults, and residents inside superblocks experiencing dramatic traffic noise drops and shaded social plazas.",
      "Local ground-floor cafés and neighbourhood shops along transformed green axes.",
    ],
    whoFacesBurdens: [
      "Residents and schools situated on PERIMETER streets if traffic displaces rather than evaporates.",
      "Lower-income tenants facing rent escalation and commercial displacement ('green gentrification') documented by BCNUEJ researchers.",
    ],
    accessibilityAndExemptions:
      "Step-free continuous paving improves wheelchair mobility, though disability advocates flagged that cyclists/scooters sharing flush plazas can startle blind pedestrians without clear tactile delineation.",
    publicParticipationAndGovernance:
      "Early Poblenou rollout triggered backlash due to abrupt implementation; subsequent Sant Antoni and Eixample phases incorporated deeper neighbourhood workshops, though political debate over perimeter traffic remains sharp.",
    privacyAndEnforcement:
      "High privacy advantage: physical geometry (loop turns and planters) enforces circulation without tracking every citizen's licence plate.",
    outcomeIndicators: [
      {
        label: "Modelled Premature Deaths Preventable (Full 503-Superblock Plan)",
        value: "667 / yr",
        unit: "estimated lives saved (modelled)",
        comparisonBaseline: "Baseline 2019 Barcelona exposure",
        period: "ISGlobal 2019 HIA",
        qualityStatus: "estimated",
        causalCaveat: "Modelled projection assuming full 503-superblock citywide deployment, NOT an empirical count from the handful of built pilots.",
        sourceId: "isglobal-superblocks-2019",
      },
      {
        label: "Estimated Life Expectancy Gain (Full Plan Model)",
        value: "~200 days",
        unit: "per inhabitant (modelled)",
        comparisonBaseline: "Baseline 2019 exposure",
        period: "ISGlobal 2019 HIA",
        qualityStatus: "estimated",
        causalCaveat: "Theoretical HIA estimate; actual built footprint covers a smaller subset of Eixample and district pilots.",
        sourceId: "isglobal-superblocks-2019",
      },
    ],
    evidenceLimitations: [
      "ISGlobal's headline 667-deaths figure models an idealized 503-superblock rollout that has not been built at full scale.",
      "BCNUEJ studies warn of green gentrification and perimeter road displacement unless paired with housing controls and outer transit.",
    ],
    ethicalAssessment: {
      strengths: [
        "Privacy-first physical design avoids mass ANPR surveillance.",
        "Directly addresses urban heat, noise, and child play equity—not just tailpipe NOx.",
      ],
      weaknesses: [
        "Risk of shifting traffic onto boundary avenues and driving up surrounding housing rents.",
      ],
      tradeOffs: [
        "Reclaiming interior streets for cooling and play versus managing congestion and air quality along perimeter bus corridors.",
      ],
      lessons: [
        "Pair street-greening superblocks with tenant protections, tactile separation for blind pedestrians, and perimeter bus-priority lanes.",
      ],
    },
    sourceIds: ["bcn-superilles-official", "isglobal-superblocks-2019", "bcnuej-gentrification", "open-meteo-aq-api"],
  },
  {
    id: "oslo-car-free",
    slug: "oslo",
    code: "OSL",
    city: "Oslo",
    country: "Norway",
    region: "Northern Europe",
    policyName: "Oslo Car-Free Livability Programme (Bilfritt byliv)",
    interventionType: "Car-Free Zone",
    ethicalThemes: [
      "disability_accessibility",
      "public_participation",
      "affordability_livelihoods",
      "privacy_surveillance",
    ],
    evidenceTier: "moderate",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 59.9139,
      longitude: 10.7522,
      zoom: 13,
      timezone: "Europe/Oslo",
    },
    monitoringPoints: [
      {
        id: "oslo-ring1",
        name: "Oslo Ring 1 City Centre",
        stationType: "urban_background",
        latitude: 59.9139,
        longitude: 10.7522,
        notes: "1.9 km² central core where ~760–800 on-street parking spaces were reallocated.",
      },
      {
        id: "oslo-e18-ring",
        name: "Toll Ring / Outer Transit Interface",
        stationType: "roadside",
        latitude: 59.9082,
        longitude: 10.7618,
        notes: "Eastern arterial/port edge bordering central Ring 1.",
      },
    ],
    conceptualZoneRadiusKm: 1.5,
    boundaryDataNote:
      "Illustrative central Ring 1 focus area. Oslo's programme operates via curb-space reallocation and street closures inside Ring 1 rather than a single rigid car ban perimeter.",
    summary:
      "Rather than enacting a blanket vehicle ban that proved legally and practically inflexible, Oslo systematically removed ~760–800 central on-street parking spaces (2017–2019), converting curb lanes into bike infrastructure, seating, and accessible bays.",
    whatImplemented:
      "Removal of ~760–800 municipal on-street parking bays inside Ring 1, street-by-street pedestrianisation, expanded winter-maintained bike lanes, and dedicated HC (disabled) parking retention.",
    whereImplemented:
      "Central Oslo inside Ring 1 (~1.9 km² historic and commercial centre).",
    timeline: [
      {
        date: "2016",
        title: "Programme Initiated by Oslo City Council",
        detail: "Launched as part of Oslo's climate strategy; pivoted from a total car ban to curb-space reallocation after stakeholder input.",
        verified: true,
        sourceId: "oslo-bilfritt-byliv",
      },
      {
        date: "2017",
        title: "Phase 1 Parking Removal & Street Pilots",
        detail: "Replaced first tranches of on-street parking with pop-up parks, benches, and cycle lanes.",
        verified: true,
        sourceId: "oslo-bilfritt-byliv",
      },
      {
        date: "2019",
        title: "European Green Capital & Phase 3 Evaluation",
        detail: "Completed core ~760+ parking removals inside Ring 1 while preserving disabled bays and timed goods deliveries.",
        verified: true,
        sourceId: "oslo-bilfritt-byliv",
      },
    ],
    intendedObjectives: [
      "Shift central street space from stored private vehicles to pedestrians, public life, and active mobility.",
      "Improve urban air quality and safety while keeping the city centre economically vibrant and accessible.",
    ],
    engineeringDesign: {
      accessRules: "Essential vehicle access (deliveries, emergency, residents with garages, disabled badge holders) retained; cruising for free/cheap on-street curb parking eliminated.",
      enforcementMechanism: "Physical street geometry changes, curb conversions, timed loading signage, and existing metropolitan toll-ring infrastructure.",
      exemptionsSummary: "Explicitly preserved and relocated dedicated disabled parking spaces (HC bays) near destinations, plus medical/emergency and timed goods delivery access.",
      streetAndTransitDesign: "Backed by high-frequency metro (T-Bane), trams, buses, and winter snow-clearing on protected cycleways.",
    },
    whoBenefits: [
      "Pedestrians, families, and city-centre cultural/hospitality venues gaining vibrant car-free plazas.",
      "Disabled visitors benefiting from preserved HC bays when regular curb competition disappeared.",
    ],
    whoFacesBurdens: [
      "Suburban drivers accustomed to parking directly at central storefronts, and some independent retail owners initially fearing lost revenue.",
      "Delivery drivers adapting to tighter loading windows.",
    ],
    accessibilityAndExemptions:
      "Recognized as a strong accessibility benchmark: Oslo pivoted away from a rigid total ban specifically after disability groups and emergency services raised concerns, retaining HC bays and step-free access.",
    publicParticipationAndGovernance:
      "Adaptive governance: municipal planners modified the initial 'total ban' promise into 'parking removal + livability' following public consultation and legal review.",
    privacyAndEnforcement:
      "Low surveillance footprint inside the pedestrianized core—curb removal physically eliminates parking demand without requiring intrusive intra-street tracking.",
    outcomeIndicators: [
      {
        label: "On-Street Central Parking Bays Reallocated",
        value: "~760–800",
        unit: "spaces converted",
        comparisonBaseline: "Pre-2017 Ring 1 curb inventory",
        period: "2017–2019",
        qualityStatus: "verified",
        causalCaveat: "Measures physical infrastructure reallocation; air-quality improvements also reflect Oslo's rapid EV adoption and toll-ring pricing.",
        sourceId: "oslo-bilfritt-byliv",
      },
      {
        label: "Current Modelled Background NO₂ & PM2.5",
        value: "Live API",
        unit: "µg/m³",
        comparisonBaseline: "WHO 2021 guidelines",
        period: "Current hourly feed",
        qualityStatus: "provisional",
        causalCaveat: "Oslo's low ambient NO₂ reflects high EV fleet share + hydro heating + Ring 1 policies combined; cannot be attributed solely to parking removal.",
        sourceId: "open-meteo-aq-api",
      },
    ],
    evidenceLimitations: [
      "Oslo's high electric vehicle adoption (~80%+ of new car sales nationally) and toll-ring revenue make isolating Bilfritt byliv's standalone air-quality effect difficult.",
      "High municipal transit funding and compact centre limit direct transferability to sprawling, transit-poor cities without companion transit investment.",
    ],
    ethicalAssessment: {
      strengths: [
        "Pragmatic pivot from dogmatic ban to curb reallocation protected disability access and logistics.",
        "Paired winter-maintained cycle paths and strong metro/tram networks.",
      ],
      weaknesses: [
        "Some businesses reported adjustment friction before pedestrian footfall stabilized.",
      ],
      tradeOffs: [
        "Removing on-street parking is politically sensitive for motorists, yet preserves emergency/disability street access better than blanket bans.",
      ],
      lessons: [
        "Listen to disability advocates early: curb-space reallocation with preserved HC bays often achieves better equity than rigid zero-vehicle rules.",
      ],
    },
    sourceIds: ["oslo-bilfritt-byliv", "who-aqg-2021", "open-meteo-aq-api"],
  },
  {
    id: "ghent-circulation-plan",
    slug: "ghent",
    code: "GNT",
    city: "Ghent",
    country: "Belgium",
    region: "Western Europe",
    policyName: "Ghent Circulation Plan (Circulatieplan)",
    interventionType: "Circulation Plan",
    ethicalThemes: [
      "traffic_displacement",
      "privacy_surveillance",
      "public_participation",
      "affordability_livelihoods",
    ],
    evidenceTier: "high",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 51.0543,
      longitude: 3.7174,
      zoom: 13,
      timezone: "Europe/Brussels",
    },
    monitoringPoints: [
      {
        id: "ghent-core",
        name: "Ghent Historic Core (Pedestrian Sector)",
        stationType: "urban_background",
        latitude: 51.0543,
        longitude: 3.7174,
        notes: "Central car-free pedestrian heart surrounded by 6 circulation sectors.",
      },
      {
        id: "ghent-r40",
        name: "R40 Inner Ring Road Corridor",
        stationType: "roadside",
        latitude: 51.0451,
        longitude: 3.7294,
        notes: "Ring road carrying inter-sector traffic loops.",
      },
    ],
    conceptualZoneRadiusKm: 2.2,
    boundaryDataNote:
      "Conceptual ring-road (R40) focus area. Exact sector cut boundaries and camera-gated knips are maintained by Stad Gent.",
    summary:
      "Divided the historic inner city overnight (April 2017) into six traffic sectors around an enlarged pedestrian core: cars can access any sector via the R40 ring road, but cannot cut straight across town through neighbourhood streets.",
    whatImplemented:
      "Six-sector circulation topology with physical barriers ('knips'), ANPR-enforced bus/tram gates, expanded pedestrian zone, and upgraded park-and-ride + cycling routes.",
    whereImplemented:
      "Historic inner city of Ghent inside the R40 ring road.",
    timeline: [
      {
        date: "2017-04-03",
        title: "Overnight Circulation Plan Rollout",
        detail: "Reconfigured signage, one-way streets, and modal filters across the inner city in a single weekend.",
        verified: true,
        sourceId: "ghent-circulation-plan",
      },
      {
        date: "2018–2019",
        title: "TML & Stad Gent Independent Evaluation",
        detail: "Transport & Mobility Leuven documented sharp drops in inner-city through-traffic and surge in cycling modal share.",
        verified: true,
        sourceId: "ghent-circulation-plan",
      },
    ],
    intendedObjectives: [
      "Eliminate non-destination through-traffic using historic residential streets as shortcuts.",
      "Increase cycling, walking, and tram/bus reliability without cutting off local car access from the ring road.",
    ],
    engineeringDesign: {
      accessRules: "Every address remains reachable by car from the R40 ring road; direct car movement between sectors is blocked, forcing cut-through traffic onto the ring.",
      enforcementMechanism: "Combination of physical street closures ('knips') and selective ANPR cameras on tram/bus gates.",
      exemptionsSummary: "Permits for residents crossing specific gates, taxis, emergency services, healthcare providers, and timed freight deliveries.",
      streetAndTransitDesign: "Continuous protected cycle tracks, expanded tram priority, and free/low-cost park-and-ride shuttles at ring edges.",
    },
    whoBenefits: [
      "Cyclists, pedestrians, students, and inner-city residents experiencing safer streets and cleaner air.",
      "Buses and trams freed from car-gridlock bottlenecks.",
    ],
    whoFacesBurdens: [
      "Motorists making inter-district trips facing slightly longer loop distances via the R40.",
      "Residents living directly along the R40 ring road if ring congestion rises during peak hours.",
    ],
    accessibilityAndExemptions:
      "Maintained vehicular access to every sector for disabled drivers, ambulances, and home-care nurses via dedicated permits through selective camera gates.",
    publicParticipationAndGovernance:
      "Intense public debate and protests preceded the 2017 launch; transparent post-launch data publication and willingness to tweak specific bottlenecks helped build durable civic legitimacy.",
    privacyAndEnforcement:
      "Selective ANPR only at restricted bus/resident gates rather than blanket citywide vehicle tracking; physical modal filters handle most sector separation.",
    outcomeIndicators: [
      {
        label: "Non-Local Through-Traffic Eliminated (Inner City)",
        value: "~40%",
        unit: "reduction in cut-through trips",
        comparisonBaseline: "Pre-April 2017 inner-city traffic counts",
        period: "2017–2019 Evaluation",
        qualityStatus: "verified",
        causalCaveat: "Sector-cut traffic fell sharply inside the ring, while some longer trips redistributed onto the R40 ring corridor.",
        sourceId: "ghent-circulation-plan",
      },
      {
        label: "Inner-City Total Car Traffic Volume",
        value: "~30% lower",
        unit: "vehicle volume change",
        comparisonBaseline: "Pre-plan baseline",
        period: "2018–2019",
        qualityStatus: "verified",
        causalCaveat: "Supported by park-and-ride and strong Belgian cycling culture; results depend on ring-road capacity.",
        sourceId: "ghent-circulation-plan",
      },
    ],
    evidenceLimitations: [
      "Outer ring road (R40) hotspots require ongoing monitoring to ensure inner-city gains do not worsen ring-edge exposure.",
      "Overnight rollout caused initial stress and polarized debate before benefits materialized.",
    ],
    ethicalAssessment: {
      strengths: [
        "Preserves universal car access to every neighbourhood from the ring while removing cut-through traffic—fairer than blanket wealth-based pricing.",
        "Paired with rapid evaluation by Transport & Mobility Leuven (TML).",
      ],
      weaknesses: [
        "Abrupt overnight switch strained short-term adaptation for elderly and rural visitors.",
      ],
      tradeOffs: [
        "Dramatic safety and air improvements inside residential sectors versus longer detour distances on the perimeter ring road.",
      ],
      lessons: [
        "Circulation sector plans achieve deep car-traffic reduction without regressive daily fees—provided ring-road air quality and healthcare permits are carefully managed.",
      ],
    },
    sourceIds: ["ghent-circulation-plan", "who-aqg-2021", "open-meteo-aq-api"],
  },
  {
    id: "paris-zfe-pedestrian",
    slug: "paris",
    code: "PAR",
    city: "Paris",
    country: "France",
    region: "Western Europe",
    policyName: "Paris Pedestrianisation, 'Rue aux Écoles' & ZFE-m",
    interventionType: "Pedestrianisation",
    ethicalThemes: [
      "child_health_safety",
      "distributional_fairness",
      "affordability_livelihoods",
      "public_participation",
    ],
    evidenceTier: "high",
    lastVerifiedDate: "2026-12-08",
    coordinates: {
      latitude: 48.8566,
      longitude: 2.3522,
      zoom: 12,
      timezone: "Europe/Paris",
    },
    monitoringPoints: [
      {
        id: "par-centre",
        name: "Paris Centre (Zone à Trafic Limité / 4th Arr.)",
        stationType: "urban_background",
        latitude: 48.8575,
        longitude: 2.3514,
        notes: "Includes pedestrianized school streets such as École Saint-Merri Renard.",
      },
      {
        id: "par-peripherique",
        name: "Boulevard Périphérique / Outer Interface",
        stationType: "roadside",
        latitude: 48.8172,
        longitude: 2.3589,
        notes: "High-density metropolitan ring separating Paris intramuros from Grand Paris suburbs.",
      },
    ],
    conceptualZoneRadiusKm: 5.5,
    boundaryDataNote:
      "Conceptual central Paris focus. ZFE-m covers the Métropole du Grand Paris inside the A86 ring, while Rue aux Écoles covers 210+ localized school street segments.",
    summary:
      "Combines hyper-local child-protection pedestrianisation ('Rue aux Écoles', 210+ transformed school streets since 2020) and Seine/central traffic calming with the metropolitan Crit'Air Low-Emission Zone (ZFE-m).",
    whatImplemented:
      "Permanent pedestrianisation and greening of streets directly outside primary and nursery schools (targeting 300 by 2026), Limited Traffic Zone (ZTL) in central arrondissements, and progressive Crit'Air vehicle restrictions.",
    whereImplemented:
      "Across all 20 Paris arrondissements (Rue aux Écoles), central Paris ZTL, and Grand Paris inside the A86 ring (ZFE-m).",
    timeline: [
      {
        date: "2019–2020",
        title: "Airparif & Bloomberg 44-School Air Quality Study",
        detail: "Measured NO₂ exposure gradients between arterial streets and shielded schoolyards.",
        verified: true,
        sourceId: "paris-rue-ecoles-airparif",
      },
      {
        date: "2020-09",
        title: "'Rue aux Écoles' Programme Launch",
        detail: "Started transforming streets outside schools into traffic-free, planted spaces.",
        verified: true,
        sourceId: "paris-rue-ecoles-airparif",
      },
      {
        date: "2024",
        title: "210+ School Streets Transformed",
        detail: "Surpassed two-thirds of the 300-street 2026 target across diverse neighbourhoods.",
        verified: true,
        sourceId: "paris-rue-ecoles-airparif",
      },
    ],
    intendedObjectives: [
      "Reduce children's acute exposure to tailpipe NO₂ and collision risk at school gates.",
      "Reallocate road space toward shaded 'cool islands' and protected cycling corridors.",
      "Phase out highest-emitting Crit'Air classes across the metropolitan basin.",
    ],
    engineeringDesign: {
      accessRules: "School streets close to general motor traffic permanently or via removable barriers; ZFE-m restricts vehicles by Crit'Air windshield sticker.",
      enforcementMechanism: "Physical planters, removable bollards, local signage for school streets; Crit'Air vignette checks and phased automated enforcement for ZFE-m.",
      exemptionsSummary: "Emergency access, local residents' garage access in ZTL, disabled parking card holders (CMI), and social exemptions for low-mileage/low-income ZFE drivers.",
      streetAndTransitDesign: "Dense Metro/RER rail network, expanded Velib' bike sharing, and 1,000+ km regional cycle plan.",
    },
    whoBenefits: [
      "Primary school children, parents, and teachers gaining safer, cleaner, calmer school gates.",
      "Urban cyclists and pedestrians across central Paris.",
    ],
    whoFacesBurdens: [
      "Outer-suburban ('banlieue') tradespeople and lower-income commuters living outside dense Metro corridors who rely on older Crit'Air 3/4 cars.",
      "Delivery drivers navigating fragmented street closures without uniform micro-hubs.",
    ],
    accessibilityAndExemptions:
      "CMI disability card holders retain ZFE-m and ZTL access exemptions; Paris has expanded tactile paving on new school plazas, though maintenance and e-scooter clutter require continuous oversight.",
    publicParticipationAndGovernance:
      "School streets involved parent associations, headteachers, and borough councils—building high local support—whereas metropolitan ZFE-m rules sparked national debate over outer-suburb equity, leading to delayed Crit'Air 3 timelines and expanded national/regional subsidies.",
    privacyAndEnforcement:
      "Rue aux Écoles relies on non-surveillance physical design (planters, bollards); automated ZFE-m camera enforcement remains tightly constrained by French CNIL privacy law.",
    outcomeIndicators: [
      {
        label: "Schoolyard vs Arterial Street NO₂ Reduction (Airparif)",
        value: "~36%",
        unit: "lower inside shielded yards",
        comparisonBaseline: "Adjacent trafficked street axis",
        period: "2019–2020 44-school campaign",
        qualityStatus: "verified",
        causalCaveat: "Reflects spatial separation + courtyard wall shielding; full street pedestrianisation campaigns measured ~25–30% local NO₂ drops on fronting streets.",
        sourceId: "paris-rue-ecoles-airparif",
      },
      {
        label: "Direct School-Street Pedestrianisation NO₂ Drop",
        value: "~25–30%",
        unit: "local street reduction",
        comparisonBaseline: "Pre-closure / adjacent control streets",
        period: "2020–2023 monitoring",
        qualityStatus: "verified",
        causalCaveat: "Localized micro-scale effect; major Paris arterial axes can still exceed WHO 2021 guidelines.",
        sourceId: "paris-rue-ecoles-airparif",
      },
    ],
    evidenceLimitations: [
      "Metropolitan ZFE-m implementation faced repeated deferrals due to suburban affordability concerns and delayed automated camera rollout.",
      "Background air quality near the Boulevard Périphérique remains above WHO 2021 annual limits.",
    ],
    ethicalAssessment: {
      strengths: [
        "Prioritized vulnerable children at school gates—delivering tangible daily health and safety equity without waiting for citywide car bans.",
        "Physical street design avoids pervasive ANPR surveillance on local streets.",
      ],
      weaknesses: [
        "Sharp equity divide between well-served central Paris (Metro-rich) and outer Grand Paris commuters impacted by Crit'Air ZFE-m rules.",
      ],
      tradeOffs: [
        "Micro-scale school street wins enjoy broad legitimacy, whereas broad metropolitan ZFE bans face strong fairness pushback without regional rail parity.",
      ],
      lessons: [
        "Lead with high-legitimacy, child-focused street protection paired with honest suburban transit alternatives before tightening metropolitan vehicle bans.",
      ],
    },
    sourceIds: ["paris-rue-ecoles-airparif", "who-aqg-2021", "open-meteo-aq-api"],
  },
];

export const CASE_STUDY_BY_SLUG: Record<string, CaseStudy> = Object.fromEntries(
  CASE_STUDIES.map((cs) => [cs.slug, cs])
);
