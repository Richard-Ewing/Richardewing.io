import type { Metadata } from 'next';
import Link from 'next/link';
import { RESEARCH_CORPUS } from '@/app/lib/research-corpus';
import EcosystemNextStep from '@/components/EcosystemNextStep';

export const metadata: Metadata = {
    title: 'CIO.com Published Articles Archive',
    description: 'Read all 11 published CIO.com columns by Richard Ewing on AI cloud bills, agent governance risk, R&D capital audits, and SaaS unit economics.',
    keywords: ['Richard Ewing CIO.com', 'CIO articles technical debt', 'AI cloud bill audit', 'R&D capital efficiency CIO', 'AI economist CIO.com'],
    alternates: { canonical: 'https://www.richardewing.io/articles/recap/cio-com' },
    openGraph: {
        title: 'Richard Ewing on CIO.com | Complete Archive',
        description: 'All 11 published CIO.com columns by Richard Ewing covering AI cloud bills, enterprise agent governance, and R&D capital allocation.',
        url: 'https://www.richardewing.io/articles/recap/cio-com',
        type: 'website',
    },
};

const relatedGlossary = [
    { label: 'Variable Compute Cost', href: '/glossary/variable-compute-cost' },
    { label: 'Excess Capability', href: '/glossary/excess-capability' },
    { label: 'Feature-Level FinOps', href: '/glossary/feature-level-finops' },
    { label: 'Innovation Tax', href: '/glossary/innovation-tax' },
    { label: 'AI COGS', href: '/glossary/ai-cogs' },
    { label: 'The Transaction That Succeeds', href: '/glossary/the-transaction-that-succeeds' },
];

export default function CIORecapPage() {
    const cioArticles = RESEARCH_CORPUS.filter((a) => a.publisher === 'CIO.com');

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Richard Ewing CIO.com Articles Archive',
        author: { '@type': 'Person', name: 'Richard Ewing', url: 'https://www.richardewing.io/about' },
        publisher: { '@type': 'Organization', name: 'CIO.com' },
        url: 'https://www.richardewing.io/articles/recap/cio-com',
        numberOfItems: cioArticles.length,
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Publications', item: 'https://www.richardewing.io/research/publications' },
            { '@type': 'ListItem', position: 3, name: 'CIO.com', item: 'https://www.richardewing.io/articles/recap/cio-com' },
        ],
    };

    return (
        <main className="pt-20 pb-20 bg-[var(--paper,#f4f1e9)]">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <div className="page-container">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-6 flex items-center gap-2 text-xs font-bold font-mono text-zinc-700 uppercase tracking-widest">
                        <Link href="/research/publications" className="hover:text-[var(--forest)]">Publications</Link>
                        <span>/</span>
                        <span className="text-[var(--forest)] font-extrabold">CIO.com ({cioArticles.length})</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[var(--ink)] mb-5 leading-tight">
                        Published on <span className="text-[var(--forest)]">CIO.com</span>
                    </h1>
                    <p className="text-lg text-zinc-800 mb-4 max-w-3xl leading-relaxed">
                        All {cioArticles.length} published opinion columns by Richard Ewing on CIO.com covering AI cloud bill audits, embedded enterprise agent risk, Bedrock vs. Vertex infrastructure traps, and CFO-aligned R&amp;D capital governance.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mb-10">
                        <a
                            href="https://www.cio.com/profile/richard-ewing/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="button button-gold text-xs"
                        >
                            Official CIO.com Contributor Profile ↗
                        </a>
                        <Link href="/articles/recap/built-in" className="button button-outline text-xs">
                            View Built In Archive &rarr;
                        </Link>
                    </div>

                    <div className="space-y-5 mb-14">
                        {cioArticles.map((article, i) => (
                            <article
                                key={article.id}
                                className="rounded-2xl border border-[var(--line)] bg-[#faf8f2] p-6 sm:p-7 hover:border-[var(--forest)] transition-colors"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--gold)] mb-2">
                                    <span>CIO.com #{String(i + 1).padStart(2, '0')} · {article.domain}</span>
                                    {article.date && <span className="text-zinc-600">{article.date}</span>}
                                </div>
                                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[var(--ink)] mb-3 leading-snug">
                                    <a href={article.url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--forest)] hover:underline">
                                        {article.title}
                                    </a>
                                </h2>
                                <p className="text-sm text-zinc-800 mb-5 leading-relaxed">{article.thesis}</p>
                                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--line)] text-xs font-mono font-bold">
                                    <a
                                        href={article.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[var(--forest)] hover:underline"
                                    >
                                        Read Full Column on CIO.com ↗
                                    </a>
                                    {article.companionHref && (
                                        <Link href={article.companionHref} className="text-[var(--gold)] hover:text-[var(--forest)] hover:underline">
                                            Read Executive Teardown &rarr;
                                        </Link>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                        <div className="rounded-2xl border border-[var(--line)] bg-white p-7">
                            <h2 className="text-xl font-serif font-bold text-[var(--ink)] mb-4">Related Glossary Terms</h2>
                            <div className="space-y-2.5">
                                {relatedGlossary.map((item) => (
                                    <Link key={item.href} href={item.href} className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">
                                        &rarr; {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-2xl border border-[var(--line)] bg-white p-7">
                            <h2 className="text-xl font-serif font-bold text-[var(--ink)] mb-4">Companion Calculators</h2>
                            <div className="space-y-2.5">
                                <Link href="/tools/aueb" className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">&rarr; AI Unit Economics Benchmark (AUEB)</Link>
                                <Link href="/tools/ai-feature-margin" className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">&rarr; AI Feature Margin Calculator</Link>
                                <Link href="/tools/pdi" className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">&rarr; Product Debt Index (PDI)</Link>
                                <Link href="/tools/board-risk-scorecard" className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">&rarr; Board AI Risk Scorecard</Link>
                            </div>
                        </div>
                    </div>

                    <EcosystemNextStep
                        topic="cio ai cloud bill unit economics cfo capital audit"
                        category="AI Economics"
                        sourceSlug="recap-cio-com"
                    />
                </div>
            </div>
        </main>
    );
}
