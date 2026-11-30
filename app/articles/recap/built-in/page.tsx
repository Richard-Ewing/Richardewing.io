import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Built In Research Publications',
    description: 'Published architectural research, AI economics models, and engineering team productivity frameworks authored by Richard Ewing on Built In.',
    keywords: ['Richard Ewing Built In', 'engineering economics articles', 'scaling engineering teams', 'developer productivity', 'AI economist Built In'],
    alternates: { canonical: 'https://www.richardewing.io/articles/recap/built-in' },
    openGraph: { title: 'Richard Ewing on Built In', description: 'Published articles on engineering team economics and developer productivity.', url: 'https://www.richardewing.io/articles/recap/built-in', type: 'article' },
};

const articles = [
    {
        title: 'How Does Meta Muse Code Compare to Other AI Coding Tools?',
        description: 'Evaluating Meta Muse Code against Cursor, Claude Code, and Google Antigravity reveals why multi-agent concurrency breaks down at the runtime layer, and why making failure cheap matters more than autocomplete speed.',
        takeaway: 'Isolate concurrent agent edits in dedicated git worktrees with automated build and diff gates so merge regressions never stall senior engineers.',
        internalLink: { label: 'Compare AI coding agents & governance', href: '/compare/ai-coding-agents' },
        topics: ['Meta Muse Code', 'Google Antigravity', 'Git Worktrees', 'Runtime Isolation', 'Multi-Agent Concurrency'],
    },
    {
        title: 'Your AI Agent Needs a Kill Switch',
        description: 'The common approach to AI agent security relies on probabilistic prompt guardrails that amount to guesses. Real production security enforces deterministic circuit breakers, budget ceilings, and explicit write allowlists outside the LLM.',
        takeaway: 'Every autonomous agent with write or spend permissions needs a hard token ceiling, deterministic action admissibility gate, and single-click human kill switch.',
        internalLink: { label: 'Read the Kill Switch Protocol Framework', href: '/articles/frameworks/kill-switch-protocol' },
        topics: ['AI Security', 'Kill Switch Protocol', 'Deterministic Control', 'Agentic AI'],
    },
    {
        title: 'Revenue Per Engineer: The Metric Your Board Should Track',
        description: 'Why APER bridges the gap between engineering payroll and business outcomes. As engineering headcount scales past 50 developers, coordination tax quietly drags marginal ARR per engineer down unless architecture stays modular.',
        takeaway: 'Track ARR per engineer alongside maintenance share quarterly so hiring requests tie directly to durable gross margin and throughput.',
        internalLink: { label: 'Calculate your APER benchmark live', href: '/tools/aper' },
        topics: ['APER', 'Engineering Productivity', 'Revenue Per Engineer', 'Board Metrics'],
    },
    {
        title: 'The True Cost of a Bad Hire in Engineering',
        description: 'Quantifying the full P&L drag of an engineering mis-hire: base comp, recruiting fees, senior ramp mentorship, review queue friction, and architectural debt left behind months after departure.',
        takeaway: 'Screen senior engineers on architectural trade-offs and economic judgment rather than synthetic whiteboard syntax trivia.',
        internalLink: { label: 'Run the Autonomous Audit Interview', href: '/tools/audit-interview' },
        topics: ['Cost Per Hire', 'Engineering ROI', 'Team Scaling', 'Hiring Economics'],
    },
    {
        title: 'Why Your Engineering Team Is Slower Than You Think',
        description: 'The maintenance load trap: how undocumented dependencies, flaky CI suites, and legacy customer workarounds consume 40% to 80% of engineering capacity while sprint velocity charts stay green.',
        takeaway: 'Audit maintenance hours honestly over three sprints; once maintenance passes 45% of payroll, adding more developers slows shipping down further.',
        internalLink: { label: 'Calculate your Innovation Tax in PDI', href: '/tools/pdi' },
        topics: ['Maintenance Load', 'Feature Velocity', 'Engineering Capacity', 'Invisible Work'],
    },
];

const canonicalGlossaryLinks = [
    { label: 'Deterministic Execution Control', href: '/glossary/deterministic-execution-control' },
    { label: 'Admissibility Allowlist', href: '/glossary/admissibility-allowlist' },
    { label: 'State Integrity Check', href: '/glossary/state-integrity-check' },
    { label: 'Cryptographic Audit Ledger', href: '/glossary/cryptographic-audit-ledger' },
    { label: 'APER (Revenue Per Engineer)', href: '/glossary/aper-metric' },
    { label: 'Engineering Productivity & Hiring Economics', href: '/glossary/pillars/engineering-leadership' },
    { label: 'Maintenance Load & Platform Debt', href: '/glossary/pillars/technical-debt-platform-engineering' },
    { label: 'Cost Per Engineering Hire', href: '/glossary/pillars/engineering-leadership#cost-per-hire' },
];

