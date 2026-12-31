'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Calculator, Calendar } from 'lucide-react';
import CheckoutButton from '@/components/client/CheckoutButton';
import BuyRedirectButton from '@/app/components/client/BuyRedirectButton';
import { PRODUCTS } from '@/lib/products';

interface ArticleUpsellProps {
    productId: string;
    headline?: string;
    description?: string;
}

export default function ArticleUpsell({ productId, headline, description }: ArticleUpsellProps) {
    const product = PRODUCTS[productId];
    const [briefingEmail, setBriefingEmail] = useState('');
    const [briefingStatus, setBriefingStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [briefingError, setBriefingError] = useState('');

    const [scopeEmail, setScopeEmail] = useState('');
    const [scopeStatus, setScopeStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [scopeError, setScopeError] = useState('');

    if (!product) return null;

    const displayHeadline = headline || `Run the numbers on your own P&L before your next board meeting.`;
    const displayDescription = description || `Most teams discover their AI margin leak or maintenance drag 6 months too late. Get the 5 Excel/CSV financial models and the 12-slide CFO & Board Defense Deck in the $29 Operating Kit, or book a 60-minute 1-on-1 P&L Teardown ($450).`;

    const isGuide = productId.includes('guide');
    const isHighTicketSprint = product.price >= 250000;
    const label = isGuide ? `Buy Guide - $${product.price / 100}` : `Buy Track - $${product.price / 100}`;
    const icon = isGuide ? 'file' : 'lock';

    const handleBriefingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (briefingStatus === 'sending') return;
        const trimmed = briefingEmail.trim();
        if (!trimmed) return;
        setBriefingStatus('sending');
        setBriefingError('');
        try {
            const res = await fetch('/api/beehiiv', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: trimmed,
                    source: 'article-upsell',
                }),
            });
            const data = await res.json().catch(() => null);
            if (!res.ok || data?.skipped) {
                throw new Error(data?.error || 'Could not subscribe right now. Please try again.');
            }
            setBriefingStatus('sent');
            setBriefingEmail('');
        } catch (err) {
            setBriefingStatus('error');
            setBriefingError(err instanceof Error ? err.message : 'Subscription failed. Please try again.');
        }
    };

    const handleScopeSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (scopeStatus === 'sending') return;
        const trimmed = scopeEmail.trim();
        if (!trimmed) return;
        setScopeStatus('sending');
        setScopeError('');
        try {
            const res = await fetch('/api/lead-capture', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: trimmed,
                    source: 'article-upsell-sprint-scope',
                    message: `Requested 1-Page CFO/PO Sprint Scope Sheet for ${product.name} ($${product.price / 100})`,
                }),
            });
            if (!res.ok) {
                const errData = await res.json().catch(() => null);
                throw new Error(errData?.error || 'Could not log your request. Please try again.');
            }
            setScopeStatus('sent');
            setScopeEmail('');
        } catch (err) {
            setScopeStatus('error');
            setScopeError(err instanceof Error ? err.message : 'Request failed. Please try again.');
        }
    };

    return (
        <div className="my-16 relative">
            <div className="bg-zinc-50 border-2 border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-tr from-amber-50 to-emerald-50/40 -z-10" />

                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-zinc-200">
                    {/* Left: Commercial Operating Kit & Diagnostic Bridge */}
                    <div className="space-y-4 md:pr-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 font-mono text-xs font-bold uppercase tracking-widest">
                            <Calculator className="w-3.5 h-3.5" /> Executive Action Path
                        </div>
                        <h3 className="text-2xl font-grotesk font-bold text-zinc-950 leading-tight">
                            {displayHeadline}
                        </h3>
                        <p className="text-zinc-700 text-sm font-medium leading-relaxed">
                            {displayDescription}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            <BuyRedirectButton
                                href="/api/buy/premium_guide_29?source=article_upsell_29"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-950 text-white font-bold hover:bg-zinc-800 transition-colors text-xs uppercase tracking-wider shadow-sm"
                            >
                                Instant ZIP: $29 Operating Kit <ArrowRight className="w-3.5 h-3.5" />
                            </BuyRedirectButton>
                            <Link
                                href="/toolkit"
                                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-white border border-zinc-300 text-zinc-950 font-bold hover:border-zinc-950 transition-colors text-xs uppercase tracking-wider shadow-xs"
                            >
                                Preview 5 Files
                            </Link>
                            <Link
                                href="/schedule?source=article-upsell-450"
                                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-white border border-zinc-300 text-zinc-950 font-bold hover:border-zinc-950 transition-colors text-xs uppercase tracking-wider shadow-xs"
                            >
                                1-on-1 Teardown ($450)
                            </Link>
                        </div>

                        {briefingStatus === 'sent' ? (
                            <div className="pt-3 border-t border-zinc-200/80 space-y-2.5">
                                <p className="text-xs font-bold text-emerald-950 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 leading-relaxed">
                                    Click the confirmation button in your inbox within 60 seconds so your first briefing delivers (check Promotions or Spam).
                                </p>
                                <div className="flex flex-wrap items-center gap-2">
                                    <a
                                        href="https://mail.google.com/mail/u/0/#search/from%3Arichardewing+OR+beehiiv"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#162e26] text-white text-xs font-bold hover:bg-emerald-900 transition-colors"
                                    >
                                        Open Gmail -&gt;
                                    </a>
                                    <a
                                        href="https://outlook.live.com/mail/0/inbox"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-zinc-300 text-zinc-900 text-xs font-bold hover:border-zinc-900 transition-colors"
                                    >
                                        Open Outlook -&gt;
                                    </a>
                                </div>
                                <Link
                                    href="/schedule?type=15min&source=newsletter-confirm"
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 underline hover:text-emerald-800"
                                >
                                    Want to walk through your numbers live? Book a free 15-min scope check -&gt;
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleBriefingSubmit} className="pt-3 border-t border-zinc-200/80 space-y-2">
                                <div className="flex flex-col sm:flex-row items-center gap-2">
                                    <input
                                        type="email"
                                        name="email"
                                        value={briefingEmail}
                                        onChange={(e) => setBriefingEmail(e.target.value)}
                                        placeholder="Join 1,366+ executives on The AI Economist..."
                                        required
                                        disabled={briefingStatus === 'sending'}
                                        className="w-full px-3.5 py-2 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium text-xs text-zinc-900 placeholder:text-zinc-500"
                                    />
                                    <button
                                        type="submit"
                                        disabled={briefingStatus === 'sending'}
                                        className="w-full sm:w-auto px-4 py-2 rounded-lg bg-zinc-100 border border-zinc-300 text-zinc-900 font-bold hover:bg-zinc-200 transition-colors text-xs whitespace-nowrap cursor-pointer disabled:opacity-60"
                                    >
                                        {briefingStatus === 'sending' ? 'Joining...' : 'Free Briefings'}
                                    </button>
                                </div>
                                {briefingStatus === 'error' && briefingError && (
                                    <p className="text-xs font-medium text-red-700">{briefingError}</p>
                                )}
                            </form>
                        )}
                    </div>

                    {/* Right: Paid Curriculum / Advisory */}
                    <div className="md:pl-8 pt-8 md:pt-0 flex flex-col justify-center space-y-4">
                        <div className="text-xs font-bold text-zinc-800 uppercase tracking-widest flex items-center gap-2 mb-1">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" /> Deep Implementation
                        </div>
                        <div className="text-zinc-950 font-bold text-xl font-grotesk">
                            {product.name}
                        </div>
                        <p className="text-zinc-600 text-sm font-medium leading-relaxed mb-2">
                            Download the complete {isGuide ? 'guide' : 'track'} with working financial spreadsheets, governance checklists, and board defense templates, or retain a 2-week Turnaround Sprint ($2,500).
                        </p>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            <CheckoutButton
                                productId={productId}
                                label={label}
                                icon={icon}
                                variant="primary"
                                source="article-upsell"
                            />
                            <Link
                                href="/reality-check"
                                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100 font-mono text-xs font-bold transition-colors whitespace-nowrap"
                            >
                                Run Reality Check ↗
                            </Link>
                        </div>

                        {isHighTicketSprint && (
                            <div className="pt-3 border-t border-zinc-200/80 space-y-3">
                                <Link
                                    href="/schedule?type=15min&source=article-upsell"
                                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1f3b2c] text-white font-bold hover:bg-[#162e26] transition-colors text-xs uppercase tracking-wider shadow-xs"
                                >
                                    <Calendar className="w-3.5 h-3.5" /> Book Free 15-Min Scope Check ↗
                                </Link>

                                {scopeStatus === 'sent' ? (
                                    <p className="text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                                        Sent. Richard will reply with the 1-page sprint scope and PO sheet.
                                    </p>
                                ) : (
                                    <form onSubmit={handleScopeSubmit} className="space-y-1.5">
                                        <div className="text-[11px] font-bold text-zinc-700">
                                            Need CFO or PO approval first? Get the 1-page sprint scope sheet:
                                        </div>
                                        <div className="flex flex-col sm:flex-row items-center gap-2">
                                            <input
                                                type="email"
                                                name="scopeEmail"
                                                value={scopeEmail}
                                                onChange={(e) => setScopeEmail(e.target.value)}
                                                placeholder="Work email for 1-page PO scope..."
                                                required
                                                disabled={scopeStatus === 'sending'}
                                                className="w-full px-3 py-2 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 font-medium text-xs text-zinc-900 placeholder:text-zinc-500"
                                            />
                                            <button
                                                type="submit"
                                                disabled={scopeStatus === 'sending'}
                                                className="w-full sm:w-auto px-3.5 py-2 rounded-lg bg-zinc-900 text-white font-bold hover:bg-zinc-800 transition-colors text-xs whitespace-nowrap cursor-pointer disabled:opacity-60"
                                            >
                                                {scopeStatus === 'sending' ? 'Sending...' : 'Send Scope'}
                                            </button>
                                        </div>
                                        {scopeStatus === 'error' && scopeError && (
                                            <p className="text-xs font-medium text-red-700">{scopeError}</p>
                                        )}
                                    </form>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
