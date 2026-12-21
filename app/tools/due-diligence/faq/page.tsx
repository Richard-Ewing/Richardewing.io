import type { Metadata } from 'next';
import Link from 'next/link';
import AdvisoryCTA from '@/components/AdvisoryCTA';

export const metadata: Metadata = {
    title: 'Technical Due Diligence FAQ',
    description: 'Details on the 3-week forensic R&D capital audit process, required access, and board deliverable formats. Frequently asked diligence questions answered.',
    keywords: ['technical due diligence', 'M&A audit', 'AI architecture validation', 'CTO due diligence', 'technical audit'],
    alternates: { canonical: 'https://www.richardewing.io/tools/due-diligence/faq' },
    openGraph: { title: 'Technical Due Diligence FAQ', description: 'Frequently asked questions about Technical Due Diligence.', url: 'https://www.richardewing.io/tools/due-diligence/faq', type: 'article' },
};

const faqs = [
    { q: 'What does the 3-week forensic technical due diligence audit cover?', a: 'The audit inspects codebase maintainability, cloud and LLM infrastructure unit economics, engineering team concentration, CI/CD release risk, security boundaries, and R&D capitalization accuracy. Every finding is translated into dollar-denominated Day-100 stabilization CapEx and purchase price adjustments.', color: 'cyan' },
    { q: 'How is this different from a traditional Big 4 or generalist IT diligence checklist?', a: 'Traditional checklists verify software licenses and SOC 2 PDFs while missing negative-margin AI wrappers, unverified AI-generated code debt, and hidden maintenance backlogs. A Product Economist audit inspects actual code churn, inference billing curves, and engineering capacity ratios before you sign an LOI.', color: 'violet' },
    { q: 'What repository and billing access is required from the target company?', a: 'We require read-only access to the primary Git repositories, cloud billing exports (AWS, GCP, or Azure), LLM API usage logs, issue tracker velocity history, and engineering payroll allocation schedules. Zero production write access or customer PII exports are needed.', color: 'emerald' },
    { q: 'How do you price AI margin and inference liability in an M&A deal?', a: 'We separate fixed SaaS hosting costs from variable per-request inference, retry overhead, and human verification labor. If a target sells flat-rate seats on top of uncapped frontier model calls, we calculate exact gross margin decay at 2x and 5x customer adoption so the Investment Committee can adjust the valuation multiple.', color: 'amber' },
    { q: 'What deliverables does the Investment Committee receive?', a: 'You receive a written Executive Risk Memorandum, a dollar-quantified Product Debt Index (PDI) and Day-100 CapEx remediation schedule, an AI unit economics stress-test workbook, and a live briefing with your Deal Team, Operating Partners, and acquirer CFO.', color: 'rose' },
    { q: 'Can this audit evaluate IRS Section 174 R&D tax exposure before close?', a: 'Yes. We reconcile Git commit history and sprint ticket tags against historical financial statements to flag misclassified maintenance OpEx versus capitalizable software development, preventing unexpected post-close cash tax liabilities.', color: 'cyan' },
    { q: 'When in the deal process should PE and CorpDev teams engage?', a: 'Run the free PE Software and AI Due Diligence Audit calculator during initial CIM review, then commission a full forensic audit during confirmatory diligence (typically 3 to 4 weeks before signing or close) when data room access opens.', color: 'violet' },
    { q: 'Is the online Technical Due Diligence Audit calculator free to run?', a: 'Yes. The online diagnostic at /tools/due-diligence is completely free with no account required and gives you an immediate pre-LOI valuation adjustment estimate.', color: 'emerald' },
];

const colorStyles: Record<string, string> = {
    cyan: 'border-cyan-500/20 bg-cyan-500/5', violet: 'border-violet-500/20 bg-violet-500/5',
    emerald: 'border-emerald-500/20 bg-emerald-500/5', amber: 'border-amber-500/20 bg-amber-500/5',
    rose: 'border-rose-500/20 bg-rose-500/5',
};

export default function DueDiligenceFaqPage() {
    const faqSchema = {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    };
    const breadcrumbSchema = {
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.richardewing.io/tools' },
            { '@type': 'ListItem', position: 3, name: 'PE Technical Due Diligence', item: 'https://www.richardewing.io/tools/due-diligence' },
            { '@type': 'ListItem', position: 4, name: 'FAQ', item: 'https://www.richardewing.io/tools/due-diligence/faq' },
        ],
    };

    return (
        <main className="pt-20">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <div className="page-container">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6 flex items-center gap-2 text-xs font-bold font-medium font-mono text-zinc-950 font-bold uppercase tracking-widest">
                        <Link href="/tools" className="hover:text-cyan-900 font-extrabold font-semibold">Tools</Link><span>/</span>
                        <Link href="/tools/due-diligence" className="hover:text-cyan-900 font-extrabold font-semibold">Technical Due Diligence</Link><span>/</span>
                        <span className="text-cyan-900 font-extrabold font-semibold font-bold">FAQ</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-grotesk font-bold text-zinc-950 mb-6">
                        Technical Due Diligence{' '}<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">FAQ</span>
                    </h1>
                    <p className="text-lg text-zinc-900 mb-12 max-w-2xl">Direct answers for Private Equity Operating Partners, CorpDev Directors, and CFOs pricing software debt and AI margin risk before close.</p>
                    <div className="space-y-6 mb-16">
                        {faqs.map((faq, i) => (
                            <div key={i} className={`rounded-2xl border p-8 ${colorStyles[faq.color]}`}>
                                <h2 className="text-xl font-grotesk font-bold text-zinc-950 mb-4">{faq.q}</h2>
                                <p className="text-zinc-950 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 mb-16">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950 mb-4">Run the PE Technical Due Diligence Audit</h2>
                        <p className="text-zinc-950 mb-6">Estimate Day-100 stabilization CapEx and valuation impairment in under 5 minutes. No account required.</p>
                        <Link href="/tools/due-diligence" className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold font-bold hover:opacity-90 transition-opacity">Launch Due Diligence Audit &rarr;</Link>
                    </div>
                </div>
            
                    <AdvisoryCTA variant="tool-result" />
                </div>
        </main>
    );
}
