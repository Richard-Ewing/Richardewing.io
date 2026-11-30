import { Metadata, ResolvingMetadata } from 'next';
import { permanentRedirect } from 'next/navigation';
import { COMBAT_SEO_MATRIX } from '../../../../lib/combat-seo';
import Link from 'next/link';
import { ArrowLeft, Target, ShieldCheck, Zap, Scale, HelpCircle, Calendar } from 'lucide-react';
import { BorderBeam } from '../../../../components/magicui/border-beam';
import ShineBorder from '../../../../components/magicui/shine-border';
import { Footer } from '../../../../components/footer';
import Navigation from '../../../../components/Navigation';
import { clampSeoTitle, formatSeoDescription } from '@/app/lib/seo-metadata';

function getMatch(toolSlug: string, competitorSlug: string) {
    const tool = COMBAT_SEO_MATRIX.find(t => t.toolSlug === toolSlug);
    if (!tool) return null;
    const competitor = tool.competitors.find(c => c.slug === competitorSlug);
    if (!competitor) return null;
    return { tool, competitor };
}

export async function generateMetadata(
    { params }: { params: Promise<{ toolSlug: string; competitorSlug: string }> },
    parent: ResolvingMetadata
): Promise<Metadata> {
    const resolvedParams = await params;
    const match = getMatch(resolvedParams.toolSlug, resolvedParams.competitorSlug);
    if (!match) return { title: 'Comparison Not Found' };

    const { tool, competitor } = match;
    let rawVsTitle = `${tool.toolName} vs ${competitor.name}`;
    if (rawVsTitle.length > 42) {
        const shortTool = tool.toolName
            .replace(/Intrusion Sandbox/i, 'Sandbox')
            .replace(/Benchmark/i, '')
            .replace(/Calculator/i, '')
            .replace(/Simulator/i, '')
            .replace(/\s+/g, ' ')
            .trim();
        rawVsTitle = `${shortTool} vs ${competitor.name}`;
        if (rawVsTitle.length > 42) {
            const ultraShortTool = shortTool.split(' ').slice(0, 2).join(' ');
            rawVsTitle = `${ultraShortTool} vs ${competitor.name}`;
        }
    }
    const vsCore = clampSeoTitle(rawVsTitle, 42);
    const finalDesc = formatSeoDescription(
        competitor.ourAdvantage,
        `${tool.toolName} vs ${competitor.name}: ${competitor.theirFocus}`
    );
    const ogUrl = `https://www.richardewing.io/api/og?title=${encodeURIComponent(`${tool.toolName} vs ${competitor.name}`)}&category=Platform%20Comparison`;

    return {
        title: vsCore,
        description: finalDesc,
        keywords: [
            `${competitor.name} alternative`,
            `${tool.toolName} vs ${competitor.name}`,
            `${competitor.name} comparison`,
            'AI unit economics',
            'Engineering economics calculator',
        ],
        alternates: {
            canonical: `https://www.richardewing.io/tools/${tool.toolSlug}/vs/${competitor.slug}`,
        },
        openGraph: {
            title: `${vsCore} | Richard Ewing`,
            description: finalDesc,
            url: `https://www.richardewing.io/tools/${tool.toolSlug}/vs/${competitor.slug}`,
            type: 'article',
            images: [{ url: ogUrl, width: 1200, height: 630 }],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${vsCore} | Richard Ewing`,
            description: finalDesc,
            images: [ogUrl],
        },
    };
}

export const dynamicParams = false;

export async function generateStaticParams() {
    return COMBAT_SEO_MATRIX.flatMap((tool) =>
        tool.competitors.map((competitor) => ({
            toolSlug: tool.toolSlug,
            competitorSlug: competitor.slug,
        }))
    );
}

export default async function CombatComparisonPage({ params }: { params: Promise<{ toolSlug: string; competitorSlug: string }> }) {
    const resolvedParams = await params;
    const match = getMatch(resolvedParams.toolSlug, resolvedParams.competitorSlug);

    if (!match) {
        permanentRedirect('/tools');
    }

    const { tool, competitor } = match;
    const resolvedToolHref = tool.toolHref || `/tools/${tool.toolSlug}`;
    const canonicalUrl = `https://www.richardewing.io/tools/${tool.toolSlug}/vs/${competitor.slug}`;

    // Build related comparison mesh: sibling competitors for this tool + top matchups from other tools
    const allMatchups = COMBAT_SEO_MATRIX.flatMap((t) =>
        t.competitors.map((c) => ({
            toolSlug: t.toolSlug,
            toolName: t.toolName,
            compSlug: c.slug,
            compName: c.name,
            href: `/tools/${t.toolSlug}/vs/${c.slug}`,
        }))
    );
    const siblingMatchups = allMatchups.filter(
        (m) => m.toolSlug === tool.toolSlug && m.compSlug !== competitor.slug
    );
    const crossToolMatchups = allMatchups
        .filter((m) => m.toolSlug !== tool.toolSlug)
        .slice(0, Math.max(4, 6 - siblingMatchups.length));
    const relatedMatchups = [...siblingMatchups, ...crossToolMatchups].slice(0, 6);

    const webPageSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${tool.toolName} vs. ${competitor.name}`,
        description: competitor.directAnswer,
        url: canonicalUrl,
        publisher: {
            '@type': 'Person',
            name: 'Richard Ewing',
            url: 'https://www.richardewing.io/about',
        },
        mainEntity: {
            '@type': 'SoftwareApplication',
            name: tool.toolName,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
            },
        },
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Diagnostics & Tools', item: 'https://www.richardewing.io/tools' },
            { '@type': 'ListItem', position: 3, name: tool.toolName, item: `https://www.richardewing.io${resolvedToolHref}` },
            { '@type': 'ListItem', position: 4, name: `vs ${competitor.name}`, item: canonicalUrl },
        ],
    };

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: competitor.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    return (
        <div className="bg-white min-h-screen text-zinc-950 font-sans selection:bg-indigo-500/30">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            <Navigation />

            <main className="max-w-5xl mx-auto px-4 pt-28 mb-28 relative z-10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-zinc-700 uppercase tracking-widest mb-10">
                    <Link href="/tools" className="hover:text-zinc-950 transition-colors">Tools</Link>
                    <span>/</span>
                    <Link href={resolvedToolHref} className="hover:text-zinc-950 transition-colors inline-flex items-center gap-1">
                        <ArrowLeft size={13} /> {tool.toolName}
                    </Link>
                    <span>/</span>
                    <span className="text-indigo-900">vs {competitor.name}</span>
                </div>

                {/* Hero & Standalone AEO Direct Answer */}
                <header className="text-center mb-14">
                    <div className="inline-block bg-zinc-100 border border-zinc-300 text-zinc-900 font-bold px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-widest mb-5">
                        Executive Tool &amp; Economics Comparison
                    </div>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight text-zinc-950">
                        <span className="text-indigo-900">{tool.toolName}</span>{' '}
                        <span className="text-zinc-500 font-serif italic font-normal px-2">vs.</span>{' '}
                        <span>{competitor.name}</span>
                    </h1>
                    <div className="max-w-3xl mx-auto text-left bg-[#FAF8F2] border border-zinc-300 rounded-2xl p-6 shadow-xs">
                        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-indigo-900 mb-2">
                            Direct Answer
                        </div>
                        <p className="text-base sm:text-lg text-zinc-900 leading-relaxed font-medium">
                            {competitor.directAnswer}
                        </p>
                    </div>
                </header>

                {/* Side-by-Side Architecture & Honest Disqualifier */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-white border border-zinc-300 rounded-2xl p-7 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-5 opacity-10">
                            <Target size={96} />
                        </div>
                        <div className="mb-6 relative z-10">
                            <div className="text-xs font-bold font-mono text-zinc-600 uppercase tracking-widest mb-1">
                                Operational Platform
                            </div>
                            <h2 className="text-2xl font-bold text-zinc-950">{competitor.name}</h2>
                        </div>
                        <div className="space-y-5 relative z-10">
                            <div>
                                <h3 className="text-xs font-bold font-mono text-zinc-700 uppercase tracking-widest mb-1.5">
                                    What {competitor.name} Does Well
                                </h3>
                                <p className="text-zinc-800 leading-relaxed text-sm sm:text-base">
                                    {competitor.theirFocus}
                                </p>
                            </div>
                            <div className="bg-rose-50/70 border border-rose-200 p-5 rounded-xl">
                                <h3 className="text-xs font-bold font-mono text-rose-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Target size={14} /> Where It Breaks in Board &amp; CFO Reviews
                                </h3>
                                <p className="text-sm text-zinc-900 leading-relaxed">
                                    {competitor.whereTheyBreak}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border-2 border-indigo-500/30 rounded-2xl p-7 relative overflow-hidden shadow-sm">
                        <BorderBeam size={200} duration={12} delay={9} borderWidth={1.5} colorFrom="#6366f1" colorTo="#22d3ee" />
                        <div className="absolute top-0 right-0 p-5 opacity-10 text-indigo-500">
                            <ShieldCheck size={96} />
                        </div>
                        <div className="mb-6 relative z-10">
                            <div className="text-xs font-bold font-mono text-indigo-900 uppercase tracking-widest mb-1">
                                Free Executive Diagnostic
                            </div>
                            <h2 className="text-2xl font-bold text-zinc-950">{tool.toolName}</h2>
                        </div>
                        <div className="space-y-5 relative z-10">
                            <div>
                                <h3 className="text-xs font-bold font-mono text-zinc-700 uppercase tracking-widest mb-1.5">
                                    Economic &amp; Financial Advantage
                                </h3>
                                <p className="text-zinc-900 leading-relaxed text-sm sm:text-base font-medium">
                                    {competitor.ourAdvantage}
                                </p>
                            </div>
                            <div className="bg-emerald-50/70 border border-emerald-200 p-5 rounded-xl">
                                <h3 className="text-xs font-bold font-mono text-emerald-900 uppercase tracking-widest mb-2 flex items-center gap-2">
                                    <Scale size={14} /> Honest Verdict: When to Keep {competitor.name}
                                </h3>
                                <p className="text-sm text-zinc-900 leading-relaxed">
                                    {competitor.whenToKeepThem}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Concrete Head-to-Head Comparison Matrix */}
                <section className="mb-16">
                    <div className="mb-6">
                        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 mb-2">
                            Head-to-Head Comparison: {tool.toolName} vs. {competitor.name}
                        </h2>
                        <p className="text-sm sm:text-base text-zinc-700">
                            Concrete differences across measurement units, decision owners, setup time, and boardroom utility.
                        </p>
                    </div>
                    <div className="bg-white border border-zinc-300 rounded-2xl overflow-x-auto shadow-xs">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-zinc-50 border-b border-zinc-300">
                                    <th className="p-4 sm:p-5 text-xs font-bold font-mono text-zinc-900 uppercase tracking-wider w-1/4">
                                        Dimension
                                    </th>
                                    <th className="p-4 sm:p-5 text-xs font-bold font-mono text-zinc-900 uppercase tracking-wider w-[37.5%] border-l border-zinc-300">
                                        {competitor.name}
                                    </th>
                                    <th className="p-4 sm:p-5 text-xs font-bold font-mono text-indigo-900 uppercase tracking-wider w-[37.5%] border-l border-zinc-300">
                                        {tool.toolName}
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 text-sm">
                                {competitor.comparisonRows.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-zinc-50/70 transition-colors">
                                        <td className="p-4 sm:p-5 font-bold text-zinc-950 align-top">
                                            {row.dimension}
                                        </td>
                                        <td className="p-4 sm:p-5 text-zinc-700 border-l border-zinc-200 align-top leading-relaxed">
                                            {row.competitor}
                                        </td>
                                        <td className="p-4 sm:p-5 text-zinc-950 font-medium border-l border-zinc-200 align-top leading-relaxed bg-indigo-50/20">
                                            {row.ourTool}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Competitor-Specific Frequently Asked Questions */}
                <section className="mb-16">
                    <div className="flex items-center gap-2 mb-6">
                        <HelpCircle className="w-5 h-5 text-indigo-900" />
                        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950">
                            Frequently Asked Questions
                        </h2>
                    </div>
                    <div className="space-y-4">
                        {competitor.faqs.map((faq, idx) => (
                            <div key={idx} className="bg-zinc-50 border border-zinc-300 rounded-2xl p-6">
                                <h3 className="text-base sm:text-lg font-bold text-zinc-950 mb-2">
                                    {faq.question}
                                </h3>
                                <p className="text-sm sm:text-base text-zinc-800 leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Primary Diagnostic Launch & Advisory Bridge */}
                <section className="bg-[#FAF8F2] border-2 border-zinc-900/15 rounded-3xl p-8 sm:p-10 text-center mb-16">
                    <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 mb-3">
                        Run the {tool.toolName} Benchmark in 60 Seconds
                    </h2>
                    <p className="text-sm sm:text-base text-zinc-700 max-w-2xl mx-auto mb-7">
                        Model your real numbers directly in the browser with zero repository access or vendor sales calls, then bring the scorecard into a 1-on-1 architecture review if you want a fixed-scope remediation sprint.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <ShineBorder className="w-full sm:w-auto p-1 rounded-2xl bg-white border border-zinc-200/20" borderColor="rgba(6,182,212, 0.4)" duration={3}>
                            <Link
                                href={resolvedToolHref}
                                className="w-full sm:w-auto px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-black uppercase tracking-widest text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 rounded-xl"
                            >
                                <Zap size={16} /> Launch Free {tool.toolName}
                            </Link>
                        </ShineBorder>
                        <Link
                            href={`/schedule?source=compare-${tool.toolSlug}-vs-${competitor.slug}`}
                            className="w-full sm:w-auto px-7 py-4 bg-zinc-950 hover:bg-zinc-800 text-white font-bold uppercase tracking-widest text-xs sm:text-sm rounded-xl transition-colors inline-flex items-center justify-center gap-2"
                        >
                            <Calendar size={16} /> Book Scope Review on Cal.com
                        </Link>
                    </div>
                </section>

                {/* Related Platform Comparisons Internal Mesh */}
                <section className="pt-10 border-t border-zinc-300">
                    <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
                        <h2 className="text-xl font-bold text-zinc-950">
                            Related Tool &amp; Platform Comparisons
                        </h2>
                        <Link href="/tools" className="text-xs font-mono font-bold text-indigo-900 hover:underline uppercase tracking-wider">
                            View All Diagnostics &rarr;
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {relatedMatchups.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="p-4 rounded-xl border border-zinc-300 bg-white hover:border-indigo-500/60 hover:bg-zinc-50 transition-colors block"
                            >
                                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-600 mb-1">
                                    {item.toolName}
                                </div>
                                <div className="text-sm font-bold text-zinc-950">
                                    vs. {item.compName} &rarr;
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
