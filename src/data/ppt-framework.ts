export const ACADEMIC_METADATA = {
  projectTitle: "Case Study on Ethical Engineering of Car-Free and Low-Emission Urban Zones",
  studentName: "Naresh S",
  registerNo: "1912260189",
  guideName: "Dr. R. Saravanan",
  courseCode: "UBA2806",
  courseName: "UBA2806 — Professional Ethics and Legal Practices",
  semester: "MS2 — September to December 2026",
  slot: "Slot D",
  institution: "SIMATS Engineering",
  university: "Saveetha Institute of Medical and Technical Sciences",
  ugcNote: "Declared as Deemed to be University under Section 3 of UGC Act 1956",
};

export interface PptBenchmarkCase {
  id: string;
  city: string;
  country: string;
  instrument: string;
  schemeDetails: string;
  reportedOutcome: string;
  ethicalStrength: string;
  ethicalConcern: string;
  lesson: string;
  sourceId: string;
}

export const PPT_BENCHMARK_CASES: PptBenchmarkCase[] = [
  {
    id: "ppt-london-ulez",
    city: "London ULEZ",
    country: "United Kingdom",
    instrument: "Emission-based daily charge (£12.50)",
    schemeDetails:
      "Launched April 2019 in central London, extended in October 2021 to the inner area and in August 2023 to all boroughs; daily charge applies to non-compliant vehicles.",
    reportedOutcome:
      "Roadside NO₂ down sharply (~46% lower in central London than without the scheme); high share of compliant vehicles.",
    ethicalStrength: "Measurable public-health benefit; vehicle scrappage scheme added to soften impact.",
    ethicalConcern: "Cost burden on low-income drivers and small businesses; public debate over 2023 expansion & consultation.",
    lesson: "Pair emissions pricing with targeted scrappage & outer-borough transit before expanding.",
    sourceId: "ppt-london-tfl",
  },
  {
    id: "ppt-stockholm",
    city: "Stockholm Congestion Charge",
    country: "Sweden",
    instrument: "Congestion charge after trial and referendum",
    schemeDetails:
      "7-month full-scale trial in 2006, followed by a public referendum, then enacted permanently from 2007.",
    reportedOutcome:
      "Traffic across the charging cordon fell by roughly 20%; public opinion shifted from majority opposition to majority support after residents saw results.",
    ethicalStrength: "Democratic consent; open empirical evidence before permanent adoption.",
    ethicalConcern: "Initial public resistance before benefits were demonstrated.",
    lesson: "Trial first, share evidence openly, and secure democratic consent to build lasting civic legitimacy.",
    sourceId: "ppt-stockholm-eliasson",
  },
  {
    id: "ppt-madrid",
    city: "Madrid Central / Madrid 360",
    country: "Spain",
    instrument: "Access restriction for polluting vehicles",
    schemeDetails:
      "Introduced November 2018 restricting polluting vehicles in central Madrid; repealed by new city administration in 2019, annulled by court in 2020 on procedural grounds, and replaced by Madrid 360.",
    reportedOutcome: "NO₂ reduced inside the central zone; earlier ordinance later annulled in court.",
    ethicalStrength: "Clear air-quality objective targeting dense urban core.",
    ethicalConcern: "Weak documented economic/impact assessment and procedural gaps led to judicial annulment.",
    lesson: "Due process and documented impact assessment are part of ethical engineering—not optional paperwork.",
    sourceId: "ppt-madrid-360",
  },
  {
    id: "ppt-oslo",
    city: "Oslo Car-Free Centre (Bilfritt byliv)",
    country: "Norway",
    instrument: "Parking removal; car-free centre",
    schemeDetails:
      "Reallocated ~760+ central on-street parking bays into pedestrian plazas, cycle paths, seating, and cultural spaces.",
    reportedOutcome: "Substantial public space gained and central traffic reduced.",
    ethicalStrength: "Explicit exemptions and preserved bays for disabled badge holders and deliveries.",
    ethicalConcern: "Retail transition concerns and limited early consultation at initial rollout.",
    lesson: "Curb-space reallocation with disability & logistics exemptions outperforms rigid blanket bans.",
    sourceId: "ppt-oslo-byliv",
  },
  {
    id: "ppt-delhi-chennai",
    city: "Delhi Odd-Even / Chennai Pondy Bazaar",
    country: "India",
    instrument: "Odd-even plate rationing (Delhi 2016); Smart City Pedestrian Plaza (Chennai 2019)",
    schemeDetails:
      "Delhi ran 2016 plate-based odd-even trials with broad exemptions (two-wheelers, officials). Chennai created the Pondy Bazaar pedestrian plaza with wider footpaths and vending spaces. Bengaluru tested Church Street pedestrian priority and Raahgiri car-free days.",
    reportedOutcome: "Mixed PM2.5 impact in Delhi; localised pedestrian/retail benefit in Chennai.",
    ethicalStrength: "Clear pedestrian-priority intent and formal vendor inclusion in Pondy Bazaar.",
    ethicalConcern: "Fairness questions on exemptions, two-wheeler (>70% fleet) omission, vendor livelihood, maintenance, and lack of formal ethical audit.",
    lesson: "Indian projects remain largely ad hoc and aesthetic without a formal Ethical Zone Design Framework.",
    sourceId: "pondy-bazaar-plaza-2019",
  },
];