export default function BuiltInRecapPage() {
    const articleSchema = {
        '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: 'Richard Ewing Built In Publications - Engineering Economics',
        author: { '@type': 'Person', name: 'Richard Ewing', url: 'https://www.richardewing.io/about' },
        publisher: { '@type': 'Organization', name: 'Built In' },
        url: 'https://www.richardewing.io/articles/recap/built-in',
    };
    const breadcrumbSchema = {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.richardewing.io/articles' },
            { '@type': 'ListItem', position: 3, name: 'Built In', item: 'https://www.richardewing.io/articles/recap/built-in' },
        ],
    };

    return (
        <main className="pt-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <div className="page-container">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6 flex items-center gap-2 text-xs font-bold font-mono text-zinc-950 uppercase tracking-widest">
                        <Link href="/articles" className="hover:text-cyan-900 font-extrabold">Articles</Link>
                        <span>/</span>
                        <span className="text-emerald-900 font-extrabold">Built In</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-grotesk font-bold text-zinc-950 mb-6">
                        Published on{' '}
                        <span className="text-emerald-800">Built In</span>
                    </h1>
                    <p className="text-lg text-zinc-900 mb-4 max-w-3xl leading-relaxed">
                        Richard Ewing&apos;s published research on Built In covers AI agent runtime safety, Revenue Per Engineer (APER), engineering hiring economics, and why scaling developer headcount stalls when maintenance debt goes unpriced.
                    </p>
                    <p className="text-sm font-semibold text-zinc-700 mb-10">
                        Built In reaches 3M+ technology operators monthly. Every publication below pairs directly with an interactive diagnostic tool and canonical framework.
                    </p>

                    <div className="space-y-6 mb-14">
                        {articles.map((article, i) => (
                            <article key={i} className="rounded-2xl border border-emerald-500/25 bg-emerald-50/40 p-7 sm:p-8 hover:border-emerald-500/50 transition-colors">
                                <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 mb-2">
                                    Essay 0{i + 1} · Built In Archive
                                </div>
                                <h2 className="text-xl sm:text-2xl font-grotesk font-bold text-zinc-950 mb-3">{article.title}</h2>
                                <p className="text-zinc-900 mb-4 leading-relaxed">{article.description}</p>
                                <div className="rounded-xl bg-white border border-emerald-200 p-4 mb-4">
                                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-600 mb-1">
                                        Field Takeaway
                                    </div>
                                    <p className="text-sm text-zinc-900 leading-relaxed">{article.takeaway}</p>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                                    <div className="flex flex-wrap gap-2">
                                        {article.topics.map(topic => (
                                            <span key={topic} className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-zinc-900 font-mono">{topic}</span>
                                        ))}
                                    </div>
                                    <Link href={article.internalLink.href} className="text-xs font-mono font-bold text-emerald-900 hover:underline">
                                        {article.internalLink.label} &rarr;
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-14">
                        <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-7">
                            <h2 className="text-xl font-grotesk font-bold text-zinc-950 mb-4">Related Glossary Terms</h2>
                            <div className="space-y-2.5">
                                {canonicalGlossaryLinks.map(item => (
                                    <Link key={item.href} href={item.href} className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">
                                        &rarr; {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-2xl border border-zinc-300 bg-zinc-50 p-7">
                            <h2 className="text-xl font-grotesk font-bold text-zinc-950 mb-4">Companion Diagnostic Tools</h2>
                            <div className="space-y-2.5">
                                <Link href="/tools/aper" className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">&rarr; APER Revenue Per Engineer</Link>
                                <Link href="/tools/pdi" className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">&rarr; Product Debt Index (PDI)</Link>
                                <Link href="/tools/audit-interview" className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">&rarr; Autonomous Audit Interview</Link>
                                <Link href="/exogram" className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">&rarr; Exogram Runtime Governance</Link>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/50 p-8">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-3">Audit Your Engineering Velocity &amp; Agent Risk</h2>
                        <p className="text-zinc-900 mb-6 leading-relaxed">
                            Turn these Built In frameworks into concrete board metrics, deterministic runtime controls, and an actionable 30-day remediation plan.
                        </p>
                        <Link href="/schedule?source=recap-built-in" className="inline-block px-7 py-4 rounded-lg bg-zinc-950 text-white font-semibold hover:bg-zinc-800 transition-colors">
                            Book Advisory Session &rarr;
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
