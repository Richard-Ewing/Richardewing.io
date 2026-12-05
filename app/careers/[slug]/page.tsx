import React from 'react';
import { permanentRedirect } from 'next/navigation';
import { CAREER_PATHS } from '../../lib/career-paths';
import { tracks } from '../../lib/curriculum-tracks-ui';
import { glossaryTerms } from '../../glossary/terms';
import { KEEP_TERMS, CATEGORY_MAP } from '../../glossary/pillarsMapping';
import Link from 'next/link';
import BuyRedirectButton from '@/app/components/client/BuyRedirectButton';
import { ArrowRight, Cpu, Target, Blocks, LockKeyhole, Database, CheckCircle, Diamond, XCircle, TrendingUp, CalendarDays, DollarSign, HelpCircle, PhoneCall } from 'lucide-react';
import { ScrollReveal } from '../../components/magicui/scroll-reveal';
import ShineBorder from '../../components/magicui/shine-border';
import { GlowCard } from '../../components/magicui/glow-card';
import { Metadata } from 'next';

import { clampSeoTitle, formatSeoDescription } from '@/app/lib/seo-metadata';

const iconMap: Record<string, any> = {
    Cpu, Target, Blocks, LockKeyhole, Database, LayoutTemplate: Cpu
};

const CAREER_ACCENT_STYLES: Record<string, { text: string; badge: string; dot: string; iconBg: string; stepBg: string; step90: string }> = {
    sky: { text: 'text-sky-900', badge: 'bg-sky-50 border-sky-200', dot: 'bg-sky-600', iconBg: 'bg-sky-50 border-sky-200', stepBg: 'bg-sky-100 text-sky-900 border-sky-300', step90: 'bg-sky-900 text-white border-sky-900' },
    cyan: { text: 'text-cyan-900', badge: 'bg-cyan-50 border-cyan-200', dot: 'bg-cyan-600', iconBg: 'bg-cyan-50 border-cyan-200', stepBg: 'bg-cyan-100 text-cyan-900 border-cyan-300', step90: 'bg-cyan-900 text-white border-cyan-900' },
    emerald: { text: 'text-emerald-900', badge: 'bg-emerald-50 border-emerald-200', dot: 'bg-emerald-600', iconBg: 'bg-emerald-50 border-emerald-200', stepBg: 'bg-emerald-100 text-emerald-900 border-emerald-300', step90: 'bg-emerald-900 text-white border-emerald-900' },
    violet: { text: 'text-violet-900', badge: 'bg-violet-50 border-violet-200', dot: 'bg-violet-600', iconBg: 'bg-violet-50 border-violet-200', stepBg: 'bg-violet-100 text-violet-900 border-violet-300', step90: 'bg-violet-900 text-white border-violet-900' },
    amber: { text: 'text-amber-900', badge: 'bg-amber-50 border-amber-200', dot: 'bg-amber-600', iconBg: 'bg-amber-50 border-amber-200', stepBg: 'bg-amber-100 text-amber-900 border-amber-300', step90: 'bg-amber-900 text-white border-amber-900' },
    rose: { text: 'text-rose-900', badge: 'bg-rose-50 border-rose-200', dot: 'bg-rose-600', iconBg: 'bg-rose-50 border-rose-200', stepBg: 'bg-rose-100 text-rose-900 border-rose-300', step90: 'bg-rose-900 text-white border-rose-900' },
    indigo: { text: 'text-indigo-900', badge: 'bg-indigo-50 border-indigo-200', dot: 'bg-indigo-600', iconBg: 'bg-indigo-50 border-indigo-200', stepBg: 'bg-indigo-100 text-indigo-900 border-indigo-300', step90: 'bg-indigo-900 text-white border-indigo-900' },
    orange: { text: 'text-orange-900', badge: 'bg-orange-50 border-orange-200', dot: 'bg-orange-600', iconBg: 'bg-orange-50 border-orange-200', stepBg: 'bg-orange-100 text-orange-900 border-orange-300', step90: 'bg-orange-900 text-white border-orange-900' },
    blue: { text: 'text-blue-900', badge: 'bg-blue-50 border-blue-200', dot: 'bg-blue-600', iconBg: 'bg-blue-50 border-blue-200', stepBg: 'bg-blue-100 text-blue-900 border-blue-300', step90: 'bg-blue-900 text-white border-blue-900' },
    teal: { text: 'text-teal-900', badge: 'bg-teal-50 border-teal-200', dot: 'bg-teal-600', iconBg: 'bg-teal-50 border-teal-200', stepBg: 'bg-teal-100 text-teal-900 border-teal-300', step90: 'bg-teal-900 text-white border-teal-900' },
    fuchsia: { text: 'text-fuchsia-900', badge: 'bg-fuchsia-50 border-fuchsia-200', dot: 'bg-fuchsia-600', iconBg: 'bg-fuchsia-50 border-fuchsia-200', stepBg: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-300', step90: 'bg-fuchsia-900 text-white border-fuchsia-900' },
    pink: { text: 'text-pink-900', badge: 'bg-pink-50 border-pink-200', dot: 'bg-pink-600', iconBg: 'bg-pink-50 border-pink-200', stepBg: 'bg-pink-100 text-pink-900 border-pink-300', step90: 'bg-pink-900 text-white border-pink-900' },
    red: { text: 'text-red-900', badge: 'bg-red-50 border-red-200', dot: 'bg-red-600', iconBg: 'bg-red-50 border-red-200', stepBg: 'bg-red-100 text-red-900 border-red-300', step90: 'bg-red-900 text-white border-red-900' },
    purple: { text: 'text-purple-900', badge: 'bg-purple-50 border-purple-200', dot: 'bg-purple-600', iconBg: 'bg-purple-50 border-purple-200', stepBg: 'bg-purple-100 text-purple-900 border-purple-300', step90: 'bg-purple-900 text-white border-purple-900' },
    slate: { text: 'text-slate-900', badge: 'bg-slate-100 border-slate-300', dot: 'bg-slate-600', iconBg: 'bg-slate-100 border-slate-300', stepBg: 'bg-slate-200 text-slate-900 border-slate-400', step90: 'bg-slate-900 text-white border-slate-900' },
    yellow: { text: 'text-yellow-900', badge: 'bg-yellow-50 border-yellow-200', dot: 'bg-yellow-600', iconBg: 'bg-yellow-50 border-yellow-200', stepBg: 'bg-yellow-100 text-yellow-900 border-yellow-300', step90: 'bg-yellow-900 text-white border-yellow-900' },
};

export const dynamicParams = false;

export async function generateStaticParams() {
    return CAREER_PATHS.map((path) => ({
        slug: path.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const resolvedParams = await params;
    const path = CAREER_PATHS.find((p) => p.slug === resolvedParams.slug);

    if (!path) {
        return {
            title: 'Path Not Found',
        };
    }

    const baseTitle = clampSeoTitle(`${path.title} Career Roadmap`, 42);
    const careerFallback = [
        path.description,
        ...(path.manifesto || []),
    ].filter(Boolean).join(' ');
    const metaDesc = formatSeoDescription(path.seoMeta, careerFallback);
    const ogUrl = `https://www.richardewing.io/api/og?title=${encodeURIComponent(path.title)}&category=Career%20Roadmap`;

    return {
        title: baseTitle,
        description: metaDesc,
        keywords: path.seoKeywords,
        alternates: { canonical: `https://www.richardewing.io/careers/${path.slug}` },
        openGraph: {
            title: `${baseTitle} | Richard Ewing`,
            description: metaDesc,
            url: `https://www.richardewing.io/careers/${path.slug}`,
            type: 'article',
            images: [{ url: ogUrl, width: 1200, height: 630 }],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${baseTitle} | Richard Ewing`,
            description: metaDesc,
            images: [ogUrl],
        },
    };
}

export default async function CareerPathPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = await params;
    const pathData = CAREER_PATHS.find((p) => p.slug === resolvedParams.slug) as any;
    if (!pathData) return permanentRedirect('/careers');

    const Icon = iconMap[pathData.iconName] || Cpu;
    const accent = CAREER_ACCENT_STYLES[pathData.color] || CAREER_ACCENT_STYLES.cyan;
    const currentIdx = CAREER_PATHS.findIndex((p) => p.slug === pathData.slug);
    const siblingPaths = [1, 2, 3, 4]
        .map((offset) => CAREER_PATHS[(currentIdx + offset) % CAREER_PATHS.length])
        .filter((p) => p && p.slug !== pathData.slug);

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
            { '@type': 'ListItem', position: 2, name: 'Career Roadmaps', item: 'https://www.richardewing.io/careers' },
            { '@type': 'ListItem', position: 3, name: pathData.title, item: `https://www.richardewing.io/careers/${pathData.slug}` },
        ],
    };

    const resolvedTerms = pathData.glossaryTerms
        .map((slug: string) => glossaryTerms.find((t: any) => t.slug === slug))
        .filter((t: any) => t !== undefined);

    const resolvedTracks = tracks.filter(track => {
        const trackText = (track.title + ' ' + track.subtitle + ' ' + track.description).toLowerCase();
        return pathData.curriculumKeywords.some((kw: string) => trackText.includes(kw.toLowerCase()));
    });

    let jsonLdFAQ = null;
    if (pathData.faqs && pathData.faqs.length > 0) {
        jsonLdFAQ = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": pathData.faqs.map((faq: any) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer
                }
            }))
        };
    }

    return (
        <div className="max-w-7xl w-full relative z-10 mx-auto px-4 pb-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            {jsonLdFAQ && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFAQ) }}
                />
            )}
            
            <div className="mb-6 flex items-center gap-2 text-xs font-mono text-zinc-950 font-bold uppercase tracking-widest pt-8">
                <Link href="/" className="hover:text-zinc-900 transition">Home</Link>
                <span>/</span>
                <Link href="/careers" className="hover:text-zinc-900 transition">2026 Pathfinder</Link>
                <span>/</span>
                <span className={`${accent.text} font-bold`}>{pathData.label}</span>
            </div>

            <ScrollReveal>
                <div className="capsule-container rounded-2xl sm:rounded-[2.5rem] p-8 sm:p-14 mb-16 overflow-hidden relative border border-zinc-400 bg-gradient-to-br from-zinc-50 via-zinc-100 to-zinc-100">
                    <div className="flex flex-wrap items-center gap-3 mb-8 relative z-10">
                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${accent.badge}`}>
                            <div className={`w-2 h-2 ${accent.dot} rounded-full`}></div>
                            <span className={`font-mono text-xs ${accent.text} uppercase tracking-widest font-bold`}>{pathData.manifestoTitle}</span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-6 mb-6 relative z-10">
                        <div className={`w-16 h-16 rounded-2xl flex-shrink-0 flex items-center justify-center border ${accent.iconBg}`}>
                            <Icon className={accent.text} size={32} />
                        </div>
                        <h1 className="text-4xl sm:text-6xl font-black text-zinc-950 tracking-tighter leading-[0.95]">
                            {pathData.title}
                        </h1>
                    </div>
                    
                    <p className="text-xl sm:text-2xl text-zinc-900 font-medium max-w-4xl leading-relaxed relative z-10">
                        {pathData.description}
                    </p>

                    <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 relative z-10">
                        {pathData.marketEconomics && (
                            <div className="md:col-span-5 bg-gradient-to-br from-white to-zinc-50 border border-cyan-500/20 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-[0_0_20px_rgba(6,182,212,0.1)] relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-32 bg-cyan-500/5 blur-[80px] pointer-events-none rounded-full group-hover:bg-cyan-500/10 transition-colors" />
                                <div className="flex items-center gap-3 mb-6 border-b border-zinc-400 pb-4 relative z-10">
                                    <DollarSign className="text-cyan-900 font-extrabold font-semibold flex-shrink-0" size={20} />
                                    <h3 className="text-xs font-bold sm:text-sm font-semibold font-mono uppercase tracking-widest text-zinc-950 font-bold">2026 Market Economics</h3>
                                </div>
                                <div className="space-y-6 relative z-10">
                                    <div>
                                        <div className="text-xs font-bold font-medium text-zinc-950 font-bold font-mono tracking-widest uppercase mb-1">Base Comp (Est)</div>
                                        <div className="text-2xl font-black text-zinc-950 font-grotesk">{pathData.marketEconomics.salary}</div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="h-px bg-cyan-500/30 flex-grow" />
                                        <div className="text-xs font-bold text-cyan-900 font-extrabold font-semibold bg-cyan-500/10 px-2 py-1 rounded border border-cyan-500/20 tracking-widest">{pathData.marketEconomics.growth}</div>
                                    </div>
                                    <div className="pt-2">
                                        <div className="text-xs font-bold font-medium text-zinc-950 font-bold font-mono tracking-widest uppercase mb-2">The Monetization Gap</div>
                                        <div className="text-sm font-semibold text-zinc-900 font-medium italic border-l-2 border-cyan-500/30 pl-3 leading-relaxed">"{pathData.marketEconomics.gap}"</div>
                                    </div>
                                </div>
                                <div className="mt-8 pt-4 border-t border-cyan-500/10">
                                    <p className="text-[9px] text-cyan-900 font-bold font-mono uppercase tracking-widest leading-relaxed">
                                        *Base compensation figures represent aggregate On-Target Earnings (OTE) extrapolated for Tier-1 technology hubs (SF, NYC, London). Actual bandwidths fluctuate based on geographic latency and discrete remote equity negotiations.
                                    </p>
                                </div>
                            </div>
                        )}

                        {pathData.primaryMetrics && (
                            <div className={`${pathData.marketEconomics ? 'md:col-span-7' : 'md:col-span-12'} bg-zinc-50 border border-zinc-400 rounded-2xl p-6 md:p-8 backdrop-blur-xl`}>
                                <div className="flex items-center gap-3 mb-6 border-b border-zinc-400 pb-4">
                                    <TrendingUp className={`${accent.text} flex-shrink-0`} size={20} />
                                    <h3 className="text-xs sm:text-sm font-mono uppercase tracking-widest text-zinc-950 font-bold">Primary Board KPIs</h3>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                    {pathData.primaryMetrics.map((metric: any, i: number) => (
                                        <div key={i} className="border-l-2 border-zinc-400 pl-4 transition-colors">
                                            <div className={`${accent.text} font-bold mb-2 text-sm`}>{metric.name}</div>
                                            <div className="text-xs text-zinc-800 font-medium leading-relaxed">{metric.description}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
                <div className="lg:col-span-7 space-y-16">
                    <ScrollReveal>
                        <h2 className={`text-3xl font-black text-zinc-950 mb-8 border-b border-zinc-400 pb-4 flex items-center gap-4`}>
                            The 2026 Mandate
                        </h2>
                        <div className="space-y-6 text-zinc-950 font-bold leading-relaxed text-lg font-light">
                            {pathData.manifesto.map((paragraph: string, idx: number) => (
                                <p key={idx} className="border-l-2 border-zinc-400 pl-6 py-2 hover:border-zinc-500 transition-colors">
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                    </ScrollReveal>

                    {pathData.first90Days && (
                        <ScrollReveal>
                            <h2 className="text-3xl font-black text-zinc-950 mb-8 border-b border-zinc-400 pb-4 flex items-center gap-4">
                                <CalendarDays className={accent.text} size={28} />
                                Execution Protocol
                            </h2>
                            <p className="text-xs font-bold text-zinc-900 mb-8 font-mono tracking-widest uppercase">The First 90 Days on the job</p>
                            
                            <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-300 before:to-transparent">
                                
                                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${accent.stepBg} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2`}>
                                        <span className="font-mono text-xs font-bold">30</span>
                                    </div>
                                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white border border-zinc-300 p-6 rounded-2xl shadow-xs">
                                        <h4 className="text-zinc-950 font-bold mb-3 text-lg">The Audit</h4>
                                        <p className="text-zinc-800 text-sm font-medium leading-relaxed">{pathData.first90Days.day30}</p>
                                    </div>
                                </div>
                                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${accent.stepBg} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2`}>
                                        <span className="font-mono text-xs font-bold">60</span>
                                    </div>
                                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white border border-zinc-300 p-6 rounded-2xl shadow-xs">
                                        <h4 className="text-zinc-950 font-bold mb-3 text-lg">The Architecture</h4>
                                        <p className="text-zinc-800 text-sm font-medium leading-relaxed">{pathData.first90Days.day60}</p>
                                    </div>
                                </div>
                                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${accent.step90} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2`}>
                                        <span className="font-mono text-xs font-bold">90</span>
                                    </div>
                                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white border border-zinc-300 p-6 rounded-2xl shadow-xs">
                                        <h4 className="text-zinc-950 font-bold mb-3 text-lg">The Execution</h4>
                                        <p className="text-zinc-800 text-sm font-medium leading-relaxed">{pathData.first90Days.day90}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="mt-12 bg-white border border-cyan-500/30 rounded-2xl p-8 hover:bg-white/5 transition-all text-center">
                                <PhoneCall className="mx-auto text-cyan-900 font-extrabold font-semibold mb-4" size={24} />
                                <h4 className="text-zinc-950 font-bold mb-2">Need a tailored 90-Day Architecture?</h4>
                                <p className="text-zinc-950 font-bold text-sm font-semibold mb-6 max-w-sm mx-auto">Book a 1-on-1 strategy audit to map this protocol directly to your unique enterprise constraints.</p>
                                <Link href="/services" className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500/10 border border-cyan-500/50 text-cyan-900 font-extrabold font-semibold text-xs font-bold font-mono font-bold tracking-widest uppercase rounded-lg hover:bg-cyan-500 hover:text-zinc-900 transition-all">
                                    Book Strategy Audit <ArrowRight size={14} />
                                </Link>
                            </div>
                        </ScrollReveal>
                    )}
                </div>

                <div className="lg:col-span-5 space-y-8">
                    {pathData.interviewAntiPatterns && (
                        <ScrollReveal>
                            <div className="bg-red-50/10 border border-red-500/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-32 bg-red-500/5 blur-[80px] pointer-events-none rounded-full group-hover:bg-red-500/10 transition-colors" />
                                <h3 className="text-xl font-bold text-zinc-950 mb-2 flex items-center gap-3">
                                    <XCircle className="text-red-500 flex-shrink-0" size={24} />
                                    Interview Diagnostics
                                </h3>
                                <p className="text-xs font-bold font-medium text-red-900 font-bold mb-8 font-mono tracking-widest uppercase border-b border-red-500/10 pb-4">
                                    How to fail the executive interview
                                </p>
                                
                                <div className="space-y-5 mb-8">
                                    {pathData.interviewAntiPatterns.map((pattern: string, idx: number) => (
                                        <div key={idx} className="flex gap-4 items-start">
                                            <div className="flex-shrink-0 mt-1.5 p-1 rounded-full bg-red-500/10">
                                                <XCircle className="text-red-900 font-bold" size={12} />
                                            </div>
                                            <p className="text-sm font-semibold text-zinc-900 font-medium font-light leading-relaxed">{pattern}</p>
                                        </div>
                                    ))}
                                </div>

                                <Link href="/tools/audit-interview" className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-900 font-extrabold font-semibold text-xs font-bold font-medium font-bold font-mono tracking-widest uppercase hover:bg-red-500 hover:text-zinc-900 transition-all shadow-[0_0_15px_rgba(239,68,68,0.1)] hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]">
                                    Launch Diagnostic Protocol <ArrowRight size={14} />
                                </Link>
                            </div>
                        </ScrollReveal>
                    )}

                    <ScrollReveal>
                        <div className="bg-white border border-zinc-400 rounded-2xl p-8 shadow-2xl">
                            <h3 className="text-xl font-bold text-zinc-950 mb-2">Required Lexicon</h3>
                            <p className="text-xs font-bold font-medium text-zinc-950 font-bold mb-8 font-mono tracking-widest uppercase border-b border-zinc-400 pb-4">
                                Strategic vocabulary & concepts
                            </p>
                            
                            <div className="space-y-3">
                                {resolvedTerms.map((term: any) => {
                                    const targetHref = KEEP_TERMS.includes(term.slug)
                                        ? `/glossary/${term.slug}`
                                        : `/glossary/pillars/${CATEGORY_MAP[term.category] || 'cloud-infrastructure-finops'}#${term.slug}`;
                                    return (
                                    <Link href={targetHref} key={term.slug} className="block group">
                                        <div className="p-4 rounded-xl bg-white/5 border border-zinc-400 hover:border-white/20 hover:bg-white/10 transition-all">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className={`text-sm font-bold ${accent.text}`}>{term.title}</span>
                                                <ArrowRight size={14} className="text-zinc-950 font-bold group-hover:text-zinc-900 transition-colors" />
                                            </div>
                                            <p className="text-xs font-bold text-zinc-900 font-bold line-clamp-2 mt-2 leading-relaxed">{term.definition}</p>
                                        </div>
                                    </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>

            <ScrollReveal>
                <div className="mb-24 mt-12 bg-white/50 border border-zinc-400 p-8 sm:p-12 rounded-[2.5rem]">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-12 border-b border-zinc-400 pb-8">
                        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-zinc-400 flex items-center justify-center flex-shrink-0">
                            <Diamond className="text-indigo-900 font-extrabold font-semibold" size={32} />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-zinc-950 tracking-tight mb-2">Curriculum Extraction Matrix</h2>
                            <p className="text-zinc-950 font-bold text-sm font-semibold leading-relaxed max-w-2xl">
                                To successfully execute the 90-day protocol and survive the executive interview, you must deeply understand the following engineering architecture modules.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {resolvedTracks.map((track) => (
                            <GlowCard key={track.title} className="p-8 h-full flex flex-col group relative overflow-hidden" glowColor={track.color || 'indigo'}>
                                <div className="inline-block px-2 py-1 mb-4 rounded text-[9px] font-mono font-bold text-zinc-950 font-bold uppercase tracking-widest bg-white/5 border border-zinc-400 self-start group-hover:text-zinc-900 transition-colors">
                                    {track.subtitle}
                                </div>
                                <h3 className="text-xl font-bold text-zinc-950 mb-3 group-hover:text-cyan-900 font-extrabold font-semibold transition-colors">{track.title}</h3>
                                <p className="text-zinc-950 font-bold text-sm font-semibold leading-relaxed mb-8 flex-grow">
                                    {track.description}
                                </p>
                                <div className="mt-auto relative z-10 w-full pt-4 border-t border-zinc-400">
                                    <Link href={track.modules && track.modules.length > 0 ? (track.modules[0].href.startsWith('/vault') ? track.modules[0].href : `/vault${track.modules[0].href}`) : '/vault/curriculum/tracks'} className="flex items-center justify-between w-full p-4 rounded-xl bg-zinc-50 hover:bg-white/10 text-zinc-950 font-bold text-xs font-bold transition-all border border-zinc-400 hover:border-white/20 group/btn">
                                        ACCESS TRACK MODULE 1
                                        <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-hover/btn:bg-white/20 transition-colors">
                                            <ArrowRight size={12} className="text-zinc-900" />
                                        </div>
                                    </Link>
                                </div>
                            </GlowCard>
                        ))}
                    </div>
                </div>
            </ScrollReveal>

            {/* NEW FAQ SECTION */}
            {pathData.faqs && pathData.faqs.length > 0 && (
                <ScrollReveal>
                    <div className="mb-24">
                        <div className="flex items-center gap-3 mb-8">
                            <HelpCircle className="text-zinc-900" size={28} />
                            <h2 className="text-3xl font-grotesk font-bold text-zinc-900">Transition FAQs</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {pathData.faqs.map((faq: any, idx: number) => (
                                <div key={idx} className="bg-white/5 border border-zinc-400 rounded-2xl p-8 hover:bg-white/10 transition-colors">
                                    <h3 className="text-lg font-bold text-zinc-950 mb-4 leading-tight">{faq.question}</h3>
                                    <p className="text-zinc-950 font-bold text-sm font-semibold leading-relaxed">{faq.answer}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </ScrollReveal>
            )}

            {siblingPaths.length > 0 && (
                <section className="mb-16">
                    <div className="flex items-center justify-between gap-4 mb-6">
                        <h2 className="text-2xl font-grotesk font-bold text-zinc-950">Related AI &amp; Product Career Roadmaps</h2>
                        <Link href="/careers" className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-900 hover:underline">
                            View All {CAREER_PATHS.length} Roadmaps &rarr;
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {siblingPaths.map((sib) => (
                            <Link
                                key={sib.slug}
                                href={`/careers/${sib.slug}`}
                                className="block p-5 rounded-2xl bg-white border border-zinc-300 hover:border-zinc-500 transition-colors"
                            >
                                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 mb-1">
                                    {sib.domain}
                                </div>
                                <div className="text-base font-bold text-zinc-950 mb-2">{sib.title}</div>
                                <p className="text-xs text-zinc-700 line-clamp-2 leading-relaxed">{sib.description}</p>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <ScrollReveal>
                <ShineBorder 
                    className="w-full bg-gradient-to-br from-zinc-50 to-zinc-100 !border-0 rounded-3xl p-10 md:p-14 shadow-2xl backdrop-blur-xl flex flex-col items-center text-center mt-12"
                    color={["#10b981", "#3b82f6", "#8b5cf6"]}
                >
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center mb-8 border border-indigo-500/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                        <LockKeyhole className="text-indigo-900 font-extrabold font-semibold" size={32} />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-zinc-950 mb-6 tracking-tighter">Enter The Vault</h2>
                    <p className="text-lg text-zinc-950 font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
                        Are you ready to transition architectures? You require access to all execution playbooks, diagnostics, and ROI calculators to prove your fiduciary capabilities to the board. 
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
                        <BuyRedirectButton href="/api/buy/all_access_pass?source=careers-role" className="w-full sm:w-auto py-5 px-12 bg-white text-black font-black text-sm font-semibold tracking-widest uppercase rounded-xl hover:bg-gray-200 transition-colors shadow-lg shadow-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                            Access Full Execution Architecture
                        </BuyRedirectButton>
                    </div>
                    <p className="mt-6 text-xs font-mono text-zinc-950 font-bold tracking-widest uppercase border border-zinc-400 bg-zinc-50 px-4 py-2 rounded-full inline-block">
                        Lifetime Access to All 29 Curriculum Tracks
                    </p>
                </ShineBorder>
            </ScrollReveal>

        </div>
    );
}