export const INDIAN_LEGAL_FRAMEWORK = [
  {
    id: "ncap-2019",
    title: "National Clean Air Programme (NCAP, 2019)",
    authority: "Ministry of Environment, Forest and Climate Change (MoEFCC)",
    role: "Sets city-level particulate (PM10 / PM2.5) pollution reduction targets across non-attainment Indian cities including Chennai, Madurai, and Trichy.",
  },
  {
    id: "air-act-1981",
    title: "Air (Prevention and Control of Pollution) Act, 1981",
    authority: "CPCB & State Pollution Control Boards (TNPCB)",
    role: "Statutory foundation empowering Pollution Control Boards to monitor ambient air quality, declare air-pollution control areas, and enforce vehicular/industrial emission standards.",
  },
  {
    id: "bs-vi-2020",
    title: "Bharat Stage VI (BS-VI) Emission Norms (2020)",
    authority: "Ministry of Road Transport and Highways (MoRTH)",
    role: "Mandates cleaner fuel and tailpipe NOx/PM thresholds across new Indian motor vehicles since April 2020—equivalent to Euro 6.",
  },
  {
    id: "article-21",
    title: "Constitution of India — Article 21 (Right to Life & Clean Environment)",
    authority: "Supreme Court & High Courts of India",
    role: "Judicially interpreted to guarantee citizens the fundamental right to clean air and a healthy environment, anchoring urban clean-air obligations.",
  },
  {
    id: "rpwd-2016",
    title: "Rights of Persons with Disabilities (RPwD) Act, 2016",
    authority: "Government of India",
    role: "Legally mandates barrier-free, universally accessible public streets, footpaths, signage, and transport facilities in all pedestrian plazas and smart corridors.",
  },
  {
    id: "dpdp-2023",
    title: "Digital Personal Data Protection (DPDP) Act, 2023",
    authority: "Government of India",
    role: "Governs automated enforcement cameras and ANPR plate-reading systems—requiring data minimisation, strict purpose limitation, and bounded retention schedules.",
  },
  {
    id: "nspe-ethics",
    title: "NSPE Code of Ethics for Engineers",
    authority: "National Society of Professional Engineers",
    role: "Requires engineers to hold paramount the safety, health, and welfare of the public when sizing zone boundaries, designing intersections, and deploying enforcement tech.",
  },
];

