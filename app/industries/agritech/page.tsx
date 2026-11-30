import type { Metadata } from 'next';
import Link from 'next/link';
import AdvisoryCTA from '@/components/AdvisoryCTA';

export const metadata: Metadata = {
    title: 'Agritech AI Economics & IoT Data Debt',
    description: 'Audit R&D capital, sensor telemetry pipelines, and agricultural IoT data debt across commercial precision farming systems and agritech platforms.',
    keywords: ['agritech technical debt', 'agriculture technology', 'precision farming AI', 'IoT agriculture', 'agritech engineering economics'],
    alternates: { canonical: 'https://www.richardewing.io/industries/agritech' },
    openGraph: { title: 'AgriTech AI Economics', description: 'R&D capital challenges in agriculture technology.', url: 'https://www.richardewing.io/industries/agritech', type: 'article' },
};

const sections = [
    {
        title: 'Precision Agriculture AI Economics',
        description: 'Computer vision models for crop disease detection, yield prediction, and weed identification require regional labeled field datasets that drift every growing season as weather, soil chemistry, and hybrid seeds shift. Teams routinely underestimate annual relabeling and edge-model retraining OpEx by 3x to 5x.',
        stats: 'Training data carry: millions of labeled field images per crop type and climate zone',
        color: 'emerald',
    },
    {
        title: 'IoT Sensor Infrastructure Debt',
        description: 'Thousands of soil moisture, irrigation, and telemetry sensors deployed across rural acreage require over-the-air firmware rollouts, intermittent-connectivity buffering, and field battery swaps. Legacy firmware versions quickly splinter engineering capacity into permanent support queues.',
        stats: 'Device lifespan: 2 to 5 years with constant field replacement and firmware drift',
        color: 'amber',
    },
    {
        title: 'Satellite & Drone Imagery Processing COGS',
        description: 'Ingesting multi-spectral satellite passes and drone orthomosaics creates heavy cloud storage, egress, and GPU batch-inference bills that spike seasonally during planting and harvest windows. Without tiered retention and batch scheduling, cloud COGS eats subscription gross margins.',
        stats: 'Storage + compute burn: $10K to $50K per enterprise customer per growing season',
        color: 'cyan',
    },
    {
        title: 'Multi-Tier Supply Chain Traceability',
        description: 'Farm-to-processor traceability demands brittle data pipelines across growers, co-ops, cold-chain carriers, and food retailers to satisfy FSMA 204 and export compliance audits. Every bespoke EDI or ERP connector adds permanent maintenance drag to the core roadmap.',
        stats: 'Average agritech supply chain: 5 to 8 external ERP and carrier integration points',
        color: 'rose',
    },
];

const faqs = [
    {
        question: 'Why do agritech AI gross margins collapse during peak growing seasons?',
        answer: 'Seasonal satellite imagery ingestion, drone computer vision inference, and high-frequency telemetry writes spike cloud compute 4x to 8x between April and October while software subscriptions remain billed flat annually. Without seasonal capacity tiering and per-acre COGS attribution, variable compute wipes out gross margin.',
    },
    {
        question: 'How does IoT firmware fragmentation affect agritech R&D budgets?',
        answer: 'Supporting four or more hardware generations across rural cellular networks traps senior firmware and backend engineers in backward-compatibility patches. Once maintenance load exceeds 45% of sprint capacity, new agronomy feature delivery stalls.',
    },
    {
        question: 'Which financial diagnostics should an agritech CTO or CFO run first?',
        answer: 'Start with the Product Debt Index (PDI) to price firmware and integration maintenance drag, followed by the AI Unit Economics Baseline (AUEB) to isolate per-acre imagery and inference COGS against annual contract value.',
    },
];

const colorMap: Record<string, string> = { emerald: 'border-emerald-500/30 bg-emerald-500/5', amber: 'border-amber-500/30 bg-amber-500/5', cyan: 'border-cyan-500/30 bg-cyan-500/5', rose: 'border-rose-500/30 bg-rose-500/5' };
const textMap: Record<string, string> = { emerald: 'text-emerald-900 font-extrabold font-semibold', amber: 'text-amber-800 font-extrabold', cyan: 'text-cyan-900 font-extrabold font-semibold', rose: 'text-rose-800 font-extrabold' };

