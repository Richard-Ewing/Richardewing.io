import type { Metadata } from 'next';
import Link from 'next/link';
import compareCategorized from '../lib/compare-categorized.json';
import pseoMatrix from '../lib/pseo-matrix.json';

export const metadata: Metadata = {
    title: 'Engineering Tool & Metric Comparisons',
    description: 'Head-to-head architectural comparisons of AI tools, engineering metrics, and governance platforms. Objective cost, risk, and ROI evaluations.',
    alternates: { canonical: 'https://www.richardewing.io/compare' },
    openGraph: {
        title: 'Architectural & Platform Comparisons | Richard Ewing',
        description: 'Compare AI coding platforms, runtime governance architectures, and engineering metrics.',
        url: 'https://www.richardewing.io/compare',
        type: 'website',
    },
};

const curattedComparisons = [
    {
        title: 'AI Due Diligence Alternatives Hub (Updated Nov 2026)',
        subtitle: 'McKinsey, Bain, Big-4, Crosslake, RingStone & RSM vs. 14-Day Audit',
        description: 'Compare six private equity diligence paths against your exclusivity clock and fixed $15,000 operator AI margin audits.',
        href: '/compare/ai-due-diligence-alternatives',
        color: 'cyan'
    },
    {
        title: 'AI Pricing Consulting Alternatives Hub (Updated Nov 2026)',
        subtitle: 'Simon-Kucher, Monetizely, Pricing I/O, Gartner & Newsletters',
        description: 'Add direct consulting quotes to waiting-week margin leaks to see when a fixed $2,500 or $7,500 sprint saves cash.',
        href: '/compare/ai-pricing-consulting-alternatives',
        color: 'emerald'
    },
    {
        title: 'Fractional CPO & AI Audit Options Hub (Updated Nov 2026)',
        subtitle: 'SVPG, Product Institute, Chameleon, Fortium, Holistic AI & BABL AI',
        description: 'Filter eight leadership, upskilling, and AI compliance options by bottleneck and plot cumulative retainer burn vs. fixed caps.',
        href: '/compare/fractional-cpo-ai-governance-alternatives',
        color: 'amber'
    },
    {
        title: 'Fractional CPO vs. Interim CPO (Live 3-Lane Cash Check)',
        subtitle: 'Part-Time Retainer vs. Full-Time Chair vs. 14-Day Sprint',
        description: 'Compare weekly executive hours needed and multi-month retainer quotes against a fixed $2,500 14-day backlog and pricing reset.',
        href: '/compare/fractional-cpo-vs-interim-cpo',
        color: 'amber'
    },
    {
        title: 'Freemium vs. Free Trial AI Pricing (Funnel Bleed Check)',
        subtitle: 'Unpaid AI Delivery Bills & Discretionary Sales Discounts',
        description: 'Plug in monthly free signups, conversion rate, per-user AI bills, and rep discounts to see your true net monthly profit.',
        href: '/compare/freemium-vs-free-trial-ai-pricing',
        color: 'emerald'
    },
    {
        title: 'Seat vs. Usage Tier Expansion (Year-2 Renewal Check)',
        subtitle: 'Per-Seat Contraction vs. Hybrid Platform & Volume Bands',
        description: 'Model how AI-driven customer seat reductions shrink pure seat renewals while hybrid usage tiers protect annual gross profit.',
        href: '/compare/seat-expansion-vs-usage-tier-expansion',
        color: 'emerald'
    },
    {
        title: 'AI Company Pricing Teardowns (4-Archetype Stress Test)',
        subtitle: 'Typical Accounts vs. Top-10% Heavy-User Profit Split',
        description: 'Stress-test flat add-ons, hybrid bands, credit pools, and pay-per-job pricing using your own median and heavy-user AI bills.',
        href: '/compare/ai-company-pricing-teardowns',
        color: 'emerald'
    },
    {
        title: 'Pass-Through vs. Credit AI Pricing (Interactive Profit Check)',
        subtitle: 'AI Monetization & Heavy-User Margin Defense',
        description: 'Plain-English CFO advice comparing flat seats, prepaid credits, and pass-through billing with a live 60-second margin check.',
        href: '/compare/pass-through-vs-credit-ai-pricing',
        color: 'emerald'
    },
    {
        title: 'Fractional CPO vs. 14-Day Fixed Advisory Sprint',
        subtitle: '12-Week Cost vs. Decisions Shipped',
        description: 'Honest side-by-side comparison of full-time VP searches, $10K+/mo fractional retainers, and $2,500 fixed sprints.',
        href: '/compare/fractional-cpo-vs-advisory-sprint',
        color: 'amber'
    },
    {
        title: 'Output vs. Outcome AI Pricing (60-Sec Viability Scorer)',
        subtitle: 'AI Monetization & Renewal Proof',
        description: 'Plain-English guide comparing billing per raw AI draft against billing for verified finished work, with an interactive viability check.',
        href: '/compare/output-vs-outcome-ai-pricing',
        color: 'emerald'
    },
    {
        title: 'Pricing When AI Agents Buy Software (Seat Shrinkage Check)',
        subtitle: 'Protecting Revenue as Human Logins Consolidate',
        description: 'Plain-English pricing rules and live shrinkage calculator for software vendors watching seat counts drop while automated usage grows.',
        href: '/compare/pricing-when-ai-agents-buy',
        color: 'emerald'
    },
    {
        title: 'Fractional CPO vs. Full-Time VP of Product',
        subtitle: 'True Year-1 Cash & Recruiting Delay Math',
        description: 'Compare a $350K+ full-time VP search against a $10K/mo fractional bridge and a $2,500 backlog reset.',
        href: '/compare/fractional-cpo-vs-vp-product',
        color: 'amber'
    },
    {
        title: 'Richard Ewing vs. Simon-Kucher (Enterprise Pricing)',
        subtitle: '$2,500 14-Day Sprint vs. Six-Figure Global Studies',
        description: 'Honest guide showing when to hire a global Fortune 500 consultancy and when a 2-week operator sprint wins.',
        href: '/compare/advisory-vs-simon-kucher',
        color: 'cyan'
    },
    {
        title: 'Richard Ewing vs. Crosslake (PE Tech Diligence)',
        subtitle: '$15,000 Fixed 14-Day Audit vs. Multi-Squad Diligence',
        description: 'Match diligence scope to deal size across $5M-$100M buyouts and large multi-country carve-outs.',
        href: '/compare/advisory-vs-crosslake',
        color: 'cyan'
    },
    {
        title: 'Richard Ewing vs. Monetizely & Pricing I/O',
        subtitle: 'Packaging Surveys vs. Full P&L & AI Cost Defense',
        description: 'Compare willingness-to-pay survey boutiques against fixed sprints that inspect delivery bills and dead backlog.',
        href: '/compare/advisory-vs-monetizely-pricingio',
        color: 'emerald'
    },
    {
        title: 'Richard Ewing vs. SVPG (Product Coaching)',
        subtitle: '14-Day P&L Turnaround vs. Multi-Quarter Culture Coaching',
        description: 'When to bring in long-term product craft coaches and when to cut dead projects and fix margins first.',
        href: '/compare/advisory-vs-svpg',
        color: 'amber'
    },
    {
        title: 'Richard Ewing vs. RingStone (PE Technical Diligence)',
        subtitle: '14-Day $15K Margin Audit vs. 85-Area Multi-Person Sweep',
        description: 'Compare pre-LOI operator AI margin and dead-payroll checks against comprehensive 85-area PE IT diligence teams.',
        href: '/compare/advisory-vs-ringstone',
        color: 'cyan'
    },
    {
        title: 'Richard Ewing vs. Holistic AI (Governance Software)',
        subtitle: '14-to-21-Day Contract Guardrails vs. Annual Compliance Platform',
        description: 'Compare ongoing EU AI Act and ISO registry software against fixed-fee contract spend caps and refund shields.',
        href: '/compare/advisory-vs-holistic-ai',
        color: 'emerald'
    },
    {
        title: 'Richard Ewing vs. Product Institute (PM Training)',
        subtitle: 'Day-14 Backlog Surgery vs. Multi-Quarter Training Cohorts',
        description: 'See when structured PM training courses fit and when urgent payroll burn requires cutting dead projects first.',
        href: '/compare/advisory-vs-product-institute',
        color: 'amber'
    },
    {
        title: 'Richard Ewing vs. Fortium Partners (PE Interim CIO/CTO)',
        subtitle: '14-Day Margin Audit vs. Multi-Quarter Interim Chair',
        description: 'Compare placing an interim IT leader against a fixed $15,000 First 100 Days AI margin and repricing plan.',
        href: '/compare/advisory-vs-fortium-partners',
        color: 'cyan'
    },
    {
        title: 'Richard Ewing vs. BABL AI (Bias & Compliance Audits)',
        subtitle: 'Commercial Spend Caps vs. Regulatory Fairness Sign-Off',
        description: 'Compare NYC Local Law 144 bias certifications against hard customer spend ceilings and refund shields.',
        href: '/compare/advisory-vs-babl-ai',
        color: 'emerald'
    },
    {
        title: 'Richard Ewing vs. RSM US (Middle-Market Consulting)',
        subtitle: 'Direct 14-Day Operator Sprint vs. National CPA Hierarchy',
        description: 'Add your proposal fee plus internal executive meeting hours to compare loaded consulting costs.',
        href: '/compare/advisory-vs-rsm',
        color: 'cyan'
    },
    {
        title: 'Richard Ewing vs. Chameleon Collective (Agency Squads)',
        subtitle: 'Fix Product Margins First vs. Monthly Growth Retainers',
        description: 'Model net cash payback when plugging leaking AI tiers before scaling agency marketing spend.',
        href: '/compare/advisory-vs-chameleon-collective',
        color: 'amber'
    },
    {
        title: 'Richard Ewing vs. Fractional Product Manager',
        subtitle: 'Cut Dead Projects First vs. Monthly Ritual Management',
        description: 'Calculate how much of a fractional PM retainer would go toward managing projects you should cancel.',
        href: '/compare/advisory-vs-fractional-product-manager',
        color: 'amber'
    },
    {
        title: 'AI Pricing Newsletters vs. 14-Day Pricing Fix',
        subtitle: 'Credit to Growth Unhinged · Reading vs. Shipping',
        description: 'Calculate weekly unrecovered AI margin bleed while debating benchmarks instead of updating your order form.',
        href: '/compare/ai-pricing-newsletters-vs-sprint',
        color: 'emerald'
    },
    {
        title: 'Richard Ewing vs. McKinsey Tech Diligence (Updated Nov 2026)',
        subtitle: 'Direct Operator Audits vs. Global Consulting Studies',
        description: 'Compare your strategy firm proposal budget and timeline directly against fixed 14-to-21-day scopes.',
        href: '/compare/advisory-vs-mckinsey',
        color: 'cyan'
    },
    {
        title: 'Richard Ewing vs. Bain Commercial Diligence (Updated Nov 2026)',
        subtitle: 'Real Gross Profit Waterfall vs. Market Demand Slides',
        description: 'Stress-test slide-deck EBITDA for unpriced AI usage and custom engineering drag before wire day.',
        href: '/compare/advisory-vs-bain',
        color: 'cyan'
    },
    {
        title: 'Richard Ewing vs. Big-4 Tech Audits (Updated Nov 2026)',
        subtitle: 'Zero-Overrun Fixed Ceiling vs. Time & Materials Meters',
        description: 'Model hourly consulting rates and scope-creep overrun cones against fixed-fee diligence ceilings.',
        href: '/compare/advisory-vs-big4',
        color: 'cyan'
    },
    {
        title: 'Richard Ewing vs. Gartner Advisory (Updated Nov 2026)',
        subtitle: 'Pay-Per-Decision Execution vs. Annual Analyst Seats',
        description: 'Divide annual research seat renewals by concrete P&L decisions shipped versus direct working sprints.',
        href: '/compare/advisory-vs-gartner',
        color: 'emerald'
    },
    {
        title: 'Richard Ewing vs. Fractional CTOs (Updated Nov 2026)',
        subtitle: 'Capped P&L Advisory vs. Metered Hourly Billing',
        description: 'Plot cumulative hourly CTO billing against fixed 14-day sprints and capped monthly executive counsel.',
        href: '/compare/advisory-vs-traditional-fractional-cto',
        color: 'amber'
    },
    {
        title: 'Why AI API Bills Jump 4x After Adding Tools',
        subtitle: 'Token Inflation & Schema Re-Transmission',
        description: 'Why adding web search or database tools multiplies token bills by 400% and how prompt caching solves it.',
        href: '/compare/why-anthropic-bills-spike-with-tool-use',
        color: 'red'
    },
    {
        title: 'Why AI Bill Spikes From Silent Retries',
        subtitle: 'The Inference Retry Spiral',
        description: 'Why your dashboard shows 95% success but monthly API spend jumps 40% due to automated retry loops.',
        href: '/compare/why-ai-costs-spiral-from-silent-retries',
        color: 'red'
    },
    {
        title: 'Why AI Prompts Stop Working When Models Update',
        subtitle: 'Model Version Depreciation Cliff',
        description: 'Why vendor model updates cause silent semantic drift and how to pin dated snapshots with golden eval suites.',
        href: '/compare/why-ai-prompts-break-after-model-updates',
        color: 'purple'
    },
    {
        title: 'Why AI Product Specs Waste Engineering Time',
        subtitle: 'Synthetic Spec Inflation',
        description: 'Why product managers churn out 30-page AI PRDs in minutes that solve zero validated customer problems.',
        href: '/compare/why-ai-prds-and-specs-create-waste',
        color: 'amber'
    },
    {
        title: 'Why Your Engineers Are Babysitting AI All Day',
        subtitle: 'The API Janitor Trap',
        description: 'Why senior engineering capacity gets swallowed by continuous prompt tuning and flaky vector glue code.',
        href: '/compare/why-ai-teams-become-api-janitors',
        color: 'red'
    },
    {
        title: 'Why Forgotten AI Features Burn Cloud Budgets',
        subtitle: 'Zombie Feature Compute Drain',
        description: 'Why features with 15 users still cost $8,000/month in continuous vector embedding refreshes.',
        href: '/compare/why-unused-ai-features-drain-cloud-budgets',
        color: 'cyan'
    },
    {
        title: 'How to Find Secret AI Tools in Your Company',
        subtitle: 'The Shadow AI Vendor Tax',
        description: 'Why employees expense dozens of unapproved AI tools with company data and how to run a zero-blame audit.',
        href: '/compare/why-companies-pay-shadow-ai-vendor-tax',
        color: 'indigo'
    },
    {
        title: 'Why Boardroom AI Metrics Mean Nothing',
        subtitle: 'Board AI Metric Theater',
        description: 'Why investors reject commit volume vanity slides and demand P&L proof of gross margin expansion.',
        href: '/compare/why-board-ai-metrics-sound-impressive-but-mean-nothing',
        color: 'amber'
    },
    {
        title: 'Why AI Code Leads to More Outages',
        subtitle: 'The AI Technical Debt Accelerator',
        description: 'Why pull request velocity is up 35% but production incidents and code review times doubled.',
        href: '/compare/why-ai-code-creates-more-bugs-than-it-fixes',
        color: 'red'
    },
    {
        title: 'Why Hosting Your Own AI Model Costs More Than APIs',
        subtitle: 'Cloud GPU Idle Costs vs API Tokens',
        description: 'Why renting dedicated AWS GPUs to run open-source Llama models often costs 3x more than OpenAI tokens.',
        href: '/compare/why-local-llms-are-more-expensive-than-apis',
        color: 'purple'
    },
    {
        title: 'Why Senior Engineers Spend All Day Reviewing AI Code',
        subtitle: 'The AI Code Review Bottleneck',
        description: 'Why generating code faster creates massive pull request review queues that burn out senior engineers.',
        href: '/compare/why-ai-pr-review-time-is-exploding',
        color: 'amber'
    },
    {
        title: 'Why CFOs Are Canceling AI Pilots in 2026',
        subtitle: 'AI Pilot ROI & Margin Proof',
        description: 'Why enterprise finance chiefs are shutting down 6-figure AI pilots that fail to show gross margin expansion.',
        href: '/compare/why-cfos-are-shutting-down-ai-pilots',
        color: 'red'
    },
    {
        title: 'Why Your Search AI Keeps Giving Outdated Answers',
        subtitle: 'Vector Database Ghost Chunks',
        description: 'Why RAG search systems keep quoting deleted documents and old product prices after updates.',
        href: '/compare/why-rag-returns-stale-data-after-updates',
        color: 'cyan'
    },
    {
        title: 'Why AI Coding Tools Didn\'t Lower Engineering Payroll',
        subtitle: 'The Jevons Paradox of Software',
        description: 'Why buying Copilot or Cursor subscriptions did not reduce software engineering headcount.',
        href: '/compare/why-copilot-didnt-reduce-engineering-headcount',
        color: 'indigo'
    },
    {
        title: 'Why Your New AI Feature Is Losing Money on Every User',
        subtitle: 'Negative-Carry Product Economics',
        description: 'Why bundling variable token compute into flat-rate SaaS subscriptions destroys profit margins.',
        href: '/compare/why-ai-feature-margins-turn-negative',
        color: 'red'
    },
    {
        title: 'Why Cursor Rewrites Your Project Files',
        subtitle: 'Scope Creep & Repository Drift',
        description: 'How to stop IDE coding agents from touching files outside the prompt boundary and breaking imports.',
        href: '/compare/why-cursor-rewrites-files',
        color: 'amber'
    },
    {
        title: 'Why Model Context Protocol (MCP) Is Dangerous',
        subtitle: 'Zero-Trust Agent Defense',
        description: 'Why unsanitized local MCP server connections expose companies to prompt injections and data leaks.',
        href: '/compare/why-mcp-is-dangerous',
        color: 'red'
    },
    {
        title: 'Product Debt Index vs SonarQube',
        subtitle: 'Financial vs Technical Debt',
        description: 'Comparing code quality tools against dollar-denominated financial debt models.',
        href: '/compare/pdi-vs-sonarqube',
        color: 'emerald'
    },
    {
        title: 'Product Debt Index vs CodeClimate',
        subtitle: 'Code Smells vs Capital Drag',
        description: 'Why static analysis flags thousands of syntax issues while missing systemic technical debt compounding.',
        href: '/compare/pdi-vs-codeclimate',
        color: 'emerald'
    },
    {
        title: 'Product Debt Index vs Waydev',
        subtitle: 'Activity Tracking vs Enterprise Valuation',
        description: 'Comparing developer surveillance dashboards against balance-sheet technical debt accounting.',
        href: '/compare/pdi-vs-waydev',
        color: 'emerald'
    },
    {
        title: 'DORA Metrics vs APER',
        subtitle: 'Delivery Speed vs Financial Efficiency',
        description: 'Why elite deployment frequency does not guarantee profitable unit economics or sustainable engineering ROI.',
        href: '/compare/dora-metrics-vs-aper',
        color: 'cyan'
    },
    {
        title: 'Technical Debt vs Technical Insolvency',
        subtitle: 'Accumulation vs Zero Velocity',
        description: 'The critical difference between carrying technical debt and reaching the date where 100% of engineering is maintenance.',
        href: '/compare/technical-debt-vs-technical-insolvency',
        color: 'purple'
    }
];

