// Shared product catalog  -  single source of truth for all Stripe checkout flows
// Each product has a paymentLink that points directly to a buy.stripe.com URL
// Canonical named track SKU -> track number map verified against app/lib/curriculum-tracks-ui.ts
export const NAMED_TRACK_NUMBER_MAP: Record<string, number> = {
    single_track: 1,
    module_engineering: 1,
    module_ai_economics: 2,
    module_rd_capital: 3,
    module_capstone: 4,
    module_product_mgmt: 5,
    module_pm: 5,
    module_investor: 10,
    module_cto: 13,
    module_leadership: 14,
    module_startup: 26,
};

export interface Product {
    name: string;
    description: string;
    price: number; // in cents
    mode: 'payment' | 'subscription';
    interval?: 'month' | 'year';
    category?: string;
    paymentLink: string; // Direct Stripe Payment Link URL
}

export const PRODUCTS: Record<string, Product> = {
    // --- UNIFIED ENTERPRISE PASS ---
    all_access_pass: {
        name: 'All-Access Vault Pass',
        description: 'Instant, lifetime access to all 13 authority tracks, 160+ framework modules, strategic enterprise tools, and continuously updating intelligence.',
        price: 99900, // $999.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/9B600c8aW3jc3drdgk2B20z', // Dynamically Generated Live Link
    },
    team_license_pass: {
        name: 'Enterprise Team License (10 Seats)',
        description: 'B2B Corporate access. Instantly provision up to 10 seats of the All-Access Vault Pass for your engineering leadership and PM layer.',
        price: 499900, // $4,999.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/4gMbIU4YK9HAeW9eko2B20A', // Dynamically Generated Live Link
    },
    // --- DIAGNOSTIC TOOLS ---
    tools_library_unlock: {
        name: 'Diagnostic Tools Library Access',
        description: 'Unlimited access to all diagnostic tools (PDI, AUEB, APER, EV-SE). Generate unlimited board-ready reports.',
        price: 19900, // $199.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/9B6aEQ1My3jceW9b8c2B20D',
    },
    // --- CURRICULUM ---
    single_module: {
        name: 'Single Curriculum Module',
        description: 'Lifetime access to one complete curriculum module with all lessons, exercises, and assessments.',
        price: 2900, // $29.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    single_track: {
        name: 'Single Curriculum Track',
        description: 'Lifetime access to one complete curriculum track with all modules, lessons, exercises, and assessments.',
        price: 14900, // $149.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_engineering: {
        name: 'Engineering Economics  -  Track Access',
        description: 'Lifetime access to the Engineering Economics Foundations track (Track 1). All 16 modules, lessons, and assessments.',
        price: 14900, // $149.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_ai_economics: {
        name: 'AI Economics  -  Track Access',
        description: 'Lifetime access to the AI Economics track (Track 2). All 16 modules, lessons, and assessments.',
        price: 14900, // $149.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_rd_capital: {
        name: 'R&D Capital Management  -  Track Access',
        description: 'Lifetime access to the R&D Capital Management track (Track 3). All 15 modules, lessons, and assessments.',
        price: 14900, // $149.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_capstone: {
        name: 'Capstone Applied Practice  -  Track Access',
        description: 'Lifetime access to the Capstone & Applied Practice track (Track 4). All 15 modules, lessons, and assessments.',
        price: 14900, // $149.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_bundle_3: {
        name: '3-Track Curriculum Bundle',
        description: 'Choose any 3 curriculum tracks. Lifetime access to all included modules.',
        price: 34900, // $349.00 (save $98)
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/28EeV6gHscTMcO1fos2B21e',
    },
    full_curriculum: {
        name: 'Full Curriculum Bundle  -  All 23 Tracks',
        description: 'All 23 authority tracks, 293 modules, 400+ lessons, all diagnostic tools, lifetime access.',
        price: 99900, // $999.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/9B600c8aW3jc3drdgk2B20z',
    },
    module_cto: {
        name: 'Engineering Leader / CTO  -  Track Access',
        description: 'Lifetime access to the Engineeering Leader / CTO track.',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_pm: {
        name: 'Product Manager / CPO  -  Track Access',
        description: 'Lifetime access to the Product Manager / CPO track.',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_investor: {
        name: 'PE / VC / Investor  -  Track Access',
        description: 'Lifetime access to the PE / VC / Investor track.',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_ai_enterprise: {
        name: 'AI & Enterprise Architect  -  Track Access',
        description: 'Lifetime access to the AI & Enterprise Architect track.',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_devops: {
        name: 'DevOps & Platform Economics  -  Single Module',
        description: 'Lifetime access to one DevOps & Platform Economics module (Track 5).',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_product_mgmt: {
        name: 'Product Management Economics  -  Single Module',
        description: 'Lifetime access to one Product Management Economics module (Track 6).',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_security: {
        name: 'Security & Compliance Economics  -  Single Module',
        description: 'Lifetime access to one Security & Compliance Economics module (Track 7).',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_financials: {
        name: 'Executive Financials & M&A Diligence  -  Track Access',
        description: 'Lifetime access to the Executive Financials & M&A Diligence track.',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_data: {
        name: 'Data & Analytics Economics  -  Single Module',
        description: 'Lifetime access to one Data & Analytics Economics module (Track 8).',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_leadership: {
        name: 'Engineering Leadership  -  Single Module',
        description: 'Lifetime access to one Engineering Leadership module (Track 9).',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },
    module_startup: {
        name: 'Startup Economics  -  Single Module',
        description: 'Lifetime access to one Startup Economics module (Track 10).',
        price: 14900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x',
    },

    // --- GUIDES (DYNAMIC TIERS) & TOOLKIT ---
    premium_guide_29: {
        name: 'The Builder, PM & Operator Survival Kit (Standard Edition)',
        description: 'Instant download of all 5 battle-tested P&L spreadsheets, SPEC.md / AGENTS.md vibe-to-production templates, AI feature pricing stress-testers, Zombie Feature kill-list matrices, 12-slide CFO board decks, $250K+ executive career playbooks, plus live interactive Workspace (/workspace) access.',
        price: 2900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/fZudR2aj44ng8xLeko2B21c', // Official Live Stripe Link
    },
    premium_guide_79: {
        name: 'The Complete AI Builder & Executive Playbook System (Complete Bundle)',
        description: 'Complete Access: Full $29 Survival Kit, live interactive Workspace (/workspace), PLUS all 13 specialized playbooks (Agentic AI Costs & MCP Governance, Hybrid Credit Pricing, Cloud FinOps, PE Due Diligence, Coding Tool ROI).',
        price: 7900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/6oUdR2ezk2f8aFT9042B21d', // Official Live Stripe Link
    },
    operating_kit_standard: {
        name: 'The Builder, PM & Operator Survival Kit (Standard Edition)',
        description: 'Instant download of all 5 battle-tested P&L spreadsheets, SPEC.md / AGENTS.md vibe-to-production templates, AI feature pricing stress-testers, Zombie Feature kill-list matrices, 12-slide CFO board decks, $250K+ executive career playbooks, plus live interactive Workspace (/workspace) access.',
        price: 2900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/fZudR2aj44ng8xLeko2B21c',
    },
    operating_kit_complete: {
        name: 'The Complete AI Builder & Executive Playbook System (Complete Bundle)',
        description: 'Complete Access: Full $29 Survival Kit, live interactive Workspace (/workspace), PLUS all 13 specialized playbooks (Agentic AI Costs & MCP Governance, Hybrid Credit Pricing, Cloud FinOps, PE Due Diligence, Coding Tool ROI).',
        price: 7900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/6oUdR2ezk2f8aFT9042B21d',
    },
    premium_guide_99: {
        name: 'Premium Guide Access ($99 Tier)',
        description: 'Access to one premium guide.',
        price: 9900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v', // Real Link
    },
    premium_guide_129: {
        name: 'Premium Guide Access ($129 Tier)',
        description: 'Access to one premium guide.',
        price: 12900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00w9AMaj46vobJXgsw2B20w', // Real Link
    },
    premium_guide_149: {
        name: 'Premium Flagship Guide ($149 Tier)',
        description: 'Access to one premium flagship playbook.',
        price: 14900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00wfZa1Myf1U3dra482B20x', // Real Link
    },
    premium_bundle_ultimate: {
        name: 'Ultimate Guides Bundle',
        description: 'Complete access to all 13 premium guides/playbooks across all pricing tiers. Save over $500.',
        price: 39900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/6oUfZa1My6vodS57W02B20y', // Real Link
    },

    // --- ADVISORY (CORE TIERS) ---
    gut_check: {
        name: 'Live 60-Minute "Unstick My Product, Agent, or Pricing" Working Session',
        description: '48-hour turnaround screen-share session with Richard Ewing to unstick a vibe-coded app stuck at 80% (Supabase RLS, Stripe webhooks, auth), fix a 5x AI bill spike, wire an MCP workflow, or prep a high-stakes board/interview deck. Includes the $79 Complete Bundle free.',
        price: 45000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/eVqbIU1My8Dw01f7W02B204',
    },
    insolvency_diagnostic: {
        name: 'The 14-Day "Automate the Department & Turnaround P&L" Sprint',
        description: '14-day fixed-scope sprint: replace $5,000/mo of bloated SaaS seats and manual support/ops busywork with governed MCP + n8n workflows, audit feature-level ROI, redesign AI tier packaging, and deliver a board-ready P&L deck.',
        price: 250000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/8x25kw62O9HA6pDb8c2B203',
    },
    ai_cost_governance: {
        name: 'AI Cost Governance',
        description: 'Dedicated AI economics analysis with unit economics model, collapse point calculation, and margin protection plan.',
        price: 500000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/9B64gs4YK070dS57W02B201',
    },
    strategy_session: {
        name: '1-on-1 Strategy Session',
        description: '60-minute live strategy session with Richard Ewing, Product & AI Economist.',
        price: 50000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/dRm6oAbn8bPIdS5gsw2B20j',
    },
    full_audit: {
        name: 'The 21-Day "0-to-1 Production AI App & AEO Traffic Engine" Build Sprint',
        description: '21-day hands-on architecture and build sprint to ship a live production AI application or interactive calculator funnel on Cloudflare Edge with Supabase, Stripe billing, /llms.txt, and FAQPage citation schemas built in.',
        price: 750000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/7sY14g76ScTM7tH2BG2B202',
    },
    hallucination_tax_audit: {
        name: 'The 21-Day "0-to-1 Production AI App & AEO Traffic Engine" Build Sprint',
        description: '21-day hands-on architecture and build sprint to ship a live production AI application or interactive calculator funnel on Cloudflare Edge with Supabase, Stripe billing, /llms.txt, and FAQPage citation schemas built in.',
        price: 750000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/7sY14g76ScTM7tH2BG2B202',
    },
    ai_policy_readiness: {
        name: 'AI Policy Readiness Assessment',
        description: '67% of your employees use AI tools. Only 18% of orgs have policies. EU AI Act fines hit 7% of global turnover. We audit your AI governance posture and deliver a 90-day compliance roadmap.',
        price: 250000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQbIU2QC7zs4hvfos2B214',
    },
    agent_production_readiness: {
        name: 'Agent Production Readiness Assessment',
        description: '88% of AI agent projects fail in production. We score your agent fleet across 12 dimensions: drift risk, token budget controls, semantic monitoring, ownership model, and kill switch architecture.',
        price: 500000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/cNi4gscrcaLEeW9dgk2B215',
    },
    shadow_ai_remediation: {
        name: 'Shadow AI Remediation Program',
        description: 'Full-stack shadow AI cleanup: discovery scan, policy creation, employee training, tool consolidation, and ongoing governance monitoring. From chaos to controlled in 90 days.',
        price: 1000000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00w6oA62O8DweW97W02B216',
    },
    retainer: {
        name: 'Independent Oversight  -  Monthly',
        description: 'Board-level economic sanity checks: 4 hours/month, quarterly board report, continuous PDI monitoring, async access.',
        price: 500000,
        mode: 'subscription',
        interval: 'month',
        paymentLink: 'https://buy.stripe.com/14AdR24YK3jc15j4JO2B200',
    },

    // --- BOARD & FRACTIONAL LEADERSHIP ---
    board_observer: {
        name: 'Board Observer  -  Monthly',
        description: 'Quarterly board meeting attendance, independent technical oversight, pre-meeting prep, written assessment, async advisory.',
        price: 250000,
        mode: 'subscription',
        interval: 'month',
        paymentLink: 'https://buy.stripe.com/cNibIUbn80709BP9042B20k',
    },
    due_diligence: {
        name: 'PE/VC Due Diligence Partner',
        description: 'Pre-acquisition technical assessment, hidden liability identification, engineering team evaluation, investment committee deliverable.',
        price: 1500000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/00w5kwfDoaLEbJXb8c2B20l',
    },
    pe_intelligence_tier: {
        name: 'Private Equity Intelligence Tier',
        description: 'Unlimited M&A PDF Exports, Q-PEP Remediation Roadmaps, and CISO Dashboard Access.',
        price: 99900,
        mode: 'subscription',
        interval: 'year',
        paymentLink: 'https://buy.stripe.com/4gM8wIgHs6vo15j3FK2B20B',
    },
    fractional_cpo: {
        name: 'Fractional CPO  -  Monthly',
        description: '2-3 days/week embedded: product strategy, roadmap ownership, engineering economics oversight, board reporting, hiring.',
        price: 1000000,
        mode: 'subscription',
        interval: 'month',
        paymentLink: 'https://buy.stripe.com/4gMcMY9f0070eW95NS2B20m',
    },

    // --- CERTIFICATION & WORKSHOPS ---
    practitioner_certification: {
        name: 'AI Practitioner Certification Pass',
        description: 'Complete practitioner access to all AI economics, systems mapping, and model arbitrage curriculum modules.',
        price: 24900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/7sYeV6gHs9HA15jccg2B21f',
    },
    certification: {
        name: 'AI Economist Certification (CPE)',
        description: 'Professional certification in AI economics methodology. 12 modules, 48 hours, exam + curriculum access + digital certificate.',
        price: 150000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/aFa28k1My2f8g0ddgk2B20d',
    },
    workshop: {
        name: 'Workshop / Speaking Engagement',
        description: 'Half-day or full-day workshop on engineering economics, AI cost governance, or technical debt quantification.',
        price: 500000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/6oUbIUbn88DweW9gsw2B20i',
    },
    workshop_rd_masterclass: {
        name: 'R&D Capital Allocation Masterclass',
        description: '4-hour hands-on workshop (10-30 people). Teams learn to measure technical debt, calculate refactoring ROI, and build the business case.',
        price: 800000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/eVqdR2ezk0709BP5NS2B20e',
    },
    workshop_board_reporting: {
        name: 'Board-Ready Technical Reporting',
        description: '2-hour executive session (5-15 people). CTOs learn to present tech metrics in financial language; boards learn what to ask.',
        price: 500000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/8x24gs2QCdXQ29n6RW2B20f',
    },
    workshop_ai_governance: {
        name: 'AI Cost Governance Workshop',
        description: '4-hour workshop (10-25 people). Map AI spend, identify collapse points, build cost governance frameworks.',
        price: 800000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/aFadR2dvgf1UaFT6RW2B20g',
    },
    keynote_speaking: {
        name: 'Keynote Speaking Engagement',
        description: '45-60 minute keynote on technical debt, AI unit economics, or the negative-carry code crisis. Includes Q&A.',
        price: 500000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/bJe8wIdvgf1UcO15NS2B20h',
    },
    white_label: {
        name: 'White-Label Tool Licensing  -  Monthly',
        description: 'License Richard Ewing diagnostic tools (PDI, AUEB, APER, EV-SE) for your organization under your own brand.',
        price: 150000,
        mode: 'subscription',
        interval: 'month',
        paymentLink: 'https://buy.stripe.com/cNiaEQfDodXQ15j7W02B20n',
    },

    // --- PARTNERSHIPS ---
    partner_licensed: {
        name: 'Licensed Partner  -  Monthly',
        description: 'White-label frameworks for your consulting practice. Includes training, co-branded case studies, and tools access.',
        price: 250000,
        mode: 'subscription',
        interval: 'month',
        paymentLink: 'https://buy.stripe.com/8x26oA62O6vo4hvgsw2B20o',
    },

    // --- INDIVIDUAL PREMIUM GUIDES (all use generic premium_guide link) ---
    guide_ai_economics: {
        name: 'The AI Economics Deep Dive',
        description: 'The most comprehensive AI economics guide: token economics, model routing, Cost of Predictivity, RAG optimization, hallucination cost quantification.',
        price: 2900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_pe_due_diligence: {
        name: 'PE Technology Due Diligence Guide',
        description: 'Insider PE due diligence guide: 15 red flags, valuation impact, technical debt methodology, deal-killer case studies.',
        price: 2900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_vc_assessment: {
        name: 'VC Technology Assessment Framework',
        description: 'Technology risk evaluation before investing: technical founder assessment, velocity indicators, 10-minute diligence checklist.',
        price: 2900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_saas_metrics: {
        name: 'SaaS Metrics Masterclass',
        description: 'Bridge engineering metrics and SaaS financials: Rule of 40, NRR improvement, CAC payback, engineering ROI.',
        price: 2900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_cloud_finops: {
        name: 'Cloud FinOps & Infrastructure Economics',
        description: 'Cloud cost optimization: right-sizing, reserved instances, spot architecture, FinOps team structure, 12-week savings program.',
        price: 2900,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_ai_governance: {
        name: 'AI Governance & Audit Framework',
        description: 'Comprehensive compliance preparation for the EU AI Act and SOC 2 AI controls.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_eng_due_diligence_2026: {
        name: 'Engineering Due Diligence for M&A 2026',
        description: 'Complete PE/VC checklist for assessing modern AI-enabled engineering organizations.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_cybersecurity_economics: {
        name: 'Cybersecurity Economics Playbook',
        description: 'Translating cyber risk, zero trust architectures, and breach prevention into CFO-ready financial modeling.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_ai_talent_strategy: {
        name: 'AI Talent Strategy & Compensation Guide',
        description: 'Hiring, retaining, and evaluating ML engineers in a hyper-competitive market context.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_consumption_pricing: {
        name: 'Consumption-Based Pricing Playbook',
        description: 'How to transition SaaS models to usage-based billing without destroying customer retention.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_agentic_ai_cost: {
        name: 'Agentic AI Cost Guide',
        description: 'Determine the exact unit economics and API inference burndown rates of autonomous LLM agents.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_cloud_finops_playbook: {
        name: 'Cloud FinOps Playbook',
        description: 'Strategic right-sizing frameworks and financial alignment for multi-cloud enterprise deployments.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_eng_productivity_metrics: {
        name: 'Engineering Productivity Metrics 2026',
        description: 'DORA and SPACE are a start, but incomplete. See how high-performing teams measure true use.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_ai_coding_roi: {
        name: 'AI Coding Tools ROI Calculator',
        description: 'Precisely quantify the economic return on GitHub Copilot, Cursor, and AI-enabled IDP investments.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },
    guide_green_software: {
        name: 'Green Software Engineering Economics',
        description: 'Balancing ESG commitments with infrastructure cost realities in high-compute AI environments.',
        price: 2900, mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ3cogHs3jc5lz3FK2B20p',
    },

    // --- B2B ENTERPRISE ---
    enterprise_curriculum_license: {
        name: 'Enterprise Curriculum License (10 Seats)',
        description: 'B2B 10-seat license to the full Vault LMS curriculum. Includes team progress reporting and 1 kickoff advisory session.',
        price: 150000,
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQ5kw62O9HAeW90ty2B20C',
    },

    // --- ASSESSMENT ---
    executive_report: {
        name: 'AI Economics Executive Report',
        description: 'Detailed PDF report with AI Economics Score, dimension-by-dimension analysis, industry benchmarks, board-ready summary, and personalized remediation priorities.',
        price: 9700, // $97.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/dRm28k76Sf1U8xL9042B21b',
    },

    // --- AI INTEGRATION ADVISOR ---
    ai_advisor_monthly: {
        name: 'AI Integration Advisor  -  Monthly',
        description: 'Unlimited AI-powered business consultations. Interactive advisor generates personalized AI integration roadmaps for your business. Powered by Exogram AI Governance + Google Gemini.',
        price: 24900,
        mode: 'subscription',
        interval: 'month',
        paymentLink: 'https://buy.stripe.com/3cIaEQezkbPIeW9fos2B211',
    },
    ai_advisor_yearly: {
        name: 'AI Integration Advisor  -  Annual',
        description: 'Unlimited AI-powered business consultations. Save 33% with annual billing. Interactive advisor generates personalized AI integration roadmaps for your business.',
        price: 199700,
        mode: 'subscription',
        interval: 'year',
        paymentLink: 'https://buy.stripe.com/fZu00caj43jceW9b8c2B212',
    },

    // --- AI INTEGRATION SYSTEM ---
    ai_integration_starter: {
        name: 'AI Integration System  -  Starter',
        description: 'Core AI Integration System: AI Readiness Audit Template, 30+ prompts for Claude & ChatGPT, Business Process Scoring Matrix, Strategic Roadmap Generator, 30-Day Kickstart Plan, ROI Calculator. Modules 1-6.',
        price: 99700, // $997.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/eVq7sEbn8aLE9BPb8c2B20Y',
    },
    ai_integration_complete: {
        name: 'AI Integration System  -  Complete',
        description: 'Full AI Integration System: All 10 modules, 50+ prompts, AI Tool Selection Guide, Quarterly Review Framework, 100-point Implementation Checklist, priority email support. Lifetime access.',
        price: 199700, // $1,997.00
        mode: 'payment',
        paymentLink: 'https://buy.stripe.com/5kQfZabn87zs5lz0ty2B20Z',
    },

    // --- STANDALONE PAY-TO-REVEAL SOFTWARE TOOLS (ADR-0021) ---
    vibe_scan_29: {
        name: 'Vibe-Coded App & AI Agent Security Scanner (Single Scan Pass)',
        description: 'Opens every full entrypoint-to-sink vulnerability trace, SQL/TypeScript remediation patches, 1-click Cursor and Claude Code fix prompts, and 24-hour verification re-scans.',
        price: 2900,
        mode: 'payment',
        paymentLink: '/tools/vibe-security-scanner',
    },
    vibe_scan_49: {
        name: 'Vibe-Coded App & AI Agent Security Scanner (Founder & CTO Clearance Pack)',
        description: 'Everything in Single Scan Pass plus Signed Buyer Security Clearance Certificate PDF, 30-day unlimited verification re-scans, and HMAC-signed public verification badge.',
        price: 4900,
        mode: 'payment',
        paymentLink: '/tools/vibe-security-scanner',
    },
    dept_playbook_39: {
        name: 'Department AI Risk & SOP Playbook (Single Department Pack)',
        description: 'Opens all 8 stack-customized governed AI SOPs, SOX / EU AI Act human approval matrix, sanitized prompts, and 5-tab live-formula Excel (.xlsx) financial reconciliation model.',
        price: 3900,
        mode: 'payment',
        paymentLink: '/tools/department-ai-playbook',
    },
    dept_playbook_79: {
        name: 'Department AI Risk & SOP Playbook (Complete 5-Department Bundle)',
        description: 'All 40 governed AI SOPs across Finance, Operations, Customer Support, HR, and Small Business, 6-tab master Excel (.xlsx) model, and Board-Ready Company AI Acceptable Use Policy PDF.',
        price: 7900,
        mode: 'payment',
        paymentLink: '/tools/department-ai-playbook',
    },

    // --- GOVERNANCE SKILLS (21 DEPLOYABLE RUNTIME SYSTEMS) ---
    'skill_context-rot-prevention': {
        name: 'Claude Context Rot Prevention System',
        description: 'Prevents semantic contamination, recursive patching, retry inflation, and repository drift in long-horizon Claude sessions.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/6oUaEQ0Iu1b4cO1b8c2B20E',
    },
    'skill_runtime-governance': {
        name: 'Runtime Governance for Claude Code',
        description: 'Enforce execution gating, admissibility pipelines, rollback containment, and runtime interception to stop unsafe agentic actions before they execute.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/9B6cMY2QC4ng29na482B20F',
    },
    'skill_hallucination-debt-reduction': {
        name: 'Hallucination Debt Reduction for Agents',
        description: 'Mitigate verification burden, retry inflation curves, and synthetic QA growth by eliminating probabilistic assumptions in agentic workflows.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/4gM8wI9f04ng8xLb8c2B20G',
    },
    'skill_ai-engineering-economics': {
        name: 'AI Engineering Economics Models',
        description: 'Map and optimize synthetic COGS, orchestration cost curves, and governance drag expansion.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/9B63coezk1b415j4JO2B20H',
    },
    'skill_mcp-governance': {
        name: 'MCP Governance for Claude Code',
        description: 'Establish enterprise-grade access and runtime limits for Model Context Protocol systems to prevent unconstrained server execution and data exfiltration.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/eVq28k3UGg5Y8xLfos2B20I',
    },
    'skill_deterministic-agentic-engineering': {
        name: 'Deterministic Agentic Engineering for Claude',
        description: 'The unified flagship Orchestrator and Admissibility Engine for deterministic agentic engineering.',
        price: 29900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/7sY9AMbn80705lz5NS2B20R',
    },
    'skill_verification-burden-collapse': {
        name: 'Claude Verification Burden Collapse Governance System',
        description: 'Zero-trust validation pipelines for autonomous outputs.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_repository-drift-prevention': {
        name: 'Cursor Repository Drift Prevention',
        description: 'Continuous divergence detection and deterministic alignment protocols.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_agentic-change-management': {
        name: 'Agentic Infrastructure Change Management',
        description: 'Cryptographic CAB approvals for autonomous infrastructure mutations.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_context-window-compression': {
        name: 'Claude Context Window Compression',
        description: 'Semantic prioritization and truncation for LLM token economy.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_autonomous-execution-safety': {
        name: 'Claude Autonomous Execution Safety',
        description: 'Shell command whitelisting and blast-radius containment.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_tool-permission-governance': {
        name: 'Agent Tool Permission Governance',
        description: 'Dynamic MCP tool provisioning based on rigorous task manifests.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_ai-cost-containment': {
        name: 'AI Agent Cost Containment',
        description: 'Real-time USD burn tracking with financial circuit breakers.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_orchestration-entropy': {
        name: 'Orchestration Entropy Governance',
        description: 'Govern multi-agent workflow instability and runaway chains.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_retry-inflation-control': {
        name: 'Claude Retry Inflation Controls',
        description: 'Stop recursive retry loops from destroying margins and execution stability.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_context-engineering-system': {
        name: 'Context Engineering Architecture System',
        description: 'Recursive context chunking, semantic caching layers, memory tiering, and deterministic data filtering for consistent agent reasoning.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_spec-driven-development-system': {
        name: 'Spec-Driven Development Framework',
        description: 'Structured, machine-readable specifications as executable contracts for AI coding agents.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_eval-driven-development-system': {
        name: 'Eval-Driven Development Pipeline',
        description: 'Automated evaluation pipeline benchmarking AI outputs against ground truth datasets before production.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_margin-engineering-system': {
        name: 'AI Margin Engineering System',
        description: 'Feature-level P&L instrumentation and margin floor enforcement to prevent AI Margin Collapse.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_ai-finops-instrumentation': {
        name: 'Feature-Level AI FinOps Instrumentation',
        description: 'Real-time, feature-level cost allocation for AI inference and token burn attribution.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
    'skill_ai-liability-assessment': {
        name: 'AI Liability Gradient Assessment',
        description: 'Risk assessment framework mapping AI liability gradients and EU AI Act regulatory exposure.',
        price: 9900,
        mode: 'payment',
        category: 'guide',
        paymentLink: 'https://buy.stripe.com/28E8wI1My8DwcO19042B20v',
    },
};
