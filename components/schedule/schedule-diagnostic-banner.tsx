'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { ShieldAlert, TrendingDown } from 'lucide-react';

interface DiagnosticSourceConfig {
  title: string;
  badgeLabel: string;
  description: string;
}

const SOURCE_CONFIGS: Record<string, DiagnosticSourceConfig> = {
  'tools-open-source-guardrails': {
    title: 'AI Coding Agent Guardrails & Delivery Pipeline Rollout',
    badgeLabel: 'Open-Source Guardrails Session',
    description: 'Select a working session below. Bring your current repositories, CI workflows, and AI coding agent setup so we wire deterministic plan locks, test-integrity gates, and pre-commit checks across your engineering team.',
  },
  'articles-hub': {
    title: 'Canonical Frameworks & Executive Research Working Session',
    badgeLabel: 'Research Reader Session',
    description: 'Select a working session below. Bring your AI roadmap, unit margin numbers, or agent architecture so we turn these frameworks into a concrete 30-day plan.',
  },
  'recap-built-in': {
    title: 'Built In Architecture & Agent Governance Review',
    badgeLabel: 'Built In Reader Session',
    description: 'Select a working session below. Bring your AI agent stack, database boundaries, or engineering hiring loop so we can apply these Built In frameworks directly to your team.',
  },
  'recap-cio-com': {
    title: 'CIO.com Cloud Bill & R&D Capital Review',
    badgeLabel: 'CIO.com Reader Session',
    description: 'Select a working session below. Bring your AI cloud invoices, feature margins, or QBR deck so we can isolate unit-cost leaks and build a 30-day recovery plan.',
  },
  'recap-hackernoon': {
    title: 'Product Financial Scorecard & PMF Review',
    badgeLabel: 'Product Economics Session',
    description: 'Select a working session below. Bring your product roadmap and unit margin numbers so we can build a CFO-ready financial scorecard.',
  },
  'article-upsell-450': {
    title: '60-Minute 1-on-1 AI P&L & Roadmap Teardown ($450)',
    badgeLabel: 'Live Executive Teardown',
    description: 'Select a 60-minute teardown slot below. Bring your cloud bills, AI feature pricing, and backlog priorities to isolate margin leaks in one session.',
  },
  'compare-ev-se-vs-jellyfish': {
    title: 'Enterprise Value Per Engineer vs. Activity Dashboards',
    badgeLabel: 'Board Engineering ROI Review',
    description: 'Select a working session below. Bring your current engineering metrics and payroll allocation so we can tie developer output directly to enterprise value.',
  },
  'return-on-ai-investment': {
    title: 'Return on AI Investment (ROAI) Stress-Test',
    badgeLabel: 'Pilot Margin & Payback Audit',
    description: 'Select a working session below. Bring your active AI pilot budgets and adoption telemetry so Finance and Product agree on what earns a renewal.',
  },
  'industry-agritech': {
    title: 'AgriTech AI Economics & Field Infrastructure Audit',
    badgeLabel: 'AgriTech Unit Margin Review',
    description: 'Select a working session below. Bring your sensor data, inference bills, and SaaS pricing tiers so we protect margins across seasonal usage spikes.',
  },
  'industry-cleantech': {
    title: 'CleanTech & Energy AI Margin & Governance Audit',
    badgeLabel: 'CleanTech R&D Capital Review',
    description: 'Select a working session below. Bring your grid modeling, forecasting cloud spend, and enterprise contract terms so AI scale expands profit.',
  },
  'audited-award-winning-ai-project-cloud-bill': {
    title: 'Post-Pilot AI Cloud Bill & Exception Queue Audit',
    badgeLabel: 'Unit Cost & Margin Review',
    description: 'Select a 60-minute teardown below. Bring one live AI workflow invoice and its exception handling hours so we verify true cost per completed task.',
  },
  'is-anything-standing-between-your-ai-agent-and-your-database': {
    title: '3-Gate AI Agent Database Boundary Audit',
    badgeLabel: 'Deterministic Execution Review',
    description: 'Select a working session below. Bring your agent tool schemas and database credentials so we replace prompt guardrails with deterministic gates.',
  },
  'ai-workplace-leadership': {
    title: 'AI Workplace & Leadership Floor Review',
    badgeLabel: 'Workslop, Spans & Trust Reset',
    description: 'Select a 30-minute working session with me below. Bring your current team charter, manager span counts, or leadership memos. We will isolate where trust is slipping and map one clear reset you can run on Monday.',
  },
  'stop-being-a-meat-proxy-leader': {
    title: 'Leadership Voice & Human Holdback Review',
    badgeLabel: 'Executive Candor Audit',
    description: 'Select a 30-minute session with me below. Bring recent leadership memos or town-hall notes so we can separate private AI prep from rooms where only your real voice builds trust.',
  },
  'absorbing-ai-twice-eight-report-cliff': {
    title: 'Manager Span & Overload Reset Session',
    badgeLabel: '8-Report Ceiling Review',
    description: 'Select a working session with me below. Bring your current engineering or product org chart and review queue drag so we can rebalance spans without rebuilding layers of bureaucracy.',
  },
  'workslop-tax-botsitting-burnout': {
    title: 'Team AI Slop Charter & Review Load Reset',
    badgeLabel: 'Botsitting Cleanup Audit',
    description: 'Select a session with me below. Bring three recent team specs or pull requests so we can cut cleanup drag and put a plain human-ownership charter in place.',
  },
  'you-have-ai-14-day-deadline-trap': {
    title: '14-Day AI Deadline & Delivery Scoping Reset',
    badgeLabel: 'Board FOMO & VP Trust Audit',
    description: 'Select a 30-minute working session with me below. Bring your current aggressive AI roadmap commitments so we can separate fast prototypes from real production integration and reset board expectations.',
  },
  'rebuilding-internal-social-permission': {
    title: 'Internal Social Permission & Town-Hall Reset',
    badgeLabel: 'Layoff Theater & Fear Audit',
    description: 'Select a confidential session with me below. We will audit where layoff panic is driving fake AI adoption metrics and script an unscripted Q&A that gets honest feedback back on the floor.',
  },
  'death-of-headcount-empire-building': {
    title: 'Player-Coach Scorecard & Incentive Redesign',
    badgeLabel: 'Anti-Empire Leadership Audit',
    description: 'Select a working session with me below. Bring your engineering and product career ladders so we can decouple executive pay from direct-report headcount and promote real technical judgment.',
  },
  'stop-putting-ai-agents-on-org-chart': {
    title: 'Agent Ownership & Accountability Gate Review',
    badgeLabel: 'Human Owner & Circuit Breaker Audit',
    description: 'Select a 30-minute session with me below. Bring your active autonomous agent workflows so we can pull agents off your org chart, assign single human owners, and enforce deterministic caps.',
  },
  'mission-is-the-boss-flatter-orgs': {
    title: 'Outcome-First Pod & Escalation Design',
    badgeLabel: 'Flatter Org Backtracking Review',
    description: 'Select a working session with me below. Bring one slow cross-functional project so we can replace multi-VP sign-off chains with small mission pods and 24-hour tiebreaker rules.',
  },
  'ai-brain-fry-and-the-unblinking-ear': {
    title: 'AI-Quiet Hours & Meeting Bot Policy Review',
    badgeLabel: 'Brain Fry & Discovery Risk Audit',
    description: 'Select a 30-minute session with me below. We will audit auto-joining transcription bots creating HR discovery exposure and set up protected deep-work blocks across your calendar.',
  },
  'eating-your-seed-corn-junior-rungs': {
    title: 'Junior Career Rung & Reverse-Mentoring Design',
    badgeLabel: 'Pipeline & Seed Corn Audit',
    description: 'Select a working session with me below. Bring your hiring mix and senior review bandwidth so we can launch structured Reverse-Mentoring Sprints without burning out your Staff Engineers.',
  },
  'reality-check': {
    title: 'Reviewing Your AI Reality Check Scorecard',
    badgeLabel: 'Annual AI Spend Leak',
    description: 'Select a 30-Minute Rapid Gut-Check or 1-on-1 Advisory session below. Bring your cloud invoices, token logs, or vendor contracts. We will isolate your primary engineering bottleneck and map out an immediate 30-day remediation priority.',
  },
  'vibe-coding-debt': {
    title: 'Reviewing Your Vibe Coding Debt & Architectural Liability Audit',
    badgeLabel: 'Unverified AI Code Drag',
    description: 'Select a 30-Minute Triage or Executive Advisory session below. Bring your repository commit history, pull request metrics, or test coverage logs. We will quantify your opaque code liability and establish deterministic verification boundaries.',
  },
  'technical-insolvency-date': {
    title: 'Reviewing Your Technical Insolvency Date (TID) Audit',
    badgeLabel: 'Maintenance Capacity Drag',
    description: 'Select a 30-Minute Triage or Executive Advisory session below. Bring your engineering sprint allocations and quarterly maintenance growth rates to model your exact insolvency horizon and secure board remediation budget.',
  },
  'shadow-agents': {
    title: 'Reviewing Your Shadow Agents & Autonomous Workflow Exposure',
    badgeLabel: 'Unmonitored Agent Actions',
    description: 'Select a session below to map autonomous AI workflows, unvetted MCP servers, and unsanctioned corporate API tokens across your infrastructure.',
  },
  'vibe-security-scanner': {
    title: 'Reviewing Your Application & AI Agent Security Scan',
    badgeLabel: 'Taint & RLS Clearance',
    description: 'Select a 30-Minute Triage or Technical Due Diligence session below. Bring your scan findings, Supabase migrations, or .mcp.json manifests to lock down production boundaries before enterprise buyer review.',
  },
  'supabase-rls-checker': {
    title: 'Reviewing Your Supabase Row Level Security & PostgREST Audit',
    badgeLabel: 'Database Tenant Boundary',
    description: 'Select a working session below to review your Postgres RLS policies, service_role isolation, and SOC2 data boundary controls.',
  },
  'department-ai-playbook': {
    title: 'Reviewing Your Department AI Risk & Governed SOP Playbook',
    badgeLabel: 'SOX & EU AI Act Controls',
    description: 'Select an executive working session below to review your department busywork OpEx model, human sign-off RACI thresholds, and 90-day rollout plan.',
  },
  'for-cfos': {
    title: 'CFO AI Economics & R&D Capital Audit Briefing',
    badgeLabel: 'Section 174 & Gross Margin Defense',
    description: 'Select a confidential 30-minute CFO briefing or working session below. Bring your engineering payroll data, cloud AI invoices, and capitalization schedules to protect EBITDA and defend Section 174 amortizations.',
  },
  'for-ctos': {
    title: 'CTO Engineering Economics & Architecture Governance Briefing',
    badgeLabel: 'R&D Yield & Tech Debt Defense',
    description: 'Select a 30-minute CTO briefing or technical architecture session below. Bring your sprint throughput, review queue backlog, and team allocation data to build board-ready economic metrics.',
  },
  'board-risk-scorecard': {
    title: 'Board AI Governance & Fiduciary Risk Briefing',
    badgeLabel: 'SOX 404 & Board Oversight',
    description: 'Select a confidential executive briefing below. Bring your AI governance posture, shadow delegation findings, or board disclosure slides to establish deterministic signing limits and audit-ready controls.',
  },
  'pricing-sprints': {
    title: 'Fixed-Scope Advisory Sprint Scoping & Alignment',
    badgeLabel: '14-Day & 21-Day Fixed Scope',
    description: 'Select a session below to lock in the scope, deliverables, and start date for your 14-day P&L Turnaround Sprint, 21-day AI Build Sprint, or 1-on-1 P&L Teardown.',
  },
  'ai-pricing-models': {
    title: 'AI Feature Pricing & Heavy-User Margin Review',
    badgeLabel: 'Pricing Stress-Check Follow-Up',
    description: 'Select a 60-minute teardown or advisory call below. Bring your current price sheet and your ten heaviest customer bills so we can build a clean base-plus-cap plan that protects profit.',
  },
  'pe-first-100-days-ai': {
    title: 'Private Equity First 100 Days AI Value Creation Briefing',
    badgeLabel: 'Operating Partner & Board Call',
    description: 'Select a confidential executive slot below. We will review your portfolio spend, shelfware cut list, and 100-day cash proof plan for pre-close diligence or post-close execution.',
  },
  'fractional-cpo-vs-sprint': {
    title: 'Fractional CPO vs. 14-Day Fixed Sprint Scoping',
    badgeLabel: 'Honest Fit & Scope Check',
    description: 'Select a working session below. We will look at your current roadmap drag, budget, and timeline so you know in thirty minutes whether you need a fixed sprint, an embedded leader, or nothing at all.',
  },
  'output-vs-outcome-ai-pricing': {
    title: 'Output vs. Outcome AI Pricing & Renewal Margin Review',
    badgeLabel: 'Pricing & Proof Stress-Check',
    description: 'Select a 60-minute teardown or working session below. Bring your current price sheet, your twenty largest customer accounts, and any disputed renewals so we can design a clear base-plus-outcome plan finance approves.',
  },
  'ai-red-teaming-ma-dealbreakers': {
    title: 'Confidential Pre-Close AI Stress-Test & M&A Review',
    badgeLabel: 'Pre-Close Dealbreaker Audit',
    description: 'Select a private executive briefing below. Bring your target company data-room summary, automated customer tools, and worst single-day vendor bills so we can flag legal, privacy, or pricing dealbreakers before wire day.',
  },
  'deal-desk-qbr-defense': {
    title: 'Deal Desk Margin Floor & Executive QBR Defense',
    badgeLabel: 'Discount Floor & Renewal Cash',
    description: 'Select a 15-minute or 60-minute working session below. Bring a live enterprise quote, your requested discount tiers, and your upcoming QBR deck so we can lock in usage ceilings and net margin proof finance signs off on.',
  },
  'sell-side-dd': {
    title: 'Sell-Side Technical Due Diligence Dry Run',
    badgeLabel: 'Pre-Sale Valuation Defense',
    description: 'Select a confidential working session below. Bring your current cloud bills, top customer accounts, and product roadmap so we can fix buyer red flags before opening your data room.',
  },
  'agent-buyers-pricing': {
    title: 'Software Pricing Defense Against Seat Shrinkage',
    badgeLabel: 'Platform Fee + Volume Check',
    description: 'Select a 60-minute teardown below. Bring your seat price sheet and top automated customer renewals so we can design a base-plus-volume floor before renewals reset.',
  },
  'platform-migration': {
    title: 'Zero-Freeze Platform Migration & Cutover Planning',
    badgeLabel: 'Parallel Cutover Scoping',
    description: 'Select a session below. Bring your current legacy rewrite timeline and budget so we can slice the migration into quarterly launches without halting customer releases.',
  },
  'fractional-vs-vp': {
    title: 'Executive Hiring & Fractional CPO Scope Check',
    badgeLabel: 'Year-1 Payroll & Fit Review',
    description: 'Select a 15-minute or 60-minute session below. We will compare a $350K+ VP search, a $10K/mo fractional bridge, and a $2,500 backlog reset against your actual timeline.',
  },
  'vs-simon-kucher': {
    title: '14-Day Operator Sprint vs. Enterprise Pricing Study',
    badgeLabel: 'Mid-Market Pricing Review',
    description: 'Select a session below to review your current AI feature margins and customer tiers directly with Richard Ewing in a two-week $2,500 sprint.',
  },
  'vs-crosslake': {
    title: '14-Day Fixed PE Diligence Scoping ($15,000)',
    badgeLabel: 'IC & Exclusivity Clock Check',
    description: 'Select a confidential deal-team slot below. We will scope your two-week margin, AI vendor, and product backlog readout before exclusivity expires.',
  },
  'vs-monetizely': {
    title: 'Full Product P&L & AI Cost Floor Repricing',
    badgeLabel: 'Pricing + Delivery Cost Check',
    description: 'Select a session below. Bring your current package tiers and heavy-user delivery bills so we fix both customer packaging and gross margin.',
  },
  'vs-svpg': {
    title: '14-Day Portfolio & Backlog Turnaround Scoping',
    badgeLabel: 'P&L & Backlog Surgery',
    description: 'Select a session below. Bring your active initiative list and maintenance payroll numbers so we can cut dead weight within two weeks.',
  },
  'vs-ringstone': {
    title: 'Pre-LOI PE Margin & AI Cost Audit ($15,000 Fixed)',
    badgeLabel: '14-Day Deal Room Check',
    description: 'Select a confidential slot below. Bring your target summary, top customer usage bills, and backlog questions so we lock down profit risks before exclusivity closes.',
  },
  'vs-holistic-ai': {
    title: 'Hard AI Contract, Spend Cap & Refund Guardrails',
    badgeLabel: 'Operator Fix vs. Software',
    description: 'Select a session below. Bring your live customer AI features and enterprise contract terms so we put spend ceilings and refund rules in place inside 14 to 21 days.',
  },
  'vs-product-institute': {
    title: '14-Day Backlog Surgery vs. Training Cohort Review',
    badgeLabel: 'Payroll & Roadmap Reset',
    description: 'Select a working session below. Bring your active project list and headcount split so we free trapped engineering capacity before your next board review.',
  },
  'vs-fortium': {
    title: 'PE Margin Audit vs. Interim Executive Placement',
    badgeLabel: 'First 100 Days & Cash Plan',
    description: 'Select a confidential operating partner slot below. Bring your portfolio AI bills and interim quote so we isolate profit leaks in 14 days.',
  },
  'vs-babl-ai': {
    title: 'Commercial AI Spend Caps & Refund Guardrails',
    badgeLabel: 'Profit & Action Boundaries',
    description: 'Select a session below. Bring your live customer AI workflows so we install spend ceilings and human approval walls alongside any compliance work.',
  },
  'vs-rsm': {
    title: 'Direct 14-Day P&L Sprint vs. National CPA Proposal',
    badgeLabel: 'Zero Consulting Overhead',
    description: 'Select a CFO working slot below. Bring your price sheet and active backlog so we lock down margin fixes directly in two weeks.',
  },
  'vs-chameleon': {
    title: 'Product Margin Repair Before Agency Demand Spend',
    badgeLabel: 'Unit Profit Sequence Check',
    description: 'Select a CEO session below. Bring your current price tiers and growth plan so we plug unit leaks before scaling marketing spend.',
  },
  'vs-fractional-pm': {
    title: '14-Day Backlog Cut Before Monthly PM Retainer',
    badgeLabel: 'Cut Dead Work First',
    description: 'Select a founder session below. Bring your active initiative list so we cancel unprofitable projects before paying recurring PM fees.',
  },
  'newsletters-vs-sprint': {
    title: 'Turn Pricing Benchmarks Into Your Live Order Form',
    badgeLabel: '14-Day Pricing Execution',
    description: 'Select a working session below. Bring your current pricing page and top 20 customer usage rows so we ship a profitable tier structure.',
  },
  'vs-mckinsey': {
    title: 'Direct Operator Diligence vs. Global Strategy Study',
    badgeLabel: 'Fixed 14-to-21-Day Scope',
    description: 'Select a confidential executive slot below. Bring your diligence questions or active consulting scope for direct software margin clarity.',
  },
  'vs-bain': {
    title: 'Software Unit Profit Verification Alongside Commercial DD',
    badgeLabel: 'EBITDA & Margin Proof',
    description: 'Select a deal-team slot below. Bring your target revenue and reported gross margin so we verify whether customer AI costs scale profitably.',
  },
  'vs-big4': {
    title: 'Zero-Overrun Fixed-Fee Product & Backlog Audit',
    badgeLabel: 'No Hourly Change Orders',
    description: 'Select a CFO slot below. Bring your hourly audit estimate and top risk questions so we lock in a clear 14-day fixed scope.',
  },
  'vs-gartner': {
    title: 'Pay-Per-Decision Execution vs. Annual Research Seats',
    badgeLabel: 'Your Own Numbers First',
    description: 'Select a working slot below. Bring your price sheet, roadmap, or upcoming QBR deck so we build answers inside your real spreadsheet.',
  },
  'vs-fractional-cto': {
    title: 'Capped P&L Advisory vs. Metered Hourly CTO Billing',
    badgeLabel: 'Fixed Outcome Ceiling',
    description: 'Select a CEO session below. Bring your technology spend and margin goals so we align engineering output directly with net profit.',
  },
  'ai-guardrails': {
    title: 'AI Guardrails & Runtime Execution Architecture Briefing',
    badgeLabel: 'Deterministic Runtime Boundary',
    description: 'Select a technical briefing slot below to evaluate deterministic runtime execution controls against probabilistic prompt wrappers, and eliminate context rot, retry inflation, and file mutation risks.',
  },
  'ai-guardrails-platforms': {
    title: 'AI Guardrails & Runtime Execution Architecture Briefing',
    badgeLabel: 'Deterministic Runtime Boundary',
    description: 'Select a technical briefing slot below to evaluate deterministic runtime execution controls against probabilistic prompt wrappers, and eliminate context rot, retry inflation, and file mutation risks.',
  },
  'advisory': {
    title: 'Executive Advisory & AI Economics Working Session',
    badgeLabel: 'Strategic Leadership Retainer',
    description: 'Select an advisory session below. Bring your current AI initiatives, cloud token costs, or engineering roadmaps to evaluate margin targets, eliminate phantom costs, and align board expectations.',
  },
  'pdi': {
    title: 'Reviewing Your Product Debt Index (PDI) Audit',
    badgeLabel: 'Annual Maintenance Waste',
    description: 'Select a 30-Minute Triage or Executive Advisory session below. Bring your sprint allocations, backlog estimates, or headcount data. We will isolate your technical debt drag and establish a structural neutralization plan.',
  },
  'aueb': {
    title: 'Reviewing Your AI Unit Economics Audit',
    badgeLabel: 'Annual Carrying Cost Drag',
    description: 'Select a 30-Minute Triage session below. Bring your inference logs, token bills, or GPU hosting estimates to map out unit margin protection.',
  },
  'ev-se': {
    title: 'Reviewing Your Enterprise Valuation & Software Economics Audit',
    badgeLabel: 'EBITDA Margin Leak',
    description: 'Select an Executive Advisory session below. Bring your capitalization schedules or balance sheet data to review your software asset valuation.',
  },
  'exogram': {
    title: 'Exogram Architectural Boundary & Memory Layer Scoping',
    badgeLabel: 'Free 30-Min Open Call',
    description: 'The Free 30-Min Open Call tab is pre-selected below. Pick a time to review persistent AI memory, deterministic approval gates, or enterprise MCP integration for your team.',
  },
  'exogram-demo': {
    title: 'Exogram Team Architecture & MCP Demo Call',
    badgeLabel: 'Free 30-Min Open Call',
    description: 'The Free 30-Min Open Call tab is pre-selected below. Pick a slot to walk through Exogram MCP deployment, encrypted memory graphs, and governed agent execution.',
  },
  'exogram-docs': {
    title: 'Exogram SDK & Runtime Integration Architecture Review',
    badgeLabel: 'EAAP v1.0 Integration',
    description: 'Select a technical session below to walk through Exogram SDK integration, schema admissibility contracts, and sub-5ms proxy routing alongside your existing LLM pipelines.',
  },
  'runtime-architecture': {
    title: '4-Layer Agent Runtime Architecture & Governance Audit',
    badgeLabel: 'Bounded Cognition Gate',
    description: 'Select a session below to audit your Identity, Skill, Tool, and Environment boundaries and eliminate unmonitored retry loops or excessive agent permissions.',
  },
  'security': {
    title: 'Enterprise Security, VPC Isolation & Bilateral NDA Briefing',
    badgeLabel: 'Zero Data Retention',
    description: 'Select a confidential briefing slot below to review private VPC deployment topologies, policy-as-code verification, and bilateral NDA execution for R&D capital audits.',
  },
  'careerwin': {
    title: 'Executive Career Architecture & Leveling Strategy Session',
    badgeLabel: 'Compensation & Scope Audit',
    description: 'Select a 1-on-1 working session below to review your Staff/Principal/VP leveling evidence, equity valuation, and compensation negotiation strategy.',
  },
  'speaking': {
    title: 'Keynote, Board Briefing & Executive Workshop Alignment',
    badgeLabel: 'Event & Board Briefing',
    description: 'Select a 15-minute alignment call below to lock in event dates, customize boardroom briefing topics, and review audience requirements.',
  },
  'ai-product-builder': {
    title: 'AI Product Builder Pilot Cohort Admissions Screening',
    badgeLabel: 'Pilot Seat Screening',
    description: 'Select a 15-minute diagnostic screening call below to review your 4-week product build scope, technical stack, and commercial milestones.',
  },
  'advisory-cta': {
    title: 'Product & AI Economist 1-on-1 P&L & Architecture Tear-Down',
    badgeLabel: 'P&L & Margin Turnaround',
    description: 'Select your session below to audit feature profitability, eliminate Zombie Feature carry costs, or scope a 14-day/21-day build and turnaround sprint.',
  },
  'mcp-security-auditor': {
    title: 'Reviewing Your MCP Security & Tool Permission Audit',
    badgeLabel: 'Tool Boundary Exposure',
    description: 'Select a session below to lock down exposed Model Context Protocol (MCP) servers, restrict file-system and database mutations, and enforce least-privilege sandboxes.',
  },
  'shadow-ai': {
    title: 'Reviewing Your Enterprise Shadow AI & Data Exposure Audit',
    badgeLabel: 'Unapproved AI Risk',
    description: 'Select a session below to remediate unapproved employee AI tool usage, prevent proprietary code or PII leakage, and deploy governed enterprise alternatives.',
  },
  'cfo-capitalization-audit': {
    title: 'Reviewing Your CFO Section 174 & AI Software Capitalization Audit',
    badgeLabel: 'Section 174 Tax & OpEx Exposure',
    description: 'Select an Executive Advisory session below. Bring your R&D sprint allocations and engineering payroll ledger to separate capitalizable innovation from maintenance waste.',
  },
  'aper': {
    title: 'Reviewing Your AI Product Engineering Readiness (APER) Audit',
    badgeLabel: 'Engineering Velocity & Margin Drag',
    description: 'Select a 30-Minute Triage or Executive Advisory session below. Bring your sprint throughput, CI/CD failure rates, and AI coding assistant cost logs to remediate execution bottlenecks.',
  },
  'services': {
    title: 'Executive Advisory, Build Sprints & Turnaround Scoping',
    badgeLabel: 'Fixed-Scope Engagement',
    description: 'Select a 30-Minute Diagnostic or 60-Minute Working Session below to scope your 14-day automation turnaround, 21-day production AI build sprint, or board-level P&L audit.',
  },
  'services-fractional-cpo': {
    title: 'Fractional CPO & Executive AI Operating Model Alignment',
    badgeLabel: 'Executive Retainer Scoping',
    description: 'Select a session below to discuss Fractional CPO advisory, engineering org restructuring, R&D capital allocation, and boardroom governance.',
  },
  'services-pe-diligence': {
    title: 'Private Equity & Venture Technical Due Diligence Briefing',
    badgeLabel: 'M&A & Portfolio Diligence',
    description: 'Select a confidential briefing slot below to scope pre-acquisition software architecture audits, AI unit economics stress-testing, and Zombie Feature write-down exposure.',
  },
  'diagnostic-cta': {
    title: 'Reviewing Your Diagnostic Scorecard & Margin Remediation Plan',
    badgeLabel: 'Identified Capital Leak',
    description: 'Select a 30-Minute Rapid Gut-Check or 1-on-1 Working Session below. Bring your diagnostic readout to lock in a concrete 30-day margin recovery roadmap.',
  },
  'ai-economist': {
    title: 'AI Economist & Enterprise R&D Capital Audit',
    badgeLabel: 'Gross Margin & OpEx Protection',
    description: 'Select an Executive Advisory session below. Bring your inference cost logs, SaaS contracts, and engineering headcount allocations to eliminate negative-carry AI spend.',
  },
  'AI Economist & Enterprise R&D Auditor': {
    title: 'AI Economist & Enterprise R&D Capital Audit',
    badgeLabel: 'Gross Margin & OpEx Protection',
    description: 'Select an Executive Advisory session below. Bring your inference cost logs, SaaS contracts, and engineering headcount allocations to eliminate negative-carry AI spend.',
  },
  'copilot-roi': {
    title: 'Reviewing Your AI Coding Assistant & Copilot ROI Audit',
    badgeLabel: 'PR Review & Bug-Fix Tax',
    description: 'Select a session below to audit your seat utilization, PR review bottlenecks, and senior engineer rework costs from unverified AI-generated code.',
  },
  'cloud-repatriation': {
    title: 'Reviewing Your Cloud & GPU Repatriation Economics Audit',
    badgeLabel: 'Hyperscaler Egress & GPU Markup',
    description: 'Select a session below to evaluate reserved capacity, bare-metal GPU economics, and cloud egress savings.',
  },
  'fte-displacement': {
    title: 'Reviewing Your Department AI Automation & FTE Capacity Model',
    badgeLabel: 'Department Workflow Recovery',
    description: 'Select a session below to map governed MCP and n8n automation workflows against manual department busywork.',
  },
  'slm-vs-api': {
    title: 'Reviewing Your Small Language Model (SLM) vs. Frontier API Audit',
    badgeLabel: 'Inference Routing Arbitrage',
    description: 'Select a session below to design hybrid model routing that shifts high-volume deterministic tasks off expensive frontier APIs.',
  },
  'slm-break-even': {
    title: 'Reviewing Your Fine-Tuning & Self-Hosted SLM Break-Even Model',
    badgeLabel: 'Token Volume Break-Even',
    description: 'Select a session below to compare GPU cluster hosting costs against commercial API token billing at your current request volume.',
  },
  'ai-feature-margin': {
    title: 'Reviewing Your AI Feature Gross Margin & Pricing Stress-Test',
    badgeLabel: 'COGS & Seat Margin Erosion',
    description: 'Select a session below to restructure flat-rate seat pricing into usage-bounded tiers that protect gross margin against power-user token spikes.',
  },
  'negative-carry-code-auditor': {
    title: 'Reviewing Your Negative-Carry Code & Zombie Feature Audit',
    badgeLabel: 'Annual Code Maintenance Drag',
    description: 'Select a session below to isolate low-adoption features consuming disproportionate engineering maintenance and cloud infrastructure.',
  },
  'aari': {
    title: 'Reviewing Your Agentic AI Risk Index (AARI) Scorecard',
    badgeLabel: 'Autonomous Execution Exposure',
    description: 'Select a session below to implement deterministic runtime boundaries, schema gates, and circuit breakers before production agent deployment.',
  },
  'ai-advisor': {
    title: 'Reviewing Your AI Integration Advisor Consultation & Unit Economics',
    badgeLabel: '90-Day AI Rollout Plan',
    description: 'Select a 30-Minute Triage or 60-Minute Working Session below. Bring your AI Integration Advisor roadmap and current software stack to validate vendor contracts, data boundaries, and 90-day ROI milestones.',
  },
  'advisor-roadmap': {
    title: 'Reviewing Your AI Integration Roadmap & Implementation Scope',
    badgeLabel: 'Boardroom Rollout Audit',
    description: 'Select a working session below to stress-test your generated AI Integration Roadmap, sequence Phase 1 quick wins, or scope a fixed-price 21-day build sprint.',
  },
  'sponsorship': {
    title: 'Direct Editorial Sponsorship & Media Kit Onboarding',
    badgeLabel: '624 Pages Across 8 Sections',
    description: 'The Free 15-Min Quick Call tab is pre-selected below. Pick any open time slot to review traffic quality, card copy, and launch dates across our 8 research sections.',
  },
  'open-call': {
    title: '30-Minute Open Consulting & Scoping Call',
    badgeLabel: 'Complimentary 30-Min Slot',
    description: 'The Free 30-Min Open Call tab is pre-selected below. Pick a time to discuss sprint fit, advisory scope, or enterprise requirements.',
  },
  'chatgpt-business': {
    title: 'Direct Executive Session from ChatGPT Business Profile',
    badgeLabel: '60-Min Working Session',
    description: 'Bring your live OpenAI or Anthropic bills, AI feature unit economics, or board deck numbers for a 60-minute screen-share teardown.',
  },
  'pricing-sprints-450': {
    title: '60-Minute AI P&L & Roadmap Teardown ($450)',
    badgeLabel: '48-Hour Margin Recovery',
    description: 'Select your 60-minute working session slot below. Bring your AI API invoices, feature pricing sheet, or engineering backlog so we can isolate margin leaks and build a 30-day cut list live.',
  },
  'pricing-sprints-2500': {
    title: '2-Week Product P&L Turnaround Sprint ($2,500)',
    badgeLabel: '14-Day Fixed Scope',
    description: 'Select an intake slot below to lock your 14-day sprint start date. We will align on cloud billing access, feature ROI audit targets, and CFO board deck deliverables.',
  },
  'pricing-sprints-7500': {
    title: '21-Day AI Build & Launch Sprint ($7,500)',
    badgeLabel: '21-Day 0-to-1 Production',
    description: 'Select a kickoff slot below to confirm your technical architecture, model routing design, runtime guardrails, and edge deployment schedule.',
  },
  'pricing-sprints-retainer': {
    title: 'Embedded Fractional CPO Retainer Briefing ($10,000/mo)',
    badgeLabel: 'Quarterly Executive Retainer',
    description: 'Select a confidential executive briefing slot below to align on product P&L governance, engineering org cadence, AI vendor negotiations, and quarterly board reporting.',
  },
  'glossary-pillar': {
    title: 'Executive Economics & Governance Implementation Briefing',
    badgeLabel: 'Glossary Pillar Execution',
    description: 'Select a 30-minute triage or 60-minute working session below. Bring your P&L statements, LLM token bills, or R&D sprint allocations to turn these definitions into concrete margin recovery.',
  },
  'glossary': {
    title: 'Executive Economics & Governance Implementation Briefing',
    badgeLabel: 'Glossary Framework Execution',
    description: 'Select a working session below. Bring your engineering payroll, LLM token invoices, or pricing sheet to turn these economics benchmarks into an actionable margin recovery plan.',
  },
  'paid_sprint': {
    title: 'Payment Confirmed: Lock In Your Kickoff or Teardown Slot',
    badgeLabel: 'Priority Client Onboarding',
    description: 'Thank you for completing payment. Select your 60-minute teardown or 48-hour sprint kickoff window below. Mutual NDA and intake checklist are ready immediately upon booking.',
  },
  'partnerships': {
    title: 'Advisory, Licensing & Platform Partnership Introduction',
    badgeLabel: 'Free 15-Min Partner Call',
    description: 'The Free 15-Min Intro & Partner Call tab is pre-selected below. Pick any open time slot to discuss platform integrations, consulting licenses, or PE/VC portfolio audits.',
  },
  'system': {
    title: 'Product & AI Economics Operating System Briefing',
    badgeLabel: 'Diagnostic-to-Execution Scope',
    description: 'Select a working session below to translate your diagnostic calculator scores into a concrete 30-day R&D capital and AI margin turnaround plan.',
  },
  'answer-spoke': {
    title: 'Executive Question & Architecture Working Session',
    badgeLabel: 'Answer Matrix Escalation',
    description: 'Select a 30-minute working session below. Bring the operational bottleneck, pricing sheet, or governance question you were researching so we can map a direct fix.',
  },
  'compare-tool': {
    title: 'Platform Comparison & Diagnostic Implementation Review',
    badgeLabel: 'Tool vs. Platform Scope',
    description: 'Select a working session below. We will compare your current telemetry stack against financial unit-economics controls and scope a fast implementation.',
  },
  'industry-audit': {
    title: 'Vertical AI Economics & Infrastructure Debt Review',
    badgeLabel: 'Industry Capital Audit',
    description: 'Select a working session below. Bring your cloud telemetry bills, compliance overhead, and maintenance ratio to benchmark vertical-specific capital leaks.',
  },
  'recap-audit': {
    title: 'Published Framework & Architecture Working Session',
    badgeLabel: 'Editorial Publication Follow-Up',
    description: 'Select a 30-minute working session below to apply the published AI economics and runtime governance frameworks directly to your engineering roadmap and P&L.',
  },
  'code-review-bottleneck-calc': {
    title: 'Reviewing Your AI Code Review Bottleneck & PR Drag Audit',
    badgeLabel: 'Supervisory Queue & Merge Drag',
    description: 'Select a working session below. Bring your PR throughput, senior review hours, and defect reopen rates to cut supervisory queue bottlenecks without lowering code quality.',
  },
  'cpo-product-portfolio-matrix': {
    title: 'CPO Product Portfolio & Zombie Feature Kill-List Review',
    badgeLabel: 'Portfolio Margin & Feature Carry',
    description: 'Select a working session below. Bring your feature ARR attribution and maintenance load split so we can isolate negative-carry modules and reclaim roadmap capacity.',
  },
  'executive-ai-operating-model': {
    title: 'Executive AI Operating Model & R&D Governance Review',
    badgeLabel: 'C-Suite AI Operating Cadence',
    description: 'Select a working session below to align CEO, CFO, CTO, and CPO governance gates, spend caps, and quarterly operating reviews around measurable unit economics.',
  },
  'spec-quality-scorecard': {
    title: 'Reviewing Your SPEC.md & AGENTS.md Governance Scorecard',
    badgeLabel: 'Spec-Driven Engineering Audit',
    description: 'Select a working session below. Bring your current repo specs and coding-agent guidelines so we can install deterministic verification gates and stop agent drift.',
  },
  'pe-diligence-alternatives': {
    title: 'PE & M&A Technical Diligence Fit & Pre-LOI Triage',
    badgeLabel: 'PE Diligence Alternatives Hub',
    description: 'Pick a working session below. Bring your target deal clock, outside diligence quotes, and top margin questions so we can verify whether a 14-day $15,000 operator audit fits before bid lock.',
  },
  'ai-pricing-alternatives': {
    title: 'AI Pricing & Packaging Consulting Fit Review',
    badgeLabel: 'AI Pricing Alternatives Hub',
    description: 'Pick a working session below. Bring your current price sheet, monthly revenue, and any outside consulting proposal so we can scope a 14-day ($2,500) or 21-day ($7,500) pricing turnaround.',
  },
  'fractional-cpo-alternatives': {
    title: 'Fractional Leadership, Training & AI Audit Fit Review',
    badgeLabel: 'Leadership & Governance Hub',
    description: 'Pick a working session below. Bring the executive retainer, coaching proposal, or compliance software quote on your desk so we can separate seat coverage from fixed-cap product margin fixes.',
  },
  'curriculum-preview': {
    title: 'Executive Curriculum Track & Team Fit Call',
    badgeLabel: 'Free 15-Min Curriculum Preview',
    description: 'The Free 15-Min Intro & Partner Call tab is pre-selected below. Pick a slot after reviewing Open Module 1.1 to match the right curriculum track, full catalog pass, or team license to your leadership goals.',
  },
  'newsletter-confirm': {
    title: 'Executive Briefing Subscriber Working Session',
    badgeLabel: 'Newsletter Reader Priority',
    description: 'Thanks for subscribing to executive briefings. While your inbox confirmation arrives, pick any open slot below if you want to walk through an urgent AI cost, pricing, or R&D capital decision live.',
  },
  'curriculum-team': {
    title: 'Corporate 10-Seat Academy License & Team Onboarding Call',
    badgeLabel: 'Free 15-Min Team Call',
    description: 'The Free 15-Min Intro & Partner Call tab is pre-selected below. Pick a slot to review 10-seat team provisioning, corporate PO invoicing, and kickoff scheduling across all 25 tracks.',
  },
  'curriculum-tracks': {
    title: 'Corporate 10-Seat Academy License & Team Onboarding Call',
    badgeLabel: 'Free 15-Min Team Call',
    description: 'The Free 15-Min Intro & Partner Call tab is pre-selected below. Pick a slot to review 10-seat team provisioning, corporate PO invoicing, and kickoff scheduling across all 25 tracks.',
  },
  'blog': {
    title: 'Executive Economics & Engineering Architecture Follow-Up',
    badgeLabel: 'Research Briefing Follow-Up',
    description: 'Select a working session or complimentary scope check below. Bring your current engineering roadmap, AI inference bills, or pricing model so we can turn this analysis into immediate margin gains.',
  },
  'article-upsell': {
    title: 'Sprint Scope Check & P&L Turnaround Alignment',
    badgeLabel: 'Free 15-Min Scope Check',
    description: 'Pick a complimentary 15-minute scope slot below. Bring the architecture, pricing sheet, or engineering backlog bottleneck you were reviewing so we can confirm scope, timeline, and deliverables.',
  },
  'pe-carve-out-tsa': {
    title: 'PE Carve-Out & IT TSA Exit Clock Review',
    badgeLabel: 'Carve-Out Separation Scope',
    description: 'Pick a working session below. Bring your draft seller TSA monthly fee, exit deadline, and shared parent software list so we can eliminate extension penalty markups before closing.',
  },
  'fractional-vs-interim-cpo': {
    title: 'Fractional CPO vs. Interim CPO & 14-Day Reset Fit',
    badgeLabel: 'Executive Leadership Fit',
    description: 'Pick a working session below. Bring your weekly leadership hours needed and any outside retainer quotes so we can separate true empty-seat coverage from a fixed $2,500 margin reset.',
  },
  'freemium-vs-trial-ai': {
    title: 'Free-Trial AI Cost Bleed & Sales Discount Guardrail Review',
    badgeLabel: 'Funnel Margin Defense',
    description: 'Pick a working session below. Bring your monthly free signup volume, conversion rate, and sales rep discount averages so we can tighten trial ceilings and volume tiers in 14 days.',
  },
  'tech-dd-checklist': {
    title: 'Pre-LOI Technical Due Diligence Red-Flag Triage',
    badgeLabel: 'PE Pre-LOI Triage',
    description: 'Pick a working session below. Bring your target enterprise value, top customer AI contracts, and open data room items so we can score buyout red flags in 14 days before exclusivity locks.',
  },
  'product-model-diagnostic': {
    title: 'Product Operating Model & Trapped Payroll Reset',
    badgeLabel: 'Operating Model Reset',
    description: 'Pick a working session below. Bring your engineering headcount, bug backlog share, and unpriced AI demo list so we can install commercial release gates in 14 days.',
  },
  'ai-hiring-eu-act': {
    title: 'Operational AI Human-Gate Cleanup Before External Audits',
    badgeLabel: 'Pre-Audit Gate Cleanup',
    description: 'Pick a working session below. Bring your active hiring, EU, or customer-facing automated workflows so we can cut shadow tools and install human stop-buttons before paying external certifiers.',
  },
  'seat-vs-usage-expansion': {
    title: 'Hybrid Platform & Usage-Tier Renewal Pricing Redesign',
    badgeLabel: 'Renewal Expansion Defense',
    description: 'Pick a working session below. Bring your seat renewal book, automated workload growth, and monthly AI delivery cost share so we can ship hybrid usage tiers before next quarter.',
  },
  'ai-pricing-teardowns': {
    title: 'Heavy-User AI Price Card Stress Test & Packaging Sprint',
    badgeLabel: 'Price Card Stress Test',
    description: 'Pick a working session below. Bring the public AI pricing model you are considering plus your median and top-10% customer usage bills so we can lock in profitable ceilings in 14 days.',
  },
  'toolkit_success_upsell': {
    title: 'Post-Toolkit Executive Working Session ($450)',
    badgeLabel: 'Toolkit Owner Fast-Track',
    description: 'You already have the playbooks. Pick a working session below and bring your top margin leak or pricing bottleneck so we can apply the operating math directly to your P&L in 60 minutes.',
  },
};