const colorMap: Record<string, { border: string; text: string; hover: string }> = {
    red: { border: 'border-rose-500/30', text: 'text-rose-900', hover: 'hover:border-rose-500/60' },
    amber: { border: 'border-amber-500/30', text: 'text-amber-900', hover: 'hover:border-amber-500/60' },
    cyan: { border: 'border-cyan-500/30', text: 'text-cyan-900', hover: 'hover:border-cyan-500/60' },
    indigo: { border: 'border-indigo-500/30', text: 'text-indigo-900', hover: 'hover:border-indigo-500/60' },
    purple: { border: 'border-purple-500/30', text: 'text-purple-900', hover: 'hover:border-purple-500/60' },
    emerald: { border: 'border-emerald-500/30', text: 'text-emerald-900', hover: 'hover:border-emerald-500/60' },
};

export default function CompareIndexPage() {
    // Filter directory links to ONLY Tier A indexed comparison pages
    const tierASlugs = new Set((compareCategorized.tierA_indexed as string[]) || []);
    const filteredMatrix = (pseoMatrix as { slug: string; title: string; toolA: string; toolB: string }[])
        .filter(item => tierASlugs.has(item.slug));

    return (
        <main className="min-h-screen bg-[var(--paper,#f4f1e9)] pt-20 pb-24 text-[var(--ink,#1e2924)]">
            <div className="max-w-4xl mx-auto px-6">
                
                {/* Header */}
                <div className="mb-12 border-b border-[var(--line,rgba(36,51,43,0.16))] pb-10">
                    <div className="text-[11px] font-mono font-bold text-[var(--gold,#b77a35)] uppercase tracking-widest mb-3">
                        Evaluations &amp; Benchmarks
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[var(--ink,#1e2924)] mb-4 leading-tight">
                        Architectural &amp; Platform Comparisons
                    </h1>
                    <p className="text-lg sm:text-xl text-zinc-700 leading-relaxed font-serif italic max-w-2xl">
                        Objective cost, risk, and ROI evaluations of AI coding assistants, runtime guardrails, and engineering metrics platforms.
                    </p>
                </div>

                {/* Featured Comparisons */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                    {curattedComparisons.map((c) => {
                        return (
                            <Link key={c.href} href={c.href} className="group block">
                                <div className="rounded-2xl border border-[var(--line,rgba(36,51,43,0.16))] p-6 sm:p-8 transition-[transform,border-color,background-color,box-shadow] bg-white hover:bg-[var(--paper2,#ebe7dc)]/60 hover:border-[var(--forest,#29473b)] shadow-sm hover:-translate-y-1 h-full flex flex-col justify-between">
                                    <div>
                                        <div className="text-[10px] font-mono font-bold uppercase tracking-wider mb-2 text-[var(--gold,#b77a35)]">
                                            {c.subtitle}
                                        </div>
                                        <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[var(--ink,#1e2924)] mb-3 group-hover:text-[var(--forest,#29473b)] transition-colors">
                                            {c.title}
                                        </h2>
                                        <p className="text-zinc-600 mb-6 text-xs sm:text-sm font-sans leading-relaxed">
                                            {c.description}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between pt-4 border-t border-[var(--line,rgba(36,51,43,0.1))] text-xs font-semibold text-[var(--forest,#29473b)]">
                                        <span>Read Comparison</span>
                                        <span className="text-[var(--gold,#b77a35)] group-hover:translate-x-1 transition-transform">↗</span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* Tier A Comparison Directory */}
                {filteredMatrix.length > 0 && (
                    <div className="mt-16 pt-12 border-t border-[var(--line,rgba(36,51,43,0.16))]">
                        <div className="text-[11px] font-mono font-bold text-[var(--gold,#b77a35)] uppercase tracking-wider mb-2">
                            Index Directory
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-[var(--ink,#1e2924)] mb-8">
                            High-Intent Strategic Comparisons
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredMatrix.map((page) => (
                                <Link 
                                    key={page.slug} 
                                    href={`/compare/${page.slug}`}
                                    className="text-xs font-mono font-bold text-[var(--ink,#1e2924)] hover:text-[var(--forest,#29473b)] hover:border-[var(--forest,#29473b)] transition-colors bg-white border border-[var(--line,rgba(36,51,43,0.12))] rounded-xl p-3.5 hover:bg-[var(--paper2,#ebe7dc)]/60 truncate block"
                                    title={page.title}
                                >
                                    {page.toolA} vs {page.toolB} ↗
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                <div className="text-center py-12 border-t border-[var(--line,rgba(36,51,43,0.16))] mt-16">
                    <p className="text-zinc-600 mb-4 text-xs font-mono uppercase tracking-wider">Explore diagnostic calculators</p>
                    <Link href="/tools" className="button button-gold">
                        View All Diagnostic Tools ↗
                    </Link>
                </div>
            </div>
        </main>
    );
}