export const ENGINEERING_GAPS_AND_CONTRIBUTIONS = {
  gaps: [
    "Studies measure emissions and traffic far more rigorously than equity, access, and livelihood effects.",
    "No standard ethical checklist exists for engineers designing urban zones; ethics is handled after the fact or politically.",
    "European car-centric models do not fit India's mixed traffic, informal street vendors, and two-wheeler dominance (>70% of registered vehicles).",
    "Privacy and surveillance risks of camera-based (ANPR) enforcement are rarely assessed.",
    "Weak accountability: no independent post-launch audit or accessible citizen grievance mechanism.",
  ],
  ezdfPrinciples: [
    {
      number: 1,
      title: "Public Health and Safety",
      detail:
        "Professional engineering codes (e.g., NSPE) make public safety, health, and welfare paramount; baseline-monitor PM2.5, NO₂, and noise first, and prioritize boundaries around hotspots, schools, and hospitals.",
    },
    {
      number: 2,
      title: "Equity and Access",
      detail:
        "Guarantee exemptions for emergency services, persons with disabilities (RPwD Act 2016), and essential goods; pair phased dates with retrofit/scrappage support and affordable last-mile transit before restrictions begin.",
    },
    {
      number: 3,
      title: "Transparency and Participation",
      detail:
        "Conduct early public consultation, run time-bounded pilot trials (Stockholm model), and publish an open real-time dashboard showing air quality and traffic results.",
    },
    {
      number: 4,
      title: "Privacy and Legal Compliance",
      detail:
        "Complete documented statutory impact assessments (Madrid lesson); enforce ANPR data minimisation, retention limits, and purpose limitation under the DPDP Act 2023.",
    },
    {
      number: 5,
      title: "Accountability and Review",
      detail:
        "Mandate independent audits, an accessible grievance redressal desk, scheduled reviews every 6 to 12 months, and explicit authority to adjust or withdraw harmful measures.",
    },
  ],
  eiaStages: [
    {
      stage: "Plan",
      checklist: "Baseline air/noise/crash survey, two-wheeler & vendor census, legal & DPDP pre-check.",
    },
    {
      stage: "Design",
      checklist: "RPwD step-free geometry, demarcated vendor bays, emergency turning lanes, privacy-by-design enforcement.",
    },
    {
      stage: "Implement",
      checklist: "Weekend trial pilot (Stockholm model), phased grace period, improved feeder buses & scrappage support.",
    },
    {
      stage: "Monitor",
      checklist: "Open live dashboard, 6–12 month independent audit, active grievance desk, and spillover checks.",
    },
  ],
  stakeholderMatrix: [
    {
      group: "Low-Income Commuters & Two-Wheeler Riders (>70% fleet)",
      potentialGain: "Safer crossings, cleaner roadside air, upgraded bus feeders.",
      potentialBurden: "Detours, parking charges, or regressive upgrade costs if alternatives lag.",
      mitigation: "Upgrade MTC/STU buses & last-mile e-shuttles before restrictions; phased retrofit support.",
    },
    {
      group: "Informal Street Vendors & Small Retailers",
      potentialGain: "Higher pedestrian dwell time and footfall inside calmed plazas.",
      potentialBurden: "Risk of eviction or stock-delivery disruption during street redesign.",
      mitigation: "Demarcated shaded vendor stalls inside plaza + timed morning/night goods delivery windows.",
    },
    {
      group: "Persons with Disabilities & Older Adults",
      potentialGain: "Barrier-free stone walkways, resting benches, safer signalized crossings.",
      potentialBurden: "Longer walking distances if drop-off access is blocked or two-wheelers park on footpaths.",
      mitigation: "RPwD-compliant tactile paving, battery shuttle carts (Pondy Bazaar model), strict footpath bollard spacing.",
    },
    {
      group: "Residents on Adjacent Boundary Streets",
      potentialGain: "Lower regional background emissions when mode shift succeeds.",
      potentialBurden: "Traffic displacement and kerb parking spillover onto parallel lanes.",
      mitigation: "Monitor perimeter streets alongside interior zones; add traffic calming & off-street parking.",
    },
    {
      group: "Motorists & Commercial Fleet Operators",
      potentialGain: "Predictable compliance rules and reduced gridlock when freight windows are clear.",
      potentialBurden: "ANPR camera tracking concerns and compliance penalties.",
      mitigation: "DPDP Act 2023 data minimisation/edge purge, clear signage, and fair appeal desk.",
    },
  ],
};

export interface McdaOption {
  id: "A" | "B" | "C";
  name: string;
  tagline: string;
  defaultScores: {
    airQuality: number; // weight 25%
    equityAccess: number; // weight 25%
    economicLivelihood: number; // weight 20%
    legalPrivacy: number; // weight 15%
    feasibility: number; // weight 15%
  };
}

