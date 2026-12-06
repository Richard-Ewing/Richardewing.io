import type { Metadata } from 'next';
import Link from 'next/link';
import TechnicalInsolvencySimulator from '@/app/components/TechnicalInsolvencySimulator';
import { RESEARCH_CORPUS } from '@/app/lib/research-corpus';
import { ExecutiveDefinitionBlock, FrameworkDiagnosticBridge } from '@/components/seo/FrameworkDiagnosticBridge';

export const metadata: Metadata = {
    title: 'AI Economics & R&D Toolkit for CTOs',
    description: 'Actionable frameworks for engineering executives to defend gross margins, audit R&D yield, and eliminate tech debt. Grounded in empirical code forensics.',
    keywords: ['CTO tools', 'engineering benchmarks', 'technical debt calculator CTO', 'CTO advisory', 'engineering productivity metrics', 'R&D capital efficiency CTO'],
    alternates: { canonical: 'https://www.richardewing.io/for-ctos' },
    openGraph: { title: 'For CTOs: Engineering Economics Toolkit', description: 'Free tools and benchmarks for engineering leaders.', url: 'https://www.richardewing.io/for-ctos', type: 'website' },
    twitter: {
        card: 'summary_large_image',
        title: 'For CTOs: Engineering Economics Toolkit | Richard Ewing',
        description: 'Free tools and benchmarks for engineering leaders.',
        images: ['https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg'],
    },
};

const tools = [
    { name: 'Autonomous Agent Readiness (AARI)', description: 'Audit repository architecture and type strictness before enabling Claude Code or Antigravity.', href: '/tools/aari', icon: '🤖', color: 'cyan' },
    { name: 'Negative-Carry Code Auditor', description: 'Quantify the financial refactor liability and maintenance drag of un-governed vibe coding.', href: '/tools/negative-carry-code-auditor', icon: '⚖️', color: 'rose' },
    { name: 'AI Code Review Bottleneck', description: 'Calculate senior engineer payroll waste and cycle time inflation from synthetic PR floods.', href: '/tools/code-review-bottleneck-calc', icon: '⚡', color: 'teal' },
    { name: 'MCP Security Auditor', description: 'Audit Model Context Protocol connections against OWASP MCP Top 10 and STDIO RCE risks.', href: '/tools/mcp-security-auditor', icon: '🛡️', color: 'rose' },
    { name: 'SLM Break-Even Calculator', description: 'Model the exact monthly query volume where self-hosting quantized SLMs beats frontier model APIs.', href: '/tools/slm-break-even', icon: '💻', color: 'violet' },
    { name: 'Product Debt Index (PDI)', description: 'Calculate your Technical Insolvency Date. Know when maintenance load will exceed capacity.', href: '/tools/pdi', icon: '🔬', color: 'rose' },
    { name: 'APER Calculator', description: 'Measure Annualized Productive Engineering Revenue. Benchmark against industry.', href: '/tools/aper', icon: '📈', color: 'cyan' },
    { name: 'AUEB Calculator', description: 'Model AI Unit Economics. Find the margin collapse point before you ship.', href: '/tools/aueb', icon: '🤖', color: 'violet' },
    { name: 'Audit Interview', description: 'AI-powered engineering assessment. Score candidates across 5 grading levels.', href: '/tools/audit-interview', icon: '🎯', color: 'amber' },
];

const colorMap: Record<string, string> = {
    rose: 'border-rose-500/20 bg-rose-500/5 hover:border-rose-500/40',
    cyan: 'border-cyan-500/20 bg-cyan-500/5 hover:border-cyan-500/40',
    violet: 'border-violet-500/20 bg-violet-500/5 hover:border-violet-500/40',
    emerald: 'border-emerald-500/20 bg-emerald-500/5 hover:border-emerald-500/40',
    amber: 'border-amber-500/20 bg-amber-500/5 hover:border-amber-500/40',
    teal: 'border-teal-500/20 bg-teal-500/5 hover:border-teal-500/40',
};

