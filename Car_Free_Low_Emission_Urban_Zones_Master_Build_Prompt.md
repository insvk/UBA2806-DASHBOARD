# MASTER BUILD PROMPT — CAR-FREE & LOW-EMISSION URBAN ZONES
## AI-Powered, Real-Time, Research-Grade Case Study Website


PROJECT NAME: UBA2806- CASPTONE RELATIME-DASHBOARD

**Project type:** Full-stack, responsive, real-time educational/research website  
**Project topic:** *Case Study on Ethical Engineering of Car-Free and Low-Emission Urban Zones*  
**Build standard:** Production-minded, evidence-led, accessible, secure, genuinely functional  
**Instruction to the coding agent:** Treat this document as the complete product specification. Build the actual application—not a static mockup, screenshot, prototype, or collection of non-functional UI screens.

---

# 0. YOUR ROLE

Act as a principal full-stack engineer, UX architect, geospatial-data engineer, AI application engineer, sustainability researcher, accessibility specialist, and application-security reviewer.

Your task is to plan, implement, test, and document a polished website that explores the ethical engineering of car-free and low-emission urban zones (ULEZ/LEZ), using real case studies, transparent evidence, interactive visualisations, and a useful AI research assistant.

The finished website must:
- Work end-to-end, not merely look complete.
- Be responsive on mobile, tablet, laptop, and large desktop.
- Use real, traceable data wherever available.
- Clearly distinguish sourced facts, estimates, illustrative scenarios, and AI-generated analysis.
- Provide useful content even when optional external APIs are unavailable.
- Never pretend that a live feed, AI response, map, statistic, or database operation succeeded when it did not.
- Include setup instructions and a reproducible local development workflow.

Do not stop after creating a plan. Implement the application, run it, test it, fix errors, and provide a concise completion report.

# 1. PRODUCT VISION

Create a premium interactive case-study platform answering this central question:

**How can cities engineer car-free and low-emission urban zones in ways that reduce environmental harm while protecting equity, accessibility, livelihoods, privacy, and the right to participate in urban life?**

The website should combine:
1. A compelling research-led case-study experience.
2. A live-feeling urban sustainability dashboard backed by real data or clearly labelled sample data.
3. Interactive city comparisons and map exploration.
4. An AI assistant that explains, compares, critiques, and helps users reason about ethical trade-offs.
5. A practical ethical-engineering framework and policy evaluation toolkit.

Target audiences:
- Engineering and university students.
- Faculty, researchers, and project evaluators.
- Urban planners and transport-policy learners.
- General visitors interested in sustainable cities.

The experience should feel like a high-quality urban innovation research portal—not a generic admin template.

# 2. REQUIRED RESEARCH SCOPE

Explain the topic accurately and in balanced language.

Cover:
- What car-free zones, pedestrian-priority zones, low-emission zones (LEZ), and ultra-low-emission zones (ULEZ) mean.
- How these approaches differ in access rules, vehicle restrictions, enforcement, and intended outcomes.
- Environmental objectives: air pollution, greenhouse-gas emissions, noise, energy use, and public-space quality.
- Mobility objectives: walking, cycling, public transport, shared mobility, deliveries, emergency access, and universal accessibility.
- Engineering considerations: boundary design, traffic displacement, street design, sensors, cameras, enforcement systems, public transport capacity, data systems, and resilience.
- Ethical considerations: environmental justice, affordability, disability access, older people, children, workers, small businesses, delivery operators, residents, privacy, surveillance, transparency, participation, and due process.
- Implementation risks: traffic displacement, unequal burdens, poor exemptions, inadequate alternatives, inaccessible infrastructure, weak consultation, misleading metrics, and enforcement errors.
- Mitigations: phased implementation, targeted support, accessible alternatives, transparent exemptions, public consultation, independent evaluation, privacy safeguards, and grievance/appeal mechanisms.

Do not portray every restriction as automatically ethical or every restriction as automatically harmful. Evaluate benefits, burdens, who receives them, who pays, and who gets to decide.

# 3. CASE STUDIES

Build a comparative case-study section. At minimum, research and cover these examples where reliable public information is available:

