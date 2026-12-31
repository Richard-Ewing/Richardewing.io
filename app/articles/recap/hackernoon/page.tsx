import type { Metadata } from 'next';
import Link from 'next/link';
import { RESEARCH_CORPUS } from '@/app/lib/research-corpus';
import EcosystemNextStep from '@/components/EcosystemNextStep';

export const metadata: Metadata = {
    title: 'HackerNoon & Mind the Product Archive',
    description: 'Verified publications by Richard Ewing on HackerNoon and Mind the Product covering product P&L scorecards, unit economics, and AI product-market fit.',
    keywords: ['Richard Ewing HackerNoon', 'Richard Ewing Mind the Product', 'product financial metrics', 'AI product management'],
    alternates: { canonical: 'https://www.richardewing.io/articles/recap/hackernoon' },
    openGraph: {
        title: 'Richard Ewing on HackerNoon & Mind the Product',
        description: 'Verified product economics and AI post-mortem essays published on HackerNoon and Mind the Product.',
        url: 'https://www.richardewing.io/articles/recap/hackernoon',
        type: 'website',
    },
};

export default function HackerNoonRecapPage() {
    const articles = RESEARCH_CORPUS.filter(
        (a) => a.publisher === 'HackerNoon' || a.publisher === 'Mind the Product'
    );

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Richard Ewing HackerNoon & Mind the Product Publications',
        author: { '@type': 'Person', name: 'Richard Ewing', url: 'https://www.richardewing.io/about' },
        url: 'https://www.richardewing.io/articles/recap/hackernoon',
        numberOfItems: articles.length,
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Publications', item: 'https://www.richardewing.io/research/publications' },
            { '@type': 'ListItem', position: 3, name: 'HackerNoon & Mind the Product', item: 'https://www.richardewing.io/articles/recap/hackernoon' },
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
                        <span className="text-[var(--forest)] font-extrabold">HackerNoon &amp; Mind the Product</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[var(--ink)] mb-5 leading-tight">
                        Published on <span className="text-[var(--forest)]">HackerNoon &amp; Mind the Product</span>
                    </h1>
                    <p className="text-lg text-zinc-800 mb-6 max-w-3xl leading-relaxed">
                        Verified product leadership and AI product-market fit essays published across HackerNoon and Mind the Product, paired directly with their companion frameworks and interactive financial calculators.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mb-10">
                        <a
                            href="https://hackernoon.com/u/richardewing1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="button button-gold text-xs"
                        >
                            HackerNoon Profile ↗
                        </a>
                        <a
                            href="https://www.mindtheproduct.com/author/richard-ewing/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="button button-outline text-xs"
                        >
                            Mind the Product Profile ↗
                        </a>
                    </div>

                    <div className="space-y-5 mb-14">
                        {articles.map((article) => (
                            <article
                                key={article.id}
                                className="rounded-2xl border border-[var(--line)] bg-[#faf8f2] p-6 sm:p-7 hover:border-[var(--forest)] transition-colors"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--gold)] mb-2">
                                    <span>{article.publisher} · {article.domain}</span>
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
                                        Read Full Essay on {article.publisher} ↗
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

                    <EcosystemNextStep
                        topic="product management financial scorecard career promotion"
                        category="Product Leadership"
                        sourceSlug="recap-hackernoon"
                    />
                </div>
            </div>
        </main>
    );
}
