import type { Metadata } from 'next';
import Link from 'next/link';
import AdvisoryCTA from '@/components/AdvisoryCTA';

export const metadata: Metadata = {
    title: 'CleanTech AI Economics & Grid Data Debt',
    description: 'Audit telemetry ingestion pipelines, predictive grid model decay, and hardware-software technical debt in clean energy technology operations.',
    keywords: ['cleantech technical debt', 'clean energy technology', 'carbon accounting systems', 'climate tech engineering', 'cleantech AI economics'],
    alternates: { canonical: 'https://www.richardewing.io/industries/cleantech' },
    openGraph: { title: 'CleanTech AI Economics', description: 'R&D capital challenges in clean energy technology.', url: 'https://www.richardewing.io/industries/cleantech', type: 'article' },
};

const sections = [
    {
        title: 'Energy Grid & ISO Integration Debt',
        description: 'Connecting distributed energy resources (DERs) and battery storage to utility markets requires maintaining bespoke adapters for legacy protocols built between the 1970s and 1990s. Each regional Independent System Operator (ISO) changes settlement formats and telemetry rules on its own calendar.',
        stats: '7 major North American ISOs x distinct telemetry APIs = heavy integration carry',
        color: 'emerald',
    },
    {
        title: 'Scope 3 Carbon Accounting Data Complexity',
        description: 'Auditable GHG Protocol reporting forces software teams to reconcile inconsistent CSVs, utility invoices, and supplier emission factors across hundreds of upstream vendors. When LLMs are bolted onto ingestion pipelines without deterministic schema checks, silent extraction errors trigger audit restatements.',
        stats: 'Scope 3 represents 70% to 90% of enterprise emissions with the highest data cleanup cost',
        color: 'cyan',
    },
    {
        title: 'Multi-Jurisdiction Climate Compliance Drift',
        description: 'CSRD, EU taxonomy updates, California SB 253, and SEC reporting schedules evolve faster than enterprise release cycles. Hardcoding compliance rules directly into application logic turns every regulatory revision into an emergency engineering sprint.',
        stats: '50+ climate reporting rule updates annually across national and state jurisdictions',
        color: 'amber',
    },
    {
        title: 'Distributed IoT & Inverter Telemetry Debt',
        description: 'Solar arrays, EV chargers, and heat-pump fleets stream sub-minute telemetry across tens of thousands of remote edge gateways. Unbounded time-series retention and high-frequency cloud ingestion quietly inflate monthly AWS and GCP bills faster than recurring customer revenue.',
        stats: '10,000+ field devices generating continuous time-series ingestion and firmware carry',
        color: 'rose',
    },
];

const faqs = [
    {
        question: 'Why do cleantech software companies hit high R&D maintenance load so early?',
        answer: 'Cleantech products sit at the intersection of legacy utility protocols, physical edge hardware, and shifting climate regulations. Without isolating ISO connectors and compliance rulebooks behind clean boundaries, maintenance regularly consumes 50%+ of engineering payroll before Series B.',
    },
    {
        question: 'Where does AI inference spend go wrong in carbon accounting platforms?',
        answer: 'Teams often send full multi-page supplier utility PDFs directly to frontier LLM APIs on every re-run instead of using deterministic parsers plus cached smaller models, causing processing COGS per enterprise tenant to triple.',
    },
    {
        question: 'How can a cleantech CFO or CTO audit telemetry and AI margin drag?',
        answer: 'Run the Product Debt Index (PDI) to price ISO integration and firmware maintenance load, then run the AI Unit Economics Baseline (AUEB) and Cloud Repatriation calculator to benchmark time-series storage and inference unit margins.',
    },
];

const colorMap: Record<string, string> = { emerald: 'border-emerald-500/30 bg-emerald-500/5', cyan: 'border-cyan-500/30 bg-cyan-500/5', amber: 'border-amber-500/30 bg-amber-500/5', rose: 'border-rose-500/30 bg-rose-500/5' };
const textMap: Record<string, string> = { emerald: 'text-emerald-900 font-extrabold font-semibold', cyan: 'text-cyan-900 font-extrabold font-semibold', amber: 'text-amber-800 font-extrabold', rose: 'text-rose-800 font-extrabold' };