- London Ultra Low Emission Zone (United Kingdom)
- Madrid Central / Madrid 360 low-emission policies (Spain)
- Barcelona Superblocks / “Superilles” (Spain)
- Oslo car-free city-centre measures (Norway)
- Ghent circulation plan and mobility measures (Belgium)
- Paris pedestrianisation and low-emission / car-reduction measures (France)

For each case study, provide:
- City and country.
- Policy or intervention name.
- What was implemented and where.
- Timeline, with dates only when verified.
- Intended objectives.
- Engineering and operational design.
- Who benefits.
- Who may face additional burdens.
- Accessibility and exemption considerations.
- Public participation and governance.
- Privacy and enforcement considerations.
- Available outcome indicators.
- Evidence limitations and unresolved questions.
- Ethical assessment: strengths, weaknesses, trade-offs, and lessons.

**Research integrity rules:**
- Do not invent statistics, dates, legal requirements, citations, or impact claims.
- Prefer official city/government sources, transport authorities, peer-reviewed research, reputable research institutions, and established international organisations.
- Give every substantive external claim a source citation and, where possible, publication date.
- Show the source title, publisher/organisation, date if known, and clickable URL.
- If sources disagree, explain the disagreement instead of selecting the most convenient figure.
- Distinguish correlation from causation.
- Do not claim a policy alone caused a change unless the evidence supports that conclusion.
- If a reliable figure cannot be found, show “Data not available” rather than fabricating it.
- Keep an editable source registry so new sources can be added.

# 4. WEBSITE INFORMATION ARCHITECTURE

Create the following pages or clearly separated application routes:

## 4.1 Home / Overview
- Strong hero section with the full topic and a concise thesis.
- Primary actions: Explore Case Studies, Open Live Dashboard, Ask AI.
- Key topic indicators, clearly labelled with source and date.
- A short “Why this matters” introduction.
- Featured case studies.
- Ethical principles preview.
- Recent research / source updates when available.
- Clear navigation and footer.

## 4.2 Learn / The Challenge
- Explain the urban transport and pollution challenge.
- Define key terms with accessible language.
- Explain the engineering lifecycle: diagnose, design, consult, pilot, implement, monitor, audit, improve.
- Use diagrams and concise visual explanations.
- Include a glossary.

## 4.3 Case Studies
- Searchable, filterable case-study library.
- Filters for country, policy type, intervention, ethical theme, and evidence availability.
- Individual case-study detail pages.
- Side-by-side comparison of selected cities.
- Each case should show source quality and last-verified date.
- Avoid presenting cities as a simplistic league table.

## 4.4 Live Urban Dashboard
Build a dashboard that displays the most recent available information from connected data sources.

Possible indicators:
- Air quality: PM2.5, PM10, NO₂, and other supported pollutants.
- Weather context: temperature, wind, humidity, where available.
- Mobility: cycling, walking, public transport, traffic counts, where available.
- Emissions: only when a defensible dataset or transparent calculation is available.
- Policy indicators: zone coverage, access rules, exemptions, implementation milestones.
- Data freshness, source, geographic coverage, and missing-data status.

Dashboard requirements:
- City selector.
- Time-range selector.
- Metric selector.
- Responsive charts with meaningful labels and units.
- Map view where valid coordinates or geographic boundaries exist.
- Last-updated timestamp and source attribution.
- Loading, empty, offline, stale, and error states.
- Clearly labelled demo/sample mode if live data cannot be fetched.
- Never label static or generated sample values as live data.

## 4.5 Ethical Engineering Framework
Create an interactive assessment framework based on these dimensions:
1. Environmental effectiveness.
2. Distributional fairness and environmental justice.
3. Affordability and economic impact.
4. Disability access and universal design.
5. Public participation and procedural justice.
6. Privacy, surveillance, and data governance.
7. Transparency, accountability, and appeal rights.
8. Safety and public-space quality.
9. Transport alternatives and service reliability.
10. Long-term resilience and adaptability.

For each dimension include:
- What should be evaluated.
- Questions decision-makers must answer.
- Evidence that should be collected.
- Common failure modes.
- Practical engineering safeguards.
- Example indicators.