const frameworks = [
    { name: 'Technical Insolvency Date', description: 'When maintenance load exceeds total engineering capacity', href: '/articles/frameworks/technical-insolvency-date' },
    { name: 'Innovation Tax', description: 'Percentage of R&D spent on maintenance vs. innovation', href: '/articles/frameworks/innovation-tax' },
    { name: 'Cost of Predictivity', description: 'The true variable cost of AI features per prediction', href: '/concepts/cost-of-predictivity' },
    { name: 'EAAP Protocol', description: 'Action Admissibility Protocol for governing AI agents', href: '/glossary/eaap-protocol' },
    { name: 'Orchestration Debt', description: 'The hidden debt of multi-agent AI systems', href: '/glossary/orchestration-debt' },
    { name: 'AI COGS', description: 'Cost of Goods Sold for AI features, the primary margin risk', href: '/glossary/ai-cogs' },
    { name: 'Persistence vs. Authority', description: 'Decoupling execution persistence from state-altering authority', href: '/articles/frameworks/persistence-vs-authority' },
    { name: 'Supervisory Review Queue', description: 'Quantifying the air traffic control tax and synthetic PR triage', href: '/articles/frameworks/supervisory-review-queue' },
    { name: 'Frontier Model Economics', description: 'Sizing tasks between commodity SLMs and $78M-$191M frontier models', href: '/articles/frameworks/frontier-model-economics' },
    { name: 'The Transaction That Succeeds', description: 'The 4 Pillars of Agent Governance for decoupled authorization', href: '/articles/frameworks/the-transaction-that-succeeds' },
    { name: 'Vibe Coding Debt', description: 'Measure the architectural liability and recovery drag of unverified AI code', href: '/articles/frameworks/vibe-coding-debt' },
    { name: 'Shadow Agents', description: 'Detect and govern unsanctioned autonomous AI workflows across enterprise systems', href: '/articles/frameworks/shadow-agents' },
];