function formatLeakDisplay(rawLeak: string | null): string | null {
  if (!rawLeak) return null;
  const trimmed = rawLeak.trim();
  if (!trimmed) return null;

  // Pure numeric value (e.g., "120000" -> "$120,000")
  if (!isNaN(Number(trimmed))) {
    return `$${Number(trimmed).toLocaleString()}`;
  }

  // Numeric string with commas and optional leading $ (e.g., "$120,000" or "120,000")
  const cleanedNumeric = trimmed.replace(/^\$/, '').replace(/,/g, '');
  if (cleanedNumeric && !isNaN(Number(cleanedNumeric))) {
    return `$${Number(cleanedNumeric).toLocaleString()}`;
  }

  // Descriptive metric string (e.g., "0.07ms Policy Gate", "24% Margin Leak")
  return trimmed;
}

export function ScheduleDiagnosticBanner() {
  const searchParams = useSearchParams();
  const source = searchParams.get('source');
  const leak = searchParams.get('leak');

  if (!source) {
    return null;
  }

  const config =
    SOURCE_CONFIGS[source] ||
    (source.startsWith('blog-') ? SOURCE_CONFIGS[source.slice(5)] : undefined) ||
    (source.startsWith('article-') ? SOURCE_CONFIGS[source.slice(8)] : undefined) ||
    (source.startsWith('glossary-pillar-')
      ? SOURCE_CONFIGS['glossary-pillar']
      : source.startsWith('glossary-')
        ? SOURCE_CONFIGS['glossary']
        : source.startsWith('answer-') || source.startsWith('Answer Spoke')
          ? SOURCE_CONFIGS['answer-spoke']
          : source.startsWith('compare-')
            ? SOURCE_CONFIGS['compare-tool']
            : source.startsWith('industry-')
              ? SOURCE_CONFIGS['industry-audit']
              : source.startsWith('recap-')
                ? SOURCE_CONFIGS['recap-audit']
                : source.startsWith('article-')
                  ? SOURCE_CONFIGS['blog']
                  : source.startsWith('blog-')
                    ? SOURCE_CONFIGS['blog']
                    : undefined) || {
      title: 'Reviewing Your Diagnostic Scorecard',
      badgeLabel: 'Annual Operational Drag',
      description: 'Select a 30-Minute Triage or Executive Advisory session below. Bring your data and estimates to isolate your primary capital leak.',
    };

  const formattedLeak = formatLeakDisplay(leak);

  return (
    <div className="mb-8 p-5 bg-[var(--forest2)] text-white border border-[var(--gold)]/30 rounded-2xl shadow-md">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-[var(--gold)]/20 border border-[var(--gold)] flex items-center justify-center shrink-0 mt-0.5">
          <ShieldAlert className="w-5 h-5 text-[var(--gold)]" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#d8c7a8]">
              Diagnostic Review Protocol
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-300 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
              <TrendingDown className="w-3 h-3" />
              {formattedLeak ? `${formattedLeak} · ${config.badgeLabel}` : config.badgeLabel}
            </span>
          </div>
          <h2 className="font-serif text-lg font-medium text-white">
            {config.title}
          </h2>
          <p className="text-xs text-zinc-300 leading-relaxed max-w-3xl">
            {config.description}
          </p>
        </div>
      </div>
    </div>
  );
}