Provide a user-operated assessment worksheet. Users may score a hypothetical or selected policy, add notes, and export their assessment. Clearly state that a user score is a structured judgement, not a scientific certification.

## 4.6 AI Research Assistant
Create a dedicated AI assistant and contextual “Ask AI about this” actions throughout the site.

The assistant should support:
- Explain a policy in simple language.
- Compare two or more case studies.
- Identify ethical trade-offs.
- Explain environmental and transport indicators.
- Critically review a proposed urban-zone policy.
- Generate stakeholder-impact analyses.
- Suggest questions for public consultation.
- Create a balanced presentation or report outline.
- Explain limitations in available evidence.
- Answer questions about the current page or selected data.

The assistant must:
- Use retrieved, approved site content and cited sources as grounding context (RAG) where feasible.
- Cite the source documents used in an answer.
- Distinguish sourced facts from reasoning and recommendations.
- State when evidence is insufficient.
- Avoid fabricated citations and unsupported certainty.
- Avoid presenting itself as a legal, medical, or official policy authority.
- Never expose API keys or private system prompts.
- Provide a clear “AI-generated; verify sources” notice.
- Include safe input handling, rate limits, and sensible token limits.
- Have graceful offline/unconfigured states.

## 4.7 Methodology / Sources
- Explain how cases and metrics were selected.
- Explain data definitions and limitations.
- Provide a searchable bibliography/source registry.
- Show source organisation, title, publication date, access date, URL, and relevant claims.
- Explain update frequency and known coverage gaps.
- Include a correction/report-an-issue route.

## 4.8 About / Project
- State the educational purpose and scope.
- Explain that the site is a case-study and decision-support resource, not an official city monitoring system.
- Include acknowledgements and licensing notes where appropriate.

# 5. VISUAL DESIGN SYSTEM

Create a distinctive, premium visual identity inspired by modern civic-tech, climate research, and urban mobility dashboards.

Design direction:
- Clean editorial layout with generous whitespace.
- Deep charcoal / midnight navy for strong contrast.
- Sustainable green and restrained teal accents.
- Warm off-white or light neutral backgrounds.
- Carefully chosen warning colours for risk and data-quality states.
- Modern readable typography.
- Strong hierarchy, precise spacing, consistent radii, subtle shadows, and restrained motion.
- High-quality charts, maps, icons, cards, and diagrams.
- Avoid excessive gradients, glassmorphism, oversized empty hero areas, and generic template styling.

UX requirements:
- Responsive desktop sidebar or top navigation, with a usable mobile navigation pattern.
- Consistent page headers and content widths.
- Clear active navigation state.
- Functional search, filters, tabs, dropdowns, dialogs, and tooltips.
- Skeleton loading only while data is actually loading.
- Useful empty and error states.
- Keyboard-friendly interactions.
- Respect reduced-motion preferences.
- Do not sacrifice legibility for visual effects.

# 6. TECHNICAL ARCHITECTURE

First inspect the existing repository, its framework, scripts, dependencies, file structure, and current functionality. Preserve working code where sensible. Do not overwrite a functioning project blindly.

If starting from scratch, use a maintainable modern stack such as:
- Frontend: React + TypeScript + Vite (or an equally suitable supported framework).
- Styling: Tailwind CSS or well-structured CSS modules.
- Charts: a maintained charting library such as Recharts or ECharts.
- Maps: Leaflet with OpenStreetMap-compatible tiles, or another suitable mapping solution.
- Backend: secure server-side API routes or a small Node.js/TypeScript service.
- Database: Supabase/PostgreSQL when persistence and multi-user access are required.
- Authentication: optional for public browsing; required for private saved workspaces/admin functions.
- Validation: Zod or equivalent schema validation.
- Testing: unit tests plus browser-level end-to-end tests.

Choose the simplest architecture that can genuinely support the required functionality. Do not add dependencies without a reason.

## 6.1 Suggested data model

Design a relational schema with appropriate keys, indexes, constraints, and timestamps. Adapt it to the selected backend.

