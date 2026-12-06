import type { Metadata } from 'next';
import Link from 'next/link';
import { Activity, Clock, Users, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { RESEARCH_CORPUS } from '@/app/lib/research-corpus';

export const metadata: Metadata = {
    title: 'Operational AI Governance for COOs',
    description: 'Operational risk frameworks, customer support agent reliability, and workflow coordination audits for Chief Operating Officers and VPs of Operations.',
    keywords: [
        'COO AI operations',
        'AI workflow reliability',
        'customer support AI failure',
        'operations management AI drift',
        'vendor sprawl tech ops',
        'agent coordination debt',
        'VP Operations AI governance'
    ],
    alternates: { canonical: 'https://www.richardewing.io/for-coos' },
    openGraph: {
        title: 'For COOs & Operations Executives - Workflow Reliability & AI Governance',
        description: 'Stop operational gridlock, silent agent failures, and customer support queue blowouts.',
        url: 'https://www.richardewing.io/for-coos',
        type: 'website'
    },
};

const cooQuestions = [
    {
        question: 'Why are our customer support queues backed up when we spent $250k on automated AI agents?',
        answer: 'When models hallucinate answers or encounter ambiguous customer requests, they quietly stall or route tickets into unmonitored escalation queues. Human frontline reps end up spending more time un-tangling bot mistakes than answering customers directly.',
        metric: 'Agentic Drift Matrix',
        link: '/tools/agentic-drift-matrix'
    },
    {
        question: 'Why are managers spending half their work week triaging automated work rather than running teams?',
        answer: 'Synthetic volume inflation. Automated AI tools generate drafts, pull requests, and summaries in seconds, but human managers bear the air-traffic control tax of verifying, auditing, and fixing every synthetic output.',
        metric: 'Code Review Bottleneck Calculator',
        link: '/tools/code-review-bottleneck-calc'
    },
    {
        question: 'How many unapproved AI software tools are our employees secretly using with corporate data?',
        answer: 'Over 68% of knowledge workers report using personal AI subscriptions to bypass slow corporate IT policies, copying sensitive customer data into consumer web apps with zero retention controls.',
        metric: 'Shadow AI Auditor',
        link: '/tools/shadow-ai'
    },
    {
        question: 'Did our AI tooling actually save employee time, or did it just shift work from one department to another?',
        answer: 'Most AI implementations create phantom productivity: one team saves 10 hours writing code or copy, but downstream QA, legal, or customer support spends 15 hours fixing subtle runtime errors.',
        metric: 'FTE Displacement & Yield Audit',
        link: '/tools/fte-displacement'
    },
    {
        question: 'What happens when an automated model update quietly breaks our daily business workflows?',
        answer: 'Silent prompt regressions occur when foundation model providers update weights, altering how instructions are interpreted. Without deterministic boundary testing, business processes silently fail for weeks before detection.',
        metric: 'Autonomous Agent Readiness (AARI)',
        link: '/tools/aari'
    }
];

export default function ForCOOsPage() {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Operational AI Governance & Workflow Audits for COOs',
        provider: { '@type': 'Person', name: 'Richard Ewing' },
        description: 'Audits and operational reliability frameworks for Chief Operating Officers, VPs of Operations, and Customer Support Directors.',
        url: 'https://www.richardewing.io/for-coos'
    };

    return (
        <main className="pt-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <div className="page-container">
                <div className="max-w-5xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono font-bold text-blue-900 uppercase tracking-widest mb-4">
                            <Activity className="w-3.5 h-3.5 text-blue-600" />
                            For Chief Operating Officers &amp; VPs of Operations
                        </div>
                        <h1 className="text-4xl sm:text-6xl font-grotesk font-bold text-zinc-950 mb-6 tracking-tight">
                            Your Vendors Promised Autonomy.<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                                Your Floor Has Coordination Debt.
                            </span>
                        </h1>
                        <p className="text-lg sm:text-xl text-zinc-700 max-w-3xl mx-auto mb-8 font-medium leading-relaxed">
                            When AI pilots fail, they don&apos;t explode; they silently create work. Customer support queues back up, managers become air-traffic controllers, and broken workflows hide behind impressive demo dashboards.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link 
                                href="/services" 
                                className="px-8 py-4 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95"
                            >
                                Schedule Operations Briefing &rarr;
                            </Link>
                            <Link 
                                href="/tools/agentic-drift-matrix" 
                                className="px-8 py-4 rounded-xl border border-zinc-300 text-zinc-900 font-bold hover:bg-zinc-100 transition-colors"
                            >
                                Run Drift Audit Free &rarr;
                            </Link>
                        </div>
                    </div>

                    {/* Operational Reality Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-4 text-blue-700">
                                <Clock className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-bold font-grotesk text-zinc-950 mb-2">The Air-Traffic Control Tax</h2>
                            <p className="text-sm text-zinc-600 leading-relaxed">
                                AI agents produce high-volume work in seconds, but human managers burn hours reviewing, auditing, and fixing subtle hallucinations before customers see them.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-4 text-blue-700">
                                <AlertCircle className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-bold font-grotesk text-zinc-950 mb-2">Silent Workflow Regressions</h2>
                            <p className="text-sm text-zinc-600 leading-relaxed">
                                Foundation models change weekly. When an API update causes automated routines to drop edge-case logic, operational bottlenecks remain invisible until customers complain.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-4 text-blue-700">
                                <Users className="w-5 h-5" />
                            </div>
                            <h2 className="text-lg font-bold font-grotesk text-zinc-950 mb-2">Shadow Tool Sprawl</h2>
                            <p className="text-sm text-zinc-600 leading-relaxed">
                                Different departments license overlapping AI tools without oversight. You pay for 15 disparate subscriptions while sensitive customer data leaks across fragmented vendors.
                            </p>
                        </div>
                    </div>

                    {/* Questions COOs Must Ask */}
                    <div className="mb-16">
                        <div className="text-center mb-10">
                            <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest block mb-2">
                                Operational Diagnostic Checklist
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-grotesk font-bold text-zinc-950">
                                Five Questions Operations Leaders Must Interrogate Across All Automated Workflows
                            </h2>
                        </div>
                        <div className="space-y-4">
                            {cooQuestions.map((item, i) => (
                                <div key={i} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm hover:border-blue-300 transition-colors">
                                    <h3 className="text-lg font-bold text-zinc-950 mb-2">&ldquo;{item.question}&rdquo;</h3>
                                    <p className="text-sm text-zinc-700 mb-4 leading-relaxed font-medium">{item.answer}</p>
                                    <Link 
                                        href={item.link} 
                                        className="text-xs font-mono font-bold text-blue-700 hover:text-blue-900 uppercase tracking-wider inline-flex items-center gap-1"
                                    >
                                        Benchmark with {item.metric} &rarr;
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Operational Leadership & Firm Comparisons */}
                    <div className="mb-16">
                        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest block mb-1">
                            Leadership, Training &amp; Advisory Options
                        </span>
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-6">
                            Operational Leadership &amp; Consulting Comparisons
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            <Link href="/compare/fractional-cpo-ai-governance-alternatives" className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm hover:border-blue-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest block mb-1">Eight-Option Hub</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Fractional CPO &amp; AI Audit Options</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Filter eight interim leadership, upskilling, and compliance options against fixed-cap operator sprints.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-blue-700">Compare All 8 Options &rarr;</span>
                            </Link>
                            <Link href="/compare/advisory-vs-chameleon-collective" className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm hover:border-blue-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest block mb-1">Agency Retainer vs. Margin Fix</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Richard Ewing vs. Chameleon Collective</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Plug product margin leaks in 14 days before paying monthly agency retainers to scale losing tiers.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-blue-700">Plot Net Cash Breakeven &rarr;</span>
                            </Link>
                            <Link href="/compare/advisory-vs-product-institute" className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm hover:border-blue-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest block mb-1">Training vs. Turnaround</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Richard Ewing vs. Product Institute</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Calculate payroll time away in multi-quarter product courses against cutting dead work on Day 14.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-blue-700">Run Payroll Lag Check &rarr;</span>
                            </Link>
                            <Link href="/compare/advisory-vs-fractional-product-manager" className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm hover:border-blue-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest block mb-1">Ticket Backlog vs. Portfolio Cuts</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Richard Ewing vs. Fractional PM</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Separate ongoing weekly ticket management from killing unprofitable products before next quarter starts.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-blue-700">Inspect Portfolio Block Map &rarr;</span>
                            </Link>
                            <Link href="/compare/fractional-cpo-vs-advisory-sprint" className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm hover:border-blue-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest block mb-1">12-Week Speed Race</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Fractional CPO vs. 14-Day Sprint</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Compare monthly fractional retainers against shipping pricing and roadmap fixes in 14 calendar days.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-blue-700">Run Hiring Fit Check &rarr;</span>
                            </Link>
                            <Link href="/compare/advisory-vs-monetizely-pricingio" className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm hover:border-blue-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest block mb-1">Packaging vs. Full P&amp;L</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">vs. Monetizely &amp; Pricing I/O</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">See when packaging tiers alone work and when heavy AI bills require cost ceilings and scope cuts too.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-blue-700">Compare Pricing Scope &rarr;</span>
                            </Link>
                            <Link href="/compare/fractional-cpo-vs-interim-cpo" className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm hover:border-blue-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest block mb-1">Part-Time vs. Full-Time Bridge</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Fractional CPO vs. Interim CPO</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Compare part-time guidance, full-time crisis bridges, and fixed $2,500 resets with a live 3-lane cash check.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-blue-700">Compare All 3 Paths &rarr;</span>
                            </Link>
                            <Link href="/advisory/product-operating-model-diagnostic" className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm hover:border-blue-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-blue-700 uppercase tracking-widest block mb-1">R&amp;D Payroll Split</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Product Operating Model Diagnostic</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Measure how much quarterly product payroll disappears into bug rework and unpriced AI prototypes.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-blue-700">Audit Payroll Split &rarr;</span>
                            </Link>
                        </div>
                    </div>

                    {/* Operational Research Corpus */}
                    <div className="mb-16">
                        <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                            <div>
                                <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest block mb-1">
                                    Primary Source Intelligence &bull; Operational Systems
                                </span>
                                <h2 className="text-2xl font-grotesk font-bold text-zinc-950">
                                    Operational Research &amp; Field Studies
                                </h2>
                            </div>
                            <Link 
                                href="/research/publications"
                                className="text-xs font-mono font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 uppercase tracking-wider"
                            >
                                Explore Full Corpus ({RESEARCH_CORPUS.length} Works) &rarr;
                            </Link>
                        </div>

                        {/* Featured CIO.com Field Audit Callout */}
                        <div className="mb-6 p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-300 shadow-sm">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2 py-0.5 rounded bg-blue-200 text-blue-900 text-[10px] font-mono font-bold uppercase tracking-wider">
                                    Operational Post-Mortem • CIO.com (October 2026)
                                </span>
                            </div>
                            <h3 className="text-lg font-bold font-grotesk text-zinc-950 mb-1">
                                The Exception Queue Penalty: Why Automated Workflows Pay Twice
                            </h3>
                            <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-medium mb-3">
                                In an audited award-winning AI pipeline, real-world document ambiguity triggered a <span className="font-bold text-zinc-950">40% exception failure rate</span>. When agreements stalled, operations specialists had to diagnose the partial extraction notes, taking <span className="font-bold text-blue-950">10 minutes to resolve (twice as long as the 5-minute manual baseline)</span>. The enterprise ended up paying both the monthly cloud consumption invoice and the supervisory payroll.
                            </p>
                            <a
                                href="https://www.cio.com/article/4232005/i-audited-an-award-winning-ai-project-the-case-study-left-out-the-cloud-bill.html"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-900 hover:underline"
                            >
                                Read Full Operational Audit in CIO.com &rarr;
                            </a>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {RESEARCH_CORPUS.filter(art => 
                                art.domain === 'AI Governance' || 
                                art.title.includes('Review') || 
                                art.title.includes('Operational') || 
                                art.title.includes('Drift')
                            ).slice(0, 4).map((pub) => (
                                <a
                                    key={pub.id}
                                    href={pub.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-5 rounded-2xl border border-blue-200/80 bg-white hover:border-blue-400 hover:bg-blue-50/40 transition flex flex-col justify-between group shadow-sm"
                                >
                                    <div>
                                        <div className="flex items-center justify-between text-[10px] font-mono font-bold mb-2">
                                            <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 uppercase">{pub.publisher}</span>
                                            <span className="text-zinc-500">{pub.date}</span>
                                        </div>
                                        <h3 className="text-base font-bold text-zinc-950 group-hover:text-blue-900 transition-colors mb-2 leading-snug">
                                            {pub.title}
                                        </h3>
                                        <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                                            {pub.thesis}
                                        </p>
                                    </div>
                                    <div className="pt-3 mt-3 border-t border-zinc-200 text-[11px] font-mono text-blue-700 font-bold flex items-center gap-1">
                                        Read Operational Field Study &rarr;
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* COO Operational Briefing Callout */}
                    <div className="rounded-3xl border border-blue-300 bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/90 p-8 sm:p-12 text-center shadow-md">
                        <h2 className="text-3xl font-grotesk font-bold text-zinc-950 mb-4">
                            Restore Operational Velocity &amp; SLA Integrity
                        </h2>
                        <p className="text-base sm:text-lg text-zinc-700 mb-8 max-w-2xl mx-auto leading-relaxed font-medium">
                            We audit end-to-end workflow handoffs, eliminate coordination debt between human managers and automated agents, and install deterministic guardrails that prevent customer support breakdowns.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link 
                                href="/services" 
                                className="px-10 py-5 rounded-xl bg-blue-600 text-white font-bold text-base hover:bg-blue-700 transition-all shadow-md active:scale-95"
                            >
                                Schedule Operations Review &rarr;
                            </Link>
                            <Link 
                                href="/tools" 
                                className="px-10 py-5 rounded-xl border border-zinc-300 bg-white text-zinc-900 font-bold text-base hover:bg-zinc-50 transition-colors"
                            >
                                Explore All Operational Tools &rarr;
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