export default function CleanTechPage() {
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://www.richardewing.io/industries' },
            { '@type': 'ListItem', position: 3, name: 'CleanTech', item: 'https://www.richardewing.io/industries/cleantech' },
        ],
    };

    return (
        <main className="pt-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <div className="page-container">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6 flex items-center gap-2 text-xs font-bold font-mono text-zinc-950 uppercase tracking-widest">
                        <Link href="/industries" className="hover:text-cyan-900 font-extrabold">Industries</Link>
                        <span>/</span>
                        <span className="text-emerald-900 font-extrabold">CleanTech</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-grotesk font-bold text-zinc-950 mb-6">
                        CleanTech{' '}
                        <span className="text-emerald-800">AI Economics</span>
                    </h1>
                    <p className="text-lg text-zinc-900 mb-6 max-w-3xl leading-relaxed">
                        Clean energy and climate software teams operate under three simultaneous drags: 40-year-old utility grid interfaces, messy Scope 3 emissions ingestion, and high-frequency IoT telemetry pipelines that erode SaaS gross margins as device fleets scale.
                    </p>
                    <div className="rounded-2xl border border-zinc-300 bg-[#FAF8F2] p-6 mb-12">
                        <div className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-900 mb-2">
                            Direct Answer
                        </div>
                        <p className="text-sm sm:text-base text-zinc-900 leading-relaxed">
                            Solvent cleantech platforms decouple regulatory rules from core product code, cap per-device telemetry storage COGS, and verify AI document extraction deterministically before audit submission.
                        </p>
                    </div>

                    <div className="space-y-6 mb-14">
                        {sections.map((s, i) => (
                            <div key={i} className={`rounded-2xl border p-8 ${colorMap[s.color]}`}>
                                <h2 className={`text-2xl font-grotesk font-bold mb-3 ${textMap[s.color]}`}>{s.title}</h2>
                                <p className="text-zinc-900 mb-4 leading-relaxed">{s.description}</p>
                                <span className="text-xs font-bold font-mono text-zinc-950 uppercase tracking-widest">{s.stats}</span>
                            </div>
                        ))}
                    </div>

                    <section className="mb-14 rounded-2xl border border-zinc-300 bg-white p-8">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-4">
                            Core Financial Checks for CleanTech CTOs &amp; CFOs
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-800 leading-relaxed">
                            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                                <div className="font-bold text-zinc-950 mb-1">1. Per-Device Telemetry COGS Ceiling</div>
                                Model ingestion, hot storage, and anomaly-model inference per connected inverter or charger before signing multi-year fixed-fee fleet contracts.
                            </div>
                            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                                <div className="font-bold text-zinc-950 mb-1">2. Deterministic Carbon Audit Trails</div>
                                Replace opaque LLM prompt chains with schema-validated extraction and immutable audit logs so external ESG auditors sign off cleanly.
                            </div>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-3 text-xs font-mono font-bold">
                            <Link href="/tools/pdi" className="px-4 py-2 rounded-lg bg-zinc-100 border border-zinc-300 text-zinc-950 hover:bg-zinc-200">
                                Run Product Debt Index (PDI) &rarr;
                            </Link>
                            <Link href="/tools/aueb" className="px-4 py-2 rounded-lg bg-zinc-100 border border-zinc-300 text-zinc-950 hover:bg-zinc-200">
                                Benchmark AI Unit Margins (AUEB) &rarr;
                            </Link>
                            <Link href="/tools/cloud-repatriation" className="px-4 py-2 rounded-lg bg-zinc-100 border border-zinc-300 text-zinc-950 hover:bg-zinc-200">
                                Audit Telemetry Cloud Burn &rarr;
                            </Link>
                        </div>
                    </section>

                    <section className="mb-14 space-y-4">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950">CleanTech Economics FAQ</h2>
                        {faqs.map((f, idx) => (
                            <div key={idx} className="rounded-xl border border-zinc-300 bg-zinc-50 p-6">
                                <h3 className="text-base font-bold text-zinc-950 mb-2">{f.question}</h3>
                                <p className="text-sm text-zinc-800 leading-relaxed">{f.answer}</p>
                            </div>
                        ))}
                    </section>

                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-4">CleanTech R&amp;D Capital Audit</h2>
                        <p className="text-zinc-950 mb-6">Quantify your grid integration debt, Scope 3 data pipelines, and IoT telemetry margins in a fixed-scope review.</p>
                        <Link href="/schedule?source=industry-cleantech" className="inline-block px-8 py-4 rounded-lg bg-emerald-800 text-white font-semibold hover:bg-emerald-900 transition-colors">
                            Book CleanTech Scope Call &rarr;
                        </Link>
                        <AdvisoryCTA variant="industry" />
                    </div>
                </div>
            </div>
        </main>
    );
}
