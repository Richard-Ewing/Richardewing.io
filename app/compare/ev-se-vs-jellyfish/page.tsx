import type { Metadata } from 'next';
import Link from 'next/link';
import AdvisoryCTA from '@/components/AdvisoryCTA';

export const metadata: Metadata = {
    title: 'EV-SE vs Jellyfish Allocation',
    description: 'Compare Enterprise Value-to-Software Equity with Jellyfish allocation data. Quantify engineering capitalization risk for boards and finance teams.',
    keywords: ['jellyfish alternative', 'engineering metrics tool', 'evergreen ratio', 'engineering sustainability', 'engineering economics vs metrics'],
    alternates: { canonical: 'https://www.richardewing.io/compare/ev-se-vs-jellyfish' },
    openGraph: { title: 'EV-SE vs Jellyfish - Economics vs Metrics', description: 'Jellyfish tracks what engineers did. EV-SE tells you if it matters economically.', url: 'https://www.richardewing.io/compare/ev-se-vs-jellyfish', type: 'article' },
};

const rows = [
    { dimension: 'What It Measures', evse: 'Engineering capital sustainability, valuation multiple drag, and R&D solvency over time', jelly: 'Engineering activity allocation across Jira epics, sprints, and GitHub PR flow' },
    { dimension: 'Primary Output', evse: 'Enterprise Value sensitivity, Technical Insolvency horizon, and capitalization risk score', jelly: 'Allocation pie charts, delivery dashboards, and team velocity comparisons' },
    { dimension: 'Core Question Answered', evse: '"Is our engineering payroll creating durable enterprise value or funding decay?"', jelly: '"What categories of tickets did engineers spend time on last quarter?"' },
    { dimension: 'Primary Buyer & Audience', evse: 'CFOs, CTOs, CEOs, Private Equity operating partners, and Board Audit Committees', jelly: 'VPs of Engineering, Engineering Operations, and Agile delivery managers' },
    { dimension: 'Data & Setup Footprint', evse: 'Zero Jira/Git OAuth needed; 60-second financial baseline in the browser', jelly: 'Multi-week Jira/GitHub integration plus ongoing ticket hygiene discipline' },
    { dimension: 'Annual Cost', evse: 'Free browser diagnostic (optional $2,500 fixed-scope executive audit)', jelly: '$20,000 to $100,000+ annual enterprise SaaS contracts' },
    { dimension: 'Board & Section 174 Fit', evse: 'Translates maintenance drag directly into EBITDA, ARR multiple, and audit defense', jelly: 'Operational dashboards that still require manual finance translation' },
];

const faqs = [
    {
        question: 'Does EV-SE replace Jellyfish for engineering management?',
        answer: 'No. Jellyfish is built to aggregate Jira tickets and GitHub commits so VPs of Engineering can report work-stream allocation. EV-SE sits one layer higher at the balance sheet to evaluate whether that allocation protects enterprise valuation and gross margin.',
    },
    {
        question: 'Why do boards still push back on Jellyfish allocation charts?',
        answer: 'Showing a board that "62% of engineering time went to roadmap work" does not prove those features generated ARR or reduced churn. Worse, if teams misclassify debt workarounds as new features in Jira, allocation charts paint a false picture of R&D health.',
    },
    {
        question: 'When should a company keep Jellyfish and add EV-SE?',
        answer: 'Keep Jellyfish if your engineering org has 100+ developers, disciplined Jira hygiene, and uses automated R&D capitalization exports. Add EV-SE quarterly to stress-test whether your actual maintenance drag and AI build-cost shifts are eroding your exit multiple.',
    },
];