export default function ForCTOsPage() {
    const schema = {
        '@context': 'https://schema.org', '@type': 'WebPage',
        name: 'For CTOs: Engineering Economics Toolkit',
        description: 'Free tools and benchmarks for engineering leaders.',
        url: 'https://www.richardewing.io/for-ctos',
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'For CTOs', item: 'https://www.richardewing.io/for-ctos' },
        ],
    };

    return (
        <main className="pt-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <div className="page-container">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <div className="text-xs font-bold font-mono text-rose-500 uppercase tracking-widest mb-4">For CTOs & VPs of Engineering</div>
                        <h1 className="text-4xl sm:text-6xl font-grotesk font-bold text-zinc-950 mb-6">
                            Stop Guessing.<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-violet-400">Start Measuring.</span>
                        </h1>
                        <p className="text-xl text-zinc-900 max-w-2xl mx-auto mb-8">
                            25 free tools + 400+ glossary definitions + proprietary frameworks. Everything a CTO needs to quantify engineering economics and communicate with boards in financial language.
                        </p>

                        {/* Executive Definition (AEO Featured Snippet Block) */}
                        <ExecutiveDefinitionBlock
                            kicker="Executive Definition: AI Economics for CTOs"
                            definition="AI Economics for CTOs is the engineering leadership framework that quantifies technical debt in balance-sheet currency, calculates the Technical Insolvency Date, caps synthetic PR review drag, and enforces deterministic verification gates ahead of probabilistic autonomous agents."
                        />

                        {/* Interactive Insolvency Simulator */}
                        <TechnicalInsolvencySimulator />
                        
                        <div className="flex flex-wrap justify-center gap-4">
                            <Link href="/tools" className="px-8 py-4 rounded-lg bg-gradient-to-r from-rose-500 to-violet-500 text-white font-semibold font-bold hover:opacity-90 transition-opacity">Explore All Tools →</Link>
                            <Link href="/glossary" className="px-8 py-4 rounded-lg border border-zinc-500 text-zinc-950 font-bold hover:bg-white/5 transition-colors">Browse 400+ Definitions →</Link>
                        </div>
                    </div>

                    <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-8">Free Engineering Tools</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
                        {tools.map((tool, i) => (
                            <Link key={i} href={tool.href} className={`rounded-2xl border p-6 transition-colors ${colorMap[tool.color]}`}>
                                <span className="text-2xl mb-3 block">{tool.icon}</span>
                                <h3 className="text-lg font-bold text-zinc-950 mb-2">{tool.name}</h3>
                                <p className="text-sm font-semibold text-zinc-900 font-medium">{tool.description}</p>
                            </Link>
                        ))}
                    </div>

                    <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-8">Proprietary Frameworks</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
                        {frameworks.map((fw, i) => (
                            <Link key={i} href={fw.href} className="flex items-center gap-4 rounded-xl border border-zinc-400 p-5 hover:border-rose-500/30 transition-colors group">
                                <div>
                                    <div className="text-zinc-950 font-bold group-hover:text-rose-400 transition-colors">{fw.name}</div>
                                    <div className="text-sm font-semibold text-zinc-900 font-medium">{fw.description}</div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Engineering Turnaround & Advisory Comparisons */}
                    <div className="mb-16">
                        <span className="text-xs font-mono font-bold text-rose-700 uppercase tracking-widest block mb-1">
                            Executive Turnaround &amp; Firm Comparisons
                        </span>
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-6">
                            Migration, Diligence &amp; Fractional Leadership Comparisons
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <Link href="/advisory/platform-migration-without-freezing-roadmap" className="rounded-2xl border border-zinc-300 bg-white p-5 hover:border-rose-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-rose-700 uppercase tracking-widest block mb-1">Zero-Freeze Architecture</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Platform Migration Without Freezing Roadmap</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Replace aging systems one quarterly slice at a time while sales keeps shipping new customer features.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-rose-700">Price Rewrite Freeze Risk &rarr;</span>
                            </Link>
                            <Link href="/advisory/sell-side-technical-due-diligence" className="rounded-2xl border border-zinc-300 bg-white p-5 hover:border-rose-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-rose-700 uppercase tracking-widest block mb-1">Exit Readiness</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Sell-Side Software Due Diligence</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Fix key-person dependencies, margin leaks, and dead backlog 60 days before buyer auditors open the data room.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-rose-700">Estimate Exit Haircut &rarr;</span>
                            </Link>
                            <Link href="/compare/advisory-vs-traditional-fractional-cto" className="rounded-2xl border border-zinc-300 bg-white p-5 hover:border-rose-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-rose-700 uppercase tracking-widest block mb-1">Capped vs. Hourly</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Richard Ewing vs. Fractional CTOs</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Plot metered hourly engineering retainers against fixed 14-day sprints and capped monthly executive counsel.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-rose-700">Compare Hourly Curves &rarr;</span>
                            </Link>
                            <Link href="/compare/advisory-vs-fortium-partners" className="rounded-2xl border border-zinc-300 bg-white p-5 hover:border-rose-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-rose-700 uppercase tracking-widest block mb-1">Interim Leadership</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Richard Ewing vs. Fortium Partners</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Separate multi-month interim CIO/CTO seat coverage from a fixed 14-day $15,000 margin and backlog reset.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-rose-700">Model Outflow Staircase &rarr;</span>
                            </Link>
                            <Link href="/compare/advisory-vs-svpg" className="rounded-2xl border border-zinc-300 bg-white p-5 hover:border-rose-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-rose-700 uppercase tracking-widest block mb-1">Coaching vs. Turnaround</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Richard Ewing vs. SVPG Coaching</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Know when to hire multi-quarter product craft coaches and when direct backlog surgery must come first.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-rose-700">Run Coaching Fit Check &rarr;</span>
                            </Link>
                            <Link href="/compare/fractional-cpo-vs-vp-product" className="rounded-2xl border border-zinc-300 bg-white p-5 hover:border-rose-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-rose-700 uppercase tracking-widest block mb-1">Executive Hiring Math</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Fractional CPO vs. Full-Time VP Product</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Compare Year-1 recruiting delay and total cash outlay before launching a six-month executive search.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-rose-700">Check Year-1 Hiring Cost &rarr;</span>
                            </Link>
                            <Link href="/advisory/product-operating-model-diagnostic" className="rounded-2xl border border-zinc-300 bg-white p-5 hover:border-rose-400 transition-colors flex flex-col justify-between">
                                <div>
                                    <span className="text-[10px] font-mono font-bold text-rose-700 uppercase tracking-widest block mb-1">Prototype vs. Production</span>
                                    <h3 className="text-base font-bold text-zinc-950 mb-1.5">Product Operating Model Diagnostic</h3>
                                    <p className="text-xs text-zinc-700 leading-relaxed mb-3">Quantify engineering hours trapped in rework and unpriced AI demos before adding headcount or coaches.</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-rose-700">Run Payroll Split Check &rarr;</span>
                            </Link>
                        </div>
                    </div>

                    {/* Engineering Economics & Systems Research */}
                    <div className="mb-16">
                        <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                            <div>
                                <span className="text-xs font-mono font-bold text-cyan-700 uppercase tracking-widest block mb-1">
                                    Primary Source Field Telemetry &bull; CTO Canon
                                </span>
                                <h2 className="text-2xl font-grotesk font-bold text-zinc-950">
                                    Engineering Economics &amp; Systems Research
                                </h2>
                            </div>
                            <Link 
                                href="/research/publications"
                                className="text-xs font-mono font-bold text-cyan-800 hover:text-cyan-900 flex items-center gap-1 uppercase tracking-wider"
                            >
                                Explore Full Corpus ({RESEARCH_CORPUS.length} Works) &rarr;
                            </Link>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {RESEARCH_CORPUS.filter(art => 
                                art.domain === 'Engineering Leadership' || 
                                art.domain === 'Software Economics' || 
                                art.title.includes('Copilot') || 
                                art.title.includes('Code') || 
                                art.title.includes('Debt') ||
                                art.title.includes('Claude')
                            ).slice(0, 4).map((pub) => (
                                <a
                                    key={pub.id}
                                    href={pub.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-5 rounded-2xl border border-zinc-300 bg-white hover:border-cyan-500/40 hover:bg-cyan-50/40 transition flex flex-col justify-between group shadow-xs"
                                >
                                    <div>
                                        <div className="flex items-center justify-between text-[10px] font-mono font-bold mb-2">
                                            <span className="px-2 py-0.5 rounded bg-cyan-100 text-cyan-950 uppercase">{pub.publisher}</span>
                                            <span className="text-zinc-500">{pub.date}</span>
                                        </div>
                                        <h3 className="text-base font-bold text-zinc-950 group-hover:text-cyan-900 transition-colors mb-2 leading-snug">
                                            {pub.title}
                                        </h3>
                                        <p className="text-xs text-zinc-700 leading-relaxed line-clamp-2">
                                            {pub.thesis}
                                        </p>
                                    </div>
                                    <div className="pt-3 mt-3 border-t border-zinc-200 text-[11px] font-mono text-cyan-800 font-bold flex items-center gap-1">
                                        Read Technical Work &rarr;
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Bidirectional Tool & Advisory Bridge */}
                    <FrameworkDiagnosticBridge
                        variant="framework-to-diagnostic"
                        slug="for-ctos"
                        advisorySource="for-ctos"
                        title="Isolate Engineering Drag &amp; Solvency Limits"
                        subtitle="CTO Diagnostic Suite · Empirical Architecture"
                        primaryTool={{
                            name: "Product Debt Index (PDI)",
                            url: "/tools/pdi",
                            badge: "Insolvency Simulator",
                            description: "Calculate the exact quarter when technical debt maintenance consumes 100% of engineering bandwidth and turns R&D spend into maintenance."
                        }}
                    />

                    <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-10 text-center">
                        <h2 className="text-3xl font-grotesk font-bold text-zinc-950 mb-4">Need a Full R&D Audit?</h2>
                        <p className="text-zinc-900 mb-8 max-w-xl mx-auto">Free tools give you directional insight. An R&D Capital Audit gives you the full picture: dollar-denominated debt, insolvency timeline, and a prioritized remediation roadmap.</p>
                        <Link href="/services" className="inline-block px-10 py-5 rounded-lg bg-gradient-to-r from-rose-500 to-violet-500 text-white font-semibold text-lg font-bold hover:opacity-90 transition-opacity">Book R&D Capital Audit →</Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