export default function AgriTechPage() {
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
            { '@type': 'ListItem', position: 3, name: 'AgriTech', item: 'https://www.richardewing.io/industries/agritech' },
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
                        <span className="text-emerald-900 font-extrabold">AgriTech</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-grotesk font-bold text-zinc-950 mb-6">
                        AgriTech{' '}
                        <span className="text-emerald-800">AI Economics</span>
                    </h1>
                    <p className="text-lg text-zinc-900 mb-6 max-w-3xl leading-relaxed">
                        Agriculture technology companies carry an unusual R&amp;D cost profile: seasonal computer vision drift across crop cycles, thousands of field IoT sensors running over spotty rural links, and multi-terabyte imagery pipelines billed against thin per-acre SaaS pricing.
                    </p>
                    <div className="rounded-2xl border border-zinc-300 bg-[#FAF8F2] p-6 mb-12">
                        <div className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-900 mb-2">
                            Direct Answer
                        </div>
                        <p className="text-sm sm:text-base text-zinc-900 leading-relaxed">
                            Profitable agritech platforms separate hardware telemetry carry, seasonal imagery compute, and supply-chain integration debt onto explicit per-acre unit P&amp;Ls before scaling precision AI models across new crop regions.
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
                            Where Agritech R&amp;D Budgets Leak Most
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-zinc-800 leading-relaxed">
                            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                                <div className="font-bold text-zinc-950 mb-1">1. Unpriced Per-Acre Imagery Egress</div>
                                Storing full-resolution multi-spectral rasters in hot cloud tiers year-round drains 25% to 40% of gross margin during off-season winter months.
                            </div>
                            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                                <div className="font-bold text-zinc-950 mb-1">2. Bespoke Co-Op &amp; Distributor Connectors</div>
                                One-off data bridges built to close enterprise grower deals quietly consume 30%+ of backend sprint capacity within 18 months.
                            </div>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-3 text-xs font-mono font-bold">
                            <Link href="/tools/pdi" className="px-4 py-2 rounded-lg bg-zinc-100 border border-zinc-300 text-zinc-950 hover:bg-zinc-200">
                                Run Product Debt Index (PDI) &rarr;
                            </Link>
                            <Link href="/tools/aueb" className="px-4 py-2 rounded-lg bg-zinc-100 border border-zinc-300 text-zinc-950 hover:bg-zinc-200">
                                Model Per-Acre AI COGS (AUEB) &rarr;
                            </Link>
                            <Link href="/tools/cloud-repatriation" className="px-4 py-2 rounded-lg bg-zinc-100 border border-zinc-300 text-zinc-950 hover:bg-zinc-200">
                                Audit Imagery Cloud Egress &rarr;
                            </Link>
                        </div>
                    </section>

                    <section className="mb-14 space-y-4">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950">AgriTech Economics FAQ</h2>
                        {faqs.map((f, idx) => (
                            <div key={idx} className="rounded-xl border border-zinc-300 bg-zinc-50 p-6">
                                <h3 className="text-base font-bold text-zinc-950 mb-2">{f.question}</h3>
                                <p className="text-sm text-zinc-800 leading-relaxed">{f.answer}</p>
                            </div>
                        ))}
                    </section>

                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-4">AgriTech R&amp;D Capital Audit</h2>
                        <p className="text-zinc-950 mb-6">Quantify your precision agriculture AI costs, IoT infrastructure debt, and seasonal satellite processing economics in a fixed-scope sprint.</p>
                        <Link href="/schedule?source=industry-agritech" className="inline-block px-8 py-4 rounded-lg bg-emerald-800 text-white font-semibold hover:bg-emerald-900 transition-colors">
                            Book AgriTech Scope Call &rarr;
                        </Link>
                        <AdvisoryCTA variant="industry" />
                    </div>
                </div>
            </div>
        </main>
    );
}