export default function EVSEvsJellyfishPage() {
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
            { '@type': 'ListItem', position: 2, name: 'Compare', item: 'https://www.richardewing.io/compare' },
            { '@type': 'ListItem', position: 3, name: 'EV-SE vs Jellyfish', item: 'https://www.richardewing.io/compare/ev-se-vs-jellyfish' },
        ],
    };

    return (
        <main className="pt-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <div className="page-container">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6 flex items-center gap-2 text-xs font-bold font-mono text-zinc-950 uppercase tracking-widest">
                        <Link href="/compare" className="hover:text-cyan-900 font-extrabold">Compare</Link>
                        <span>/</span>
                        <span className="text-cyan-900 font-extrabold">EV-SE vs Jellyfish</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-grotesk font-bold text-zinc-950 mb-6">
                        EV-SE <span className="text-zinc-600">vs.</span>{' '}
                        <span className="text-teal-800">Jellyfish</span>
                    </h1>
                    <p className="text-lg text-zinc-900 mb-6 max-w-3xl leading-relaxed">
                        Jellyfish tracks what engineers worked on inside Jira and GitHub. EV-SE evaluates <span className="text-zinc-950 font-bold">whether that engineering spend builds or erodes enterprise valuation</span>. Activity dashboards do not equal financial solvency.
                    </p>

                    <div className="rounded-2xl border border-zinc-300 bg-[#FAF8F2] p-6 mb-12">
                        <div className="text-xs font-mono font-bold uppercase tracking-widest text-teal-900 mb-2">
                            Direct Answer
                        </div>
                        <p className="text-sm sm:text-base text-zinc-900 leading-relaxed">
                            Jellyfish measures internal engineering work allocation from Jira and Git telemetry at $20K to $100K+/year, while EV-SE is a free executive valuation model that converts technical debt load and AI commoditization risk into enterprise value dollars for CFOs and boards.
                        </p>
                    </div>

                    <div className="overflow-x-auto mb-14 rounded-2xl border border-zinc-300 bg-white">
                        <table className="w-full border-collapse text-left">
                            <thead>
                                <tr className="border-b border-zinc-300 bg-zinc-50">
                                    <th className="py-4 px-4 text-xs font-bold font-mono text-zinc-950 uppercase tracking-widest">Dimension</th>
                                    <th className="py-4 px-4 text-xs font-bold font-mono text-teal-900 uppercase tracking-widest border-l border-zinc-200">EV-SE</th>
                                    <th className="py-4 px-4 text-xs font-bold font-mono text-zinc-800 uppercase tracking-widest border-l border-zinc-200">Jellyfish</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((row, i) => (
                                    <tr key={i} className="border-b border-zinc-200 last:border-b-0 hover:bg-zinc-50/70">
                                        <td className="py-4 px-4 text-sm font-bold text-zinc-950 align-top">{row.dimension}</td>
                                        <td className="py-4 px-4 text-sm text-zinc-900 border-l border-zinc-200 align-top leading-relaxed bg-teal-50/20">{row.evse}</td>
                                        <td className="py-4 px-4 text-sm text-zinc-700 border-l border-zinc-200 align-top leading-relaxed">{row.jelly}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
                        <div className="rounded-2xl border border-zinc-300 bg-white p-6">
                            <h2 className="text-xl font-grotesk font-bold text-zinc-950 mb-3">When Jellyfish Is the Right Tool</h2>
                            <p className="text-sm text-zinc-800 leading-relaxed mb-3">
                                Keep Jellyfish when you manage 100+ engineers across multiple product lines, maintain disciplined Jira labeling, and need automated quarterly software capitalization reports for ASC 350-40 audits.
                            </p>
                            <p className="text-sm text-zinc-800 leading-relaxed">
                                It solves operational visibility across squads, provided leadership remembers that Jira ticket labels only reflect how engineers categorize work, not whether that work lifts net retention.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-teal-500/30 bg-teal-50/30 p-6">
                            <h2 className="text-xl font-grotesk font-bold text-zinc-950 mb-3">Where EV-SE Closes the Boardroom Gap</h2>
                            <p className="text-sm text-zinc-900 leading-relaxed mb-3">
                                Before a fundraising round, board QBR, or PE diligence review, CFOs need to know how maintenance inflation and falling AI build costs compress the company valuation multiple.
                            </p>
                            <p className="text-sm text-zinc-900 leading-relaxed">
                                EV-SE runs in 60 seconds with zero repository access and pairs cleanly with our <Link href="/tools/pdi" className="underline font-semibold text-teal-900">Product Debt Index (PDI)</Link> and <Link href="/tools/aper" className="underline font-semibold text-teal-900">APER Revenue Per Engineer</Link> models.
                            </p>
                        </div>
                    </section>

                    <section className="mb-14 space-y-4">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950">Frequently Asked Questions</h2>
                        {faqs.map((f, idx) => (
                            <div key={idx} className="rounded-xl border border-zinc-300 bg-zinc-50 p-6">
                                <h3 className="text-base font-bold text-zinc-950 mb-2">{f.question}</h3>
                                <p className="text-sm text-zinc-800 leading-relaxed">{f.answer}</p>
                            </div>
                        ))}
                    </section>

                    <div className="rounded-2xl border border-teal-500/30 bg-teal-500/5 p-8 mb-16">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-4">The Verdict</h2>
                        <p className="text-zinc-950 mb-6 leading-relaxed">
                            <strong>Use Jellyfish for operational tracking; use EV-SE for balance-sheet truth.</strong> Measuring ticket allocation without auditing capital sustainability tells you where hours went, never whether they protected your multiple.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/tools/ev-se" className="inline-block px-7 py-4 rounded-lg bg-teal-800 text-white font-semibold hover:bg-teal-900 transition-colors">
                                Run Free EV-SE Calculator &rarr;
                            </Link>
                            <Link href="/schedule?source=compare-ev-se-vs-jellyfish" className="inline-block px-7 py-4 rounded-lg bg-zinc-950 text-white font-semibold hover:bg-zinc-800 transition-colors">
                                Book R&amp;D Valuation Review &rarr;
                            </Link>
                        </div>
                        <AdvisoryCTA variant="compare" />
                    </div>
                </div>
            </div>
        </main>
    );
}