Suggested entities:
- `cities`
- `case_studies`
- `policies`
- `indicators`
- `indicator_observations`
- `data_sources`
- `source_claims`
- `ethical_assessments`
- `assessment_scores`
- `assessment_notes`
- `saved_comparisons`
- `ai_conversations` (only if persistence is enabled)
- `users` / profile records (only if authentication is enabled)
- `audit_logs` for privileged changes

Store units, geographic scope, observation timestamp, retrieval timestamp, source ID, and quality/status metadata with measurements. Avoid storing ambiguous numbers without definitions.

## 6.2 Realtime behaviour

Use realtime subscriptions only where they add value, such as:
- Newly ingested indicator observations.
- Dashboard data refresh notifications.
- Shared assessment updates, if collaboration is implemented.
- Admin/source-registry changes.

Requirements:
- Display connection status.
- Reconnect safely after network interruptions.
- Prevent duplicate subscriptions and memory leaks.
- Use sensible refresh intervals and caching.
- Do not simulate realtime with rapidly changing random numbers.
- If a source updates daily or monthly, communicate that cadence honestly.

## 6.3 External data integrations

Research and select appropriate data providers. Potential sources include:
- OpenAQ for air-quality observations, subject to current API availability and terms.
- European Environment Agency datasets and services.
- UK government / London air-quality and transport open-data sources.
- Official city open-data portals.
- OpenStreetMap for map features, respecting tile and attribution policies.
- Open-Meteo or another suitable weather source, subject to terms and rate limits.
- Public transport or cycling datasets where a city publishes usable data.

Before implementing an integration:
1. Verify the provider's current API documentation, access requirements, limits, and terms.
2. Identify geographic and temporal coverage.
3. Implement a provider adapter behind a stable internal interface.
4. Validate and normalise responses.
5. Cache responses appropriately.
6. Record source and retrieval timestamps.
7. Handle missing values, provider downtime, and rate limits.
8. Show attribution and data freshness in the UI.

Never scrape restricted sources or bypass access controls. Do not assume an API is free, keyless, unlimited, or permanently available.

# 7. AI INTEGRATION — REAL, SECURE, AND GROUNDED

Implement a real AI provider integration if credentials are supplied. Do not fake an AI chat interface.

Architecture:
- Browser sends the user prompt to a server-side endpoint.
- Server validates input and applies rate limits.
- Server retrieves relevant approved case-study/source content.
- Server calls the configured AI provider securely.
- Server returns the response and citations in a structured format.
- Browser renders the answer, sources, and uncertainty notes.

Configuration:
- Use environment variables for provider keys and model selection.
- Provide `.env.example` with placeholders only.
- Never commit real secrets.
- Never expose provider keys in frontend bundles, browser storage, logs, or error messages.
- If no key is configured, show a clear setup message and keep non-AI features fully usable.

AI system behaviour:
- Act as a balanced urban sustainability and ethical-engineering research assistant.
- Ground factual answers in the site's source registry and retrieved content.
- Cite only sources actually retrieved or included in context.
- Never invent source URLs, paper titles, authors, or publication dates.
- Label recommendations as analysis, not established fact.
- Discuss stakeholder groups and distributional effects.
- Explicitly mention evidence gaps and uncertainty.
- Avoid simplistic “car-free is always good” or “restrictions are always bad” conclusions.
- For numerical answers, show definitions, units, time periods, and source provenance.
- When asked for current facts, disclose the data retrieval date and limitations.

Add useful prompt suggestions, chat history if persistence is enabled, copy-answer, clear-chat, and source-opening actions. Do not add a fake typing animation that implies a response is being generated when it is not.

# 8. DATA QUALITY AND HONESTY

Every displayed indicator must have:
- Name and definition.
- Value and unit.
- Geographic scope.
- Observation period or timestamp.
- Source and source link.
- Retrieval/last-updated timestamp.
- Data-quality state: verified, provisional, estimated, sample, stale, or unavailable.

Rules:
- Never mix pollutants or units without explicit conversion.
- Do not compare cities using incompatible measurement periods or methods without a warning.
- Do not infer city-wide conditions from a single monitoring station.
- Do not treat vehicle counts as emissions measurements.
- Do not equate air-quality changes automatically with a particular policy's causal effect.
- If a derived metric is calculated, publish its formula and assumptions.
- Make missing data visible rather than silently filling it with zero.
- Sample data must be clearly labelled on every relevant chart and export.