export const MCDA_CRITERIA = [
  { key: "airQuality", label: "Air quality and health", defaultWeight: 25 },
  { key: "equityAccess", label: "Equity and access", defaultWeight: 25 },
  { key: "economicLivelihood", label: "Economic and livelihood impact", defaultWeight: 20 },
  { key: "legalPrivacy", label: "Legal and privacy compliance", defaultWeight: 15 },
  { key: "feasibility", label: "Implementation feasibility", defaultWeight: 15 },
] as const;

export const MCDA_POLICY_OPTIONS: McdaOption[] = [
  {
    id: "A",
    name: "Option A: Full Car-Free Zone",
    tagline: "Immediate blanket prohibition of private motor vehicles",
    defaultScores: {
      airQuality: 5,
      equityAccess: 2,
      economicLivelihood: 3,
      legalPrivacy: 4,
      feasibility: 2,
    },
  },
  {
    id: "B",
    name: "Option B: Low-Emission Zone (charge-based)",
    tagline: "Emission-standard pricing & ANPR enforcement across zone",
    defaultScores: {
      airQuality: 3,
      equityAccess: 3,
      economicLivelihood: 4,
      legalPrivacy: 3,
      feasibility: 4,
    },
  },
  {
    id: "C",
    name: "Option C: Phased Hybrid (LEZ to car-free core)",
    tagline: "Recommended — staged pilots, transit upgrades, then pedestrian core",
    defaultScores: {
      airQuality: 4,
      equityAccess: 5,
      economicLivelihood: 4,
      legalPrivacy: 4,
      feasibility: 3,
    },
  },
];

export const PHASED_HYBRID_ROADMAP = {
  phases: [
    {
      phase: "Phase 1 (0 to 6 months)",
      title: "Diagnose, Consult & Trial Pilots",
      actions: [
        "Baseline air quality (PM2.5, NO₂), noise, and mixed-traffic / two-wheeler survey.",
        "Inclusive public consultation with residents, street vendors, disability groups, and traders.",
        "Weekend car-free pilots (Stockholm trial model) to measure real-world spillover.",
      ],
    },
    {
      phase: "Phase 2 (6 to 18 months)",
      title: "Low-Emission Zone + Transit & Mitigation",
      actions: [
        "Introduce phased emission rules with emergency, disability, and essential exemptions.",
        "Launch vehicle scrappage or retrofit support alongside improved buses and last-mile links.",
        "Ensure documented impact assessment before permanent enforcement.",
      ],
    },
    {
      phase: "Phase 3 (18 months onward)",
      title: "Car-Free Core in High-Footfall Streets",
      actions: [
        "Convert high-footfall commercial streets into car-free cores with demarcated vendor zones.",
        "Deliver RPwD-compliant step-free tactile access, battery shuttles, and timed delivery windows.",
        "Continuous open dashboard, grievance desk, and 6–12 month independent review under EZDF.",
      ],
    },
  ],
  merits: [
    "Cleaner air and safer streets with fair distribution of costs.",
    "Legally defensible and publicly accepted through staged democratic consent.",
    "Adaptable to Indian mixed-traffic conditions and reversible if monitoring shows harm.",
  ],
  limitations: [
    "Requires dedicated funding and reliable public transport BEFORE restrictions bite.",
    "Slower immediate air-quality drops than an abrupt full vehicle ban.",
    "Requires sustained municipal enforcement and monitoring capacity.",
    "PPT baseline findings rest on secondary evidence and illustrative MCDA scoring.",
  ],
  futureWork: [
    "Pilot the EZDF on a Chennai corridor (e.g., T. Nagar) with low-cost air & noise sensors and commuter/vendor surveys.",
    "Validate MCDA scoring with local empirical survey and monitoring data; integrate e-bus, EV, and traffic-modelling tools.",
    "Develop an actionable policy brief for Urban Local Bodies (ULBs) across Tamil Nadu and India.",
  ],
  reflection:
    "Demonstrates that technical engineering choices carry direct social, legal, and equity consequences—and that professional codes of ethics (NSPE) and constitutional/statutory rights (Article 21, RPwD Act 2016, DPDP Act 2023) apply directly to urban street design decisions.",
};
