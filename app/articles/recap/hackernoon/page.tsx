import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'HackerNoon Tech Economics Publications',
    description: 'In-depth technical essays, token economics breakdowns, and systems architecture analyses published by Richard Ewing on HackerNoon for developers.',
    keywords: ['Richard Ewing HackerNoon', 'developer economics', 'open source sustainability', 'AI agent architecture', 'AI economist HackerNoon'],
    alternates: { canonical: 'https://www.richardewing.io/articles/recap/hackernoon' },
    openGraph: { title: 'Richard Ewing on HackerNoon', description: 'Published articles on developer economics, AI agents, and technical debt for startups.', url: 'https://www.richardewing.io/articles/recap/hackernoon', type: 'article' },
};

const articles = [
    {
        title: 'The Economics of AI Agents: What Nobody Tells You About Cost',
        description: 'Breaking down the real unit cost of running autonomous AI agents in production: quadratic context-window inflation, orchestration retries, and the 5x to 50x token multiplier separating prototypes from live agentic loops.',
        takeaway: 'Every multi-step tool loop re-sends prior conversation state plus tool JSON back to the LLM. Cap loop depth, prune tool payloads, and route classification steps to small models before scaling customer traffic.',
        internalLink: { label: 'Model token compounding in the Agent Router Emulator', href: '/tools/agent-router' },
        topics: ['AI Agents', 'Token Economics', 'Agentic Workflow', 'AI COGS'],
    },
    {
        title: 'Open Source Is Not Free: Hidden OSS Dependency Costs',
        description: 'The true total cost of open-source dependencies inside commercial software: CVE security patching, breaking major-version migrations, transitive supply chain risk, and silent engineering hours diverted away from core product features.',
        takeaway: 'Treat every third-party open-source package as a recurring capital obligation. Audit transitive dependency depth quarterly so abandoned packages do not pull senior engineers into emergency rewrites.',
        internalLink: { label: 'Price maintenance drag in the Product Debt Index (PDI)', href: '/tools/pdi' },
        topics: ['Open Source', 'Dependency Debt', 'Supply Chain Security', 'License Compliance'],
    },
    {
        title: 'Technical Debt for Startups: When to Ignore and When to Fix',
        description: 'A stage-appropriate capital guide to technical debt management. Pre-PMF: ship to validate demand and ignore perfection. Post-PMF: separate high-interest architectural debt from harmless shortcuts. Pre-Series B: price debt in payroll dollars before investor diligence.',
        takeaway: 'Never ask a CFO or investor to fund "code cleanup." Translate maintenance creep into quarters remaining until Technical Insolvency so refactoring competes directly with roadmap ROI.',
        internalLink: { label: 'Read the Technical Insolvency Date Framework', href: '/articles/frameworks/technical-insolvency-date' },
        topics: ['Technical Debt', 'Startup Strategy', 'Series Funding', 'VC Due Diligence'],
    },
];

const canonicalGlossaryLinks = [
    { label: 'AI COGS', href: '/glossary/ai-cogs' },
    { label: 'Product Debt Index (PDI)', href: '/glossary/product-debt-index' },
    { label: 'Agentic Workflow Economics', href: '/glossary/pillars/ai-unit-economics#agentic-workflow' },
    { label: 'Technical Debt & Platform Engineering', href: '/glossary/pillars/technical-debt-platform-engineering' },
    { label: 'VC & PE Technical Due Diligence', href: '/glossary/pillars/saas-metrics-due-diligence#vc-due-diligence' },
];

export default function HackerNoonRecapPage() {
    const articleSchema = {
        '@context': 'https://schema.org', '@type': 'CollectionPage',
        name: 'Richard Ewing HackerNoon Publications - Developer Economics',
        author: { '@type': 'Person', name: 'Richard Ewing', url: 'https://www.richardewing.io/about' },
        publisher: { '@type': 'Organization', name: 'HackerNoon' },
        url: 'https://www.richardewing.io/articles/recap/hackernoon',
    };
    const breadcrumbSchema = {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.richardewing.io/articles' },
            { '@type': 'ListItem', position: 3, name: 'HackerNoon', item: 'https://www.richardewing.io/articles/recap/hackernoon' },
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
                        <span className="text-orange-900 font-extrabold">HackerNoon</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-grotesk font-bold text-zinc-950 mb-6">
                        Published on{' '}
                        <span className="text-orange-700">HackerNoon</span>
                    </h1>
                    <p className="text-lg text-zinc-900 mb-4 max-w-3xl leading-relaxed">
                        Richard Ewing&apos;s technical essays on HackerNoon break down developer economics, multi-step AI agent token compounding, open-source carry costs, and stage-gated technical debt strategy for founders and staff engineers.
                    </p>
                    <p className="text-sm font-semibold text-zinc-700 mb-10">
                        HackerNoon reaches 4M+ developers and technical decision-makers monthly. Each publication below links directly to its companion diagnostic tool and framework on richardewing.io.
                    </p>

                    <div className="space-y-6 mb-14">
                        {articles.map((article, i) => (
                            <article key={i} className="rounded-2xl border border-orange-500/25 bg-orange-50/40 p-7 sm:p-8 hover:border-orange-500/50 transition-colors">
                                <div className="text-xs font-mono font-bold uppercase tracking-wider text-orange-900 mb-2">
                                    Essay 0{i + 1} · HackerNoon Archive
                                </div>
                                <h2 className="text-xl sm:text-2xl font-grotesk font-bold text-zinc-950 mb-3">{article.title}</h2>
                                <p className="text-zinc-900 mb-4 leading-relaxed">{article.description}</p>
                                <div className="rounded-xl bg-white border border-orange-200 p-4 mb-4">
                                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-600 mb-1">
                                        Field Takeaway
                                    </div>
                                    <p className="text-sm text-zinc-900 leading-relaxed">{article.takeaway}</p>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                                    <div className="flex flex-wrap gap-2">
                                        {article.topics.map(topic => (
                                            <span key={topic} className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-xs font-bold text-zinc-900 font-mono">{topic}</span>
                                        ))}
                                    </div>
                                    <Link href={article.internalLink.href} className="text-xs font-mono font-bold text-orange-900 hover:underline">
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
                                <Link href="/tools/pdi" className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">&rarr; Product Debt Index (PDI)</Link>
                                <Link href="/tools/aueb" className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">&rarr; AI Unit Economics Baseline (AUEB)</Link>
                                <Link href="/tools/agent-router" className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">&rarr; Agentic Router FinOps Emulator</Link>
                                <Link href="/tools/scoring" className="block text-sm font-semibold text-zinc-900 hover:text-cyan-900 transition-colors">&rarr; AI Scoring Engine</Link>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-orange-500/30 bg-orange-50/50 p-8">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-3">Apply These Frameworks to Your Stack</h2>
                        <p className="text-zinc-900 mb-6 leading-relaxed">
                            From AI agent token budgets to Series B technical debt quantification, book a fixed-scope working session to audit your real numbers.
                        </p>
                        <Link href="/schedule?source=recap-hackernoon" className="inline-block px-7 py-4 rounded-lg bg-zinc-950 text-white font-semibold hover:bg-zinc-800 transition-colors">
                            Book Working Session &rarr;
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