# 9. MAP AND GEOSPATIAL EXPERIENCE

Implement a useful interactive map:
- City and case-study selection.
- Monitoring station markers when coordinates are available.
- Zone boundaries only when a trustworthy boundary dataset is available.
- Layer controls for available data.
- Marker details with measurement, unit, timestamp, and source.
- Legend, scale/context, and attribution.
- Accessible equivalent text/list view.

Do not draw invented low-emission-zone boundaries. If no verified boundary data exists, show a clearly labelled illustrative conceptual diagram or omit the boundary layer.

# 10. INTERACTION AND FUNCTIONALITY CHECKLIST

All visible controls must work.

Implement and test:
- Navigation and routing.
- Search and filter combinations.
- City selection.
- Date/time range selection where supported by data.
- Chart metric switching.
- Case-study detail navigation.
- Case-study comparison.
- Map layer toggles.
- Source links.
- AI prompt submission and error handling.
- Ethical assessment scoring and notes.
- Save/load assessment if persistence is configured.
- Export assessment to CSV or printable report.
- Responsive mobile navigation.
- Theme toggle only if both themes are fully styled.
- Copy/share actions where shown.

No dead buttons, fake dropdowns, non-functional tabs, placeholder links, or decorative controls that look interactive.

# 11. ACCESSIBILITY, PRIVACY, AND SECURITY

Accessibility:
- Aim for WCAG 2.2 AA.
- Semantic HTML and logical heading structure.
- Keyboard navigation and visible focus.
- Accessible names for controls.
- Sufficient colour contrast.
- Do not use colour alone to communicate status.
- Chart summaries or data tables for screen readers.
- Reduced-motion support.
- Map alternatives for users who cannot use visual maps.

Privacy:
- Collect the minimum personal data needed.
- Do not require login for public research content.
- Explain what is stored and why.
- Avoid collecting precise location unless a feature genuinely requires it and the user consents.
- Do not use personal data for AI prompts unless necessary and disclosed.
- Provide deletion/export controls for saved user content if accounts are implemented.

Security:
- Validate and sanitise all inputs.
- Use server-side secrets only.
- Apply rate limiting to AI and ingestion endpoints.
- Use secure headers and appropriate CORS rules.
- Protect privileged endpoints.
- Use least-privilege database access and row-level security where supported.
- Prevent SQL injection, XSS, CSRF where applicable, and unsafe file uploads.
- Do not expose stack traces or secrets to users.
- Keep dependencies maintained and avoid unnecessary packages.

# 12. CONTENT AND WRITING QUALITY

Write complete, useful, academically responsible content—not lorem ipsum.

Tone:
- Clear, professional, evidence-led, balanced, and understandable to undergraduate engineering students.
- Explain technical terms on first use.
- Use concise paragraphs, structured tables, diagrams, and examples.
- Avoid unsupported superlatives and promotional language.
- Explain both intended benefits and unintended consequences.

Include a clear ethical decision-making sequence:
1. Define the problem and affected area.
2. Identify stakeholders, including groups often excluded.
3. Establish baseline conditions.
4. Compare policy and engineering alternatives.
5. Assess benefits, burdens, rights, and risks.
6. Consult affected communities.
7. Pilot and monitor.
8. Publish transparent results.
9. Provide appeals and corrective mechanisms.
10. Reassess and adapt.

# 13. PERFORMANCE AND RELIABILITY

- Optimise images and avoid unnecessarily large assets.
- Lazy-load non-critical content.
- Split routes/components where useful.
- Avoid unnecessary rerenders and repeated API calls.
- Cache public data responsibly.
- Debounce search inputs.
- Handle slow networks.
- Provide useful offline/error states.
- Keep charts and maps usable on mobile.
- Avoid blocking the entire page if one external provider fails.
- Add error boundaries or equivalent fault isolation.
- Ensure the website can still explain the topic when live integrations are unavailable.

# 14. TESTING AND ACCEPTANCE CRITERIA

Do not declare completion until the following are checked:

## Build and runtime
- Install dependencies successfully.
- Development server starts without errors.
- Production build completes.
- No critical console errors.
- No broken imports or missing assets.
- Environment variables are documented.

## Functionality
- Every route loads directly and after refresh.
- Search and filters work together.
- Case-study comparisons display correct selected cases.
- Charts use the selected data and correct units.
- Map markers correspond to actual available coordinates.
- Source links open the cited source.
- AI works with a valid key and fails gracefully without one.
- No secret appears in frontend output.
- Assessment inputs calculate and export correctly.
- No control is inert.

## Data integrity
- Every real metric has provenance.
- Sample values are visibly labelled.
- Missing data is not represented as zero.
- Dates, units, and geographic scopes are shown.
- Unsupported causal claims are removed or qualified.

## Responsive and accessible
- Test narrow mobile, tablet, and desktop layouts.
- Check keyboard-only navigation.
- Check focus visibility and contrast.
- Check chart/map alternatives.
- Check reduced-motion behaviour.

Write automated tests for critical logic and at least one end-to-end happy path. Fix failures rather than merely listing them.

# 15. REQUIRED DELIVERABLES

Produce:
1. Complete working source code.
2. Clear project folder structure.
3. `README.md` with prerequisites, installation, configuration, run, build, and deployment instructions.
4. `.env.example` containing placeholders only.
5. Database schema/migrations and security policies if a database is used.
6. Source registry / seed data for verified case studies.
7. API integration documentation.
8. AI integration documentation and prompt behaviour.
9. Tests for critical functionality.
10. A short `IMPLEMENTATION_REPORT.md` describing completed features, verified tests, known limitations, and remaining setup requirements.

Do not include real API keys, passwords, tokens, or private credentials in deliverables.

# 16. EXECUTION PLAN

Work in this order:

**Phase A — Repository audit**
- Inspect the existing project.
- Identify framework, commands, current routes, reusable components, and defects.
- Preserve existing working functionality.

**Phase B — Research and data model**
- Verify case-study sources.
- Define the data model and provenance rules.
- Identify which data integrations are genuinely feasible.

**Phase C — Design system and core pages**
- Build navigation, layout, typography, responsive design, and page structure.
- Implement complete educational content and case-study pages.

**Phase D — Interactive features**
- Implement dashboard, charts, map, filters, comparisons, and ethical assessment.

**Phase E — AI**
- Implement secure server-side provider integration and grounded retrieval.
- Add citations, error states, and no-key fallback.

**Phase F — Persistence and realtime**
- Implement database and realtime updates only where configured and justified.
- Add access policies, validation, and connection status.

**Phase G — QA**
- Run linting, type checks, tests, and production build.
- Test all user journeys and screen sizes.
- Fix defects and verify again.

**Phase H — Handover**
- Write documentation.
- Provide exact local run commands.
- List required environment variables.
- State which features are live, which require credentials, and which use clearly labelled sample data.

# 17. FINAL NON-NEGOTIABLE RULES

1. Build the actual website; do not return only a plan or design proposal.
2. Do not fabricate live data, research, citations, API responses, or AI functionality.
3. Do not use random-number generators to imitate real-time environmental readings.
4. Do not make API secrets available to the browser.
5. Do not invent geospatial boundaries or claim unsupported policy impacts.
6. Do not sacrifice accessibility, privacy, or security for visual polish.
7. Do not remove working project features without a documented reason.
8. Do not leave visible controls non-functional.
9. Do not stop at the first successful build; test the actual user flows.
10. If credentials or external datasets are unavailable, implement a transparent, useful fallback and document exactly what is needed to enable the live feature.
11. Make the result polished enough for a university engineering case-study presentation while retaining the technical and research integrity of a serious public-facing project.

## DEFINITION OF DONE

The project is complete only when a user can open the website, understand the ethical-engineering challenge, explore properly sourced city case studies, compare interventions, inspect available environmental or mobility data with honest freshness labels, use the ethical assessment tool, and interact with a genuinely integrated AI research assistant when credentials are configured—without encountering fake functionality or misleading claims.

**Now inspect the repository, implement the complete application, run it, test it, fix all discovered issues, and deliver the finished working project.**
