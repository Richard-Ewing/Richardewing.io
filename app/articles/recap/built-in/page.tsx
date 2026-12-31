import type { Metadata } from 'next';
import Link from 'next/link';
import { RESEARCH_CORPUS } from '@/app/lib/research-corpus';
import EcosystemNextStep from '@/components/EcosystemNextStep';

export const metadata: Metadata = {
    title: 'Built In Published Articles Archive',
    description: 'Read all 17 published articles by Richard Ewing on Built In covering AI agent kill switches, database gates, frontier models, and startup economics.',
    keywords: ['Richard Ewing Built In', 'AI agent security Built In', 'engineering economics articles', 'frontier model economics', 'AI economist Built In'],
    alternates: { canonical: 'https://www.richardewing.io/articles/recap/built-in' },
    openGraph: {
        title: 'Richard Ewing on Built In | Complete Archive',
        description: 'All 17 published articles by Richard Ewing on Built In covering AI agent governance, coding tools, and engineering unit economics.',
        url: 'https://www.richardewing.io/articles/recap/built-in',
        type: 'website',
    },
};

const canonicalGlossaryLinks = [
    { label: 'Deterministic Execution Control', href: '/glossary/deterministic-execution-control' },
    { label: 'Admissibility Allowlist', href: '/glossary/admissibility-allowlist' },
    { label: 'State Integrity Check', href: '/glossary/state-integrity-check' },
    { label: 'Cryptographic Audit Ledger', href: '/glossary/cryptographic-audit-ledger' },
    { label: 'APER (Revenue Per Engineer)', href: '/glossary/aper-metric' },
    { label: 'Engineering Leadership Economics', href: '/glossary/pillars/engineering-leadership' },
];

export default function BuiltInRecapPage() {
    const builtInArticles = RESEARCH_CORPUS.filter((a) => a.publisher === 'Built In');

    const collectionSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Richard Ewing Built In Publications Archive',
        author: { '@type': 'Person', name: 'Richard Ewing', url: 'https://www.richardewing.io/about' },
        publisher: { '@type': 'Organization', name: 'Built In' },
        url: 'https://www.richardewing.io/articles/recap/built-in',
        numberOfItems: builtInArticles.length,
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Publications', item: 'https://www.richardewing.io/research/publications' },
            { '@type': 'ListItem', position: 3, name: 'Built In', item: 'https://www.richardewing.io/articles/recap/built-in' },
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
                        <span className="text-[var(--forest)] font-extrabold">Built In ({builtInArticles.length})</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[var(--ink)] mb-5 leading-tight">
                        Published on <span className="text-[var(--forest)]">Built In</span>
                    </h1>
                    <p className="text-lg text-zinc-800 mb-4 max-w-3xl leading-relaxed">
                        Every live column authored by Richard Ewing as a Built In Expert Contributor ({builtInArticles.length} verified articles). Covers AI agent database security gates, kill switches, frontier model economics, and engineering hiring in the AI coding era.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mb-10">
                        <a
                            href="https://builtin.com/authors/richard-ewing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="button button-gold text-xs"
                        >
                            Official Built In Author Profile ↗
                        </a>
                        <Link href="/articles/recap/cio-com" className="button button-outline text-xs">
                            View CIO.com Archive &rarr;
                        </Link>
                    </div>

                    <div className="space-y-5 mb-14">
                        {builtInArticles.map((article, i) => (
                            <article
                                key={article.id}
                                className="rounded-2xl border border-[var(--line)] bg-[#faf8f2] p-6 sm:p-7 hover:border-[var(--forest)] transition-colors"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--gold)] mb-2">
                                    <span>Built In #{String(i + 1).padStart(2, '0')} · {article.domain}</span>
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
                                        Read Full Article on Built In ↗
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
                                {canonicalGlossaryLinks.map((item) => (
                                    <Link key={item.href} href={item.href} className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">
                                        &rarr; {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-2xl border border-[var(--line)] bg-white p-7">
                            <h2 className="text-xl font-serif font-bold text-[var(--ink)] mb-4">Companion Diagnostic Tools</h2>
                            <div className="space-y-2.5">
                                <Link href="/tools/mcp-security-auditor" className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">&rarr; MCP &amp; Agent Security Auditor</Link>
                                <Link href="/tools/pdi" className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">&rarr; Product Debt Index (PDI)</Link>
                                <Link href="/tools/audit-interview" className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">&rarr; Autonomous Audit Interview</Link>
                                <Link href="/exogram" className="block text-sm font-semibold text-zinc-900 hover:text-[var(--forest)] transition-colors">&rarr; Exogram Runtime Governance</Link>
                            </div>
                        </div>
                    </div>

                    <EcosystemNextStep
                        topic="built-in ai agent security governance coding tools"
                        category="AI Governance"
                        sourceSlug="recap-built-in"
                    />
                </div>
            </div>
        </main>
    );
}
