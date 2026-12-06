'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import FAQItem from '@/app/components/FAQItem';
import ScorecardCheckoutDrawer from '@/app/components/ScorecardCheckoutDrawer';
import { ADVISORY_OFFERS, formatUsd } from '@/app/lib/advisory-offers';

interface FaqEntry {
  q: string;
  a: string;
}

type CategoryFilter = 'all' | 'seat' | 'training' | 'compliance';

interface OptionCard {
  name: string;
  category: Exclude<CategoryFilter, 'all'>;
  categoryLabel: string;
  hireThemWhen: string;
  callMeWhen: string;
  href: string;
}

const OPTION_CARDS: OptionCard[] = [
  {
    name: 'Fortium Partners',
    category: 'seat',
    categoryLabel: 'Interim Seat & Coaching',
    hireThemWhen:
      'Your portfolio company lost its CIO or security lead and needs an interim executive managing daily IT operations.',
    callMeWhen:
      'Your systems stay online, yet customer margins are slipping and payroll is stuck on features nobody buys.',
    href: '/compare/advisory-vs-fortium-partners',
  },
  {
    name: 'Chameleon Collective',
    category: 'seat',
    categoryLabel: 'Interim Seat & Coaching',
    hireThemWhen:
      'You need a fractional marketing leader, brand agency pod, or interim revenue team to rebuild pipeline.',
    callMeWhen:
      'Adding more sales pipeline right now will only pour money into an unprofitable AI pricing tier.',
    href: '/compare/advisory-vs-chameleon-collective',
  },
  {
    name: 'Traditional Fractional CTOs',
    category: 'seat',
    categoryLabel: 'Interim Seat & Coaching',
    hireThemWhen:
      'You need ongoing weekly engineering supervision, cloud hiring interviews, and vendor code reviews on an hourly meter.',
    callMeWhen:
      'You want a capped outcome in two to three weeks without watching hourly invoices climb every Friday.',
    href: '/compare/advisory-vs-traditional-fractional-cto',
  },
  {
    name: 'Fractional Product Managers',
    category: 'seat',
    categoryLabel: 'Interim Seat & Coaching',
    hireThemWhen:
      'Your founders need extra hands writing daily backlog tickets, running sprint standups, and chasing release notes.',
    callMeWhen:
      'You do not need more tickets written; you need unprofitable projects cut before next quarter starts.',
    href: '/compare/advisory-vs-fractional-product-manager',
  },
  {
    name: 'SVPG Product Coaching',
    category: 'training',
    categoryLabel: 'Team Upskilling',
    hireThemWhen:
      'You already have healthy profit margins and want multi-quarter executive coaching to upgrade team discovery habits.',
    callMeWhen:
      'Your board expects direct backlog surgery, pricing resets, and cash proof inside thirty days.',
    href: '/compare/advisory-vs-svpg',
  },
  {
    name: 'Product Institute',
    category: 'training',
    categoryLabel: 'Team Upskilling',
    hireThemWhen:
      'You want structured online courses and multi-month training tracks to build skills across junior product managers.',
    callMeWhen:
      'Taking twelve managers off shipping work for classes will not fix a pricing leak draining cash this month.',
    href: '/compare/advisory-vs-product-institute',
  },
  {
    name: 'Holistic AI',
    category: 'compliance',
    categoryLabel: 'AI Compliance & Audits',
    hireThemWhen:
      'A large global enterprise wants an annual compliance software registry tracking every model across business units.',
    callMeWhen:
      'Your General Counsel and CFO need immediate customer spend ceilings, contract caps, and refund shields without annual license bloat.',
    href: '/compare/advisory-vs-holistic-ai',
  },
  {
    name: 'BABL AI',
    category: 'compliance',
    categoryLabel: 'AI Compliance & Audits',
    hireThemWhen:
      'You operate hiring or regulated scoring software requiring formal statutory bias certification like NYC Local Law 144.',
    callMeWhen:
      'Your immediate exposure is commercial contract drift, runaway usage bills, and unpriced AI support promises.',
    href: '/compare/advisory-vs-babl-ai',
  },
];

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All 8 Options' },
  { id: 'seat', label: 'Interim Seat & Coaching' },
  { id: 'training', label: 'Team Upskilling' },
  { id: 'compliance', label: 'AI Compliance & Audits' },
];

type FixedOfferKey = 'sprint14' | 'sprint21' | 'workshop';

const FIXED_OFFERS: Record<FixedOfferKey, { label: string; fee: number; summary: string }> = {
  sprint14: {
    label: `14-Day Sprint (${formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)})`,
    fee: ADVISORY_OFFERS.SPRINT_14D_USD,
    summary: '14-day margin, pricing, and backlog cut memo',
  },
  sprint21: {
    label: `21-Day Build (${formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)})`,
    fee: ADVISORY_OFFERS.BUILD_SPRINT_21D_USD,
    summary: '21-day build sprint with deal-desk and contract guardrails',
  },
  workshop: {
    label: `Half-Day Workshop (${formatUsd(ADVISORY_OFFERS.INTENSIVE_WORKSHOP_USD)})`,
    fee: ADVISORY_OFFERS.INTENSIVE_WORKSHOP_USD,
    summary: 'Live half-day executive and product leadership alignment',
  },
};

export default function FractionalGovernanceAlternativesClient({ faqs }: { faqs: FaqEntry[] }) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [monthlyQuote, setMonthlyQuote] = useState<number>(14000);
  const [monthsCommit, setMonthsCommit] = useState<number>(6);
  const [selectedOffer, setSelectedOffer] = useState<FixedOfferKey>('sprint21');

  const offer = FIXED_OFFERS[selectedOffer];
  const ongoingTotal = monthlyQuote * monthsCommit;
  const cashPreserved = Math.max(0, ongoingTotal - offer.fee);

  const maxY = Math.max(ongoingTotal, offer.fee, 1);
  const plotLeft = 48;
  const plotRight = 562;
  const plotBottom = 176;
  const plotTop = 30;
  const plotH = plotBottom - plotTop;
  const plotW = plotRight - plotLeft;

  const curvePts = Array.from({ length: monthsCommit + 1 }, (_, m) => {
    const x = plotLeft + (m / monthsCommit) * plotW;
    const y = plotBottom - ((monthlyQuote * m) / maxY) * plotH;
    return { m, x, y };
  });

  const ongoingLinePath = curvePts
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const ongoingAreaPath = `${ongoingLinePath} L ${plotRight.toFixed(1)} ${plotBottom.toFixed(1)} L ${plotLeft.toFixed(1)} ${plotBottom.toFixed(1)} Z`;

  const fixedCapY = Math.max(plotTop, Math.min(plotBottom, plotBottom - (offer.fee / maxY) * plotH));
  const endPt = curvePts[curvePts.length - 1];

  const visibleOptions =
    category === 'all' ? OPTION_CARDS : OPTION_CARDS.filter((item) => item.category === category);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. ASYMMETRIC 7/5 EDITORIAL MASTHEAD */}
        <section className="bg-[var(--paper)] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                  Updated November 2026 · Pillar 03 Alternatives Hub · Leadership, Coaching &amp; AI Compliance
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-[var(--ink)] mb-5">
                  Most companies hire a six-month retainer or compliance platform when what they really need is one blunt decision in 14 days.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] mb-7">
                  CEOs, General Counsel, and VPs of Product weigh Fortium Partners, Chameleon Collective,
                  SVPG, Product Institute, fractional CTOs, fractional PMs, Holistic AI, and BABL AI
                  when product economics or AI governance stall. I ship fixed-cap turnarounds from{' '}
                  {formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)} to{' '}
                  {formatUsd(ADVISORY_OFFERS.INTENSIVE_WORKSHOP_USD)} before you lock into ongoing burn.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#horizon-spend-curve" className="button button-gold">
                    Plot your retainer quote vs. fixed cap ↗
                  </a>
                  <Link href="/schedule?source=fractional-cpo-alternatives" className="button button-outline">
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} fit call
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--forest)] block mb-3">
                    THREE-QUESTION TRIAGE BEFORE YOU SIGN
                  </span>
                  <div className="space-y-4 text-[14px] text-[var(--ink)] leading-relaxed">
                    <div className="pb-3 border-b border-[var(--line)]">
                      <strong>1. Is an executive chair literally empty?</strong>
                      <p className="text-[var(--muted)] mt-1 m-0">
                        Hire an interim operator (Fortium, Chameleon, or a fractional CTO/PM) to sit in weekly meetings.
                      </p>
                    </div>
                    <div className="pb-3 border-b border-[var(--line)]">
                      <strong>2. Do regulators demand a statutory audit letter?</strong>
                      <p className="text-[var(--muted)] mt-1 m-0">
                        Call BABL AI for bias certification or Holistic AI for an enterprise registry.
                      </p>
                    </div>
                    <div>
                      <strong>3. Is the real bleed pricing, roadmap waste, or unguarded AI bills?</strong>
                      <p className="text-[var(--muted)] mt-1 m-0">
                        Call me for a capped sprint first, or {formatUsd(ADVISORY_OFFERS.MONTHLY_RETAINER_USD)}/mo executive counsel only if needed afterward.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE CUMULATIVE SPEND CURVE VS. FIXED CAP SVG */}
        <section id="horizon-spend-curve" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  CUMULATIVE COMMITMENT CURVE (YOUR REAL QUOTE)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Watch an ongoing monthly retainer climb against a single capped fee
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select Richard Ewing fixed engagement">
                {(Object.keys(FIXED_OFFERS) as FixedOfferKey[]).map((key) => {
                  const active = selectedOffer === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedOffer(key)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${
                        active
                          ? 'bg-[var(--forest2)] text-white border-[var(--forest2)]'
                          : 'bg-[#faf8f2] text-[var(--ink)] border-[var(--line)] hover:bg-white'
                      }`}
                    >
                      {FIXED_OFFERS[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 212"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live cumulative spend curve comparing your quoted monthly retainer or software commitment against Richard Ewing fixed engagement cap"
                  >
                    <title>Cumulative commitment spend vs. fixed advisory cap</title>

                    <line x1={plotLeft} y1={plotBottom} x2={plotRight} y2={plotBottom} stroke="#dfd9cd" strokeWidth={1.5} />
                    <line x1={plotLeft} y1={plotTop} x2={plotLeft} y2={plotBottom} stroke="#dfd9cd" strokeWidth={1.5} />

                    {/* Shaded Ongoing Commitment Area & Curve (plain path for dynamic segment count) */}
                    <path d={ongoingAreaPath} fill="#9f1239" fillOpacity={0.1} />
                    <path d={ongoingLinePath} fill="none" stroke="#9f1239" strokeWidth={3.5} strokeLinecap="round" />
                    <motion.circle
                      initial={false}
                      animate={{ cx: endPt.x, cy: endPt.y }}
                      r={5.5}
                      fill="#9f1239"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    {/* Fixed Engagement Ceiling Line */}
                    <motion.line
                      x1={plotLeft}
                      x2={plotRight}
                      initial={false}
                      animate={{ y1: fixedCapY, y2: fixedCapY }}
                      stroke="#29473b"
                      strokeWidth={3.5}
                      strokeDasharray="6 4"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={plotLeft + 8} y={44} fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Quoted Monthly Commitment: {formatUsd(ongoingTotal)} over {monthsCommit} mos
                    </text>
                    <text
                      x={plotLeft + 8}
                      y={Math.min(plotBottom - 8, Math.max(64, fixedCapY - 8))}
                      fill="#162e26"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--sans)"
                    >
                      Richard Ewing Fixed Cap: {offer.label}
                    </text>

                    <text x={plotLeft} y={198} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      MONTH 0
                    </text>
                    <text x={plotRight} y={198} textAnchor="end" fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      MONTH {monthsCommit}
                    </text>
                  </svg>
                  <p className="text-[12px] text-[var(--muted)] mt-2 mb-0">
                    Selected fixed scope: <strong className="text-[var(--ink)]">{offer.summary}</strong>.
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="horizon-monthly-quote">
                        Quoted monthly retainer or annualized platform cost (per month)
                      </label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(monthlyQuote)}/mo</span>
                    </div>
                    <input
                      id="horizon-monthly-quote"
                      type="range"
                      min={4000}
                      max={35000}
                      step={500}
                      value={monthlyQuote}
                      onChange={(e) => setMonthlyQuote(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="horizon-months-commit">Expected commitment horizon</label>
                      <span className="font-mono text-rose-800">{monthsCommit} months</span>
                    </div>
                    <input
                      id="horizon-months-commit"
                      type="range"
                      min={2}
                      max={12}
                      step={1}
                      value={monthsCommit}
                      onChange={(e) => setMonthsCommit(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block mb-2">
                  YOUR HORIZON NUMBERS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      {monthsCommit}-Month Commitment
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(ongoingTotal)}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Cash Preserved
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {formatUsd(cashPreserved)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-5">
                  At {formatUsd(monthlyQuote)} per month for {monthsCommit} months, your team commits{' '}
                  {formatUsd(ongoingTotal)}. Spend that money gladly if you need an interim seat or
                  mandatory audit certificate. If you want the underlying product margin and AI
                  governance rules fixed first, my capped engagement finishes for {formatUsd(offer.fee)}.
                </p>
                <Link
                  href={`/schedule?source=fractional-cpo-alternatives&leak=${encodeURIComponent(`${formatUsd(cashPreserved)} vs ${monthsCommit}-Mo Retainer`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Pressure-test your hiring choice with me ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. FILTERABLE 8-OPTION DIRECTORY */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow">
                <i /> Eight Leadership &amp; Governance Comparisons
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                Filter by your actual bottleneck and open the head-to-head page
              </h2>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter leadership and governance alternatives">
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition border ${
                      active
                        ? 'bg-[var(--forest2)] text-white border-[var(--forest2)]'
                        : 'bg-white text-[var(--ink)] border-[var(--line)] hover:bg-[#faf8f2]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleOptions.map((opt) => (
              <div
                key={opt.name}
                className="bg-white border border-[var(--line)] rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1.5">
                    {opt.categoryLabel}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-[var(--ink)] mb-3">
                    vs. {opt.name}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[var(--muted)] mb-3">
                    <strong className="text-[var(--ink)]">Pick them:</strong> {opt.hireThemWhen}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[var(--muted)] mb-4">
                    <strong className="text-[var(--forest)]">Call me:</strong> {opt.callMeWhen}
                  </p>
                </div>
                <Link href={opt.href} className="text-xs font-semibold text-[var(--forest)] hover:underline">
                  Read full breakdown ↗
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[var(--paper2)] border border-[var(--line)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-[var(--ink)]">
              Weighing a permanent executive hire or a system rebuild at the same time?
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/fractional-cpo-vs-advisory-sprint" className="hover:underline">
                Fractional CPO vs. 14-Day Sprint ↗
              </Link>
              <Link href="/compare/fractional-cpo-vs-vp-product" className="hover:underline">
                Fractional CPO vs. VP of Product ↗
              </Link>
              <Link href="/compare/fractional-cpo-vs-interim-cpo" className="hover:underline">
                Fractional CPO vs. Interim CPO ↗
              </Link>
              <Link href="/advisory/platform-migration-without-freezing-roadmap" className="hover:underline">
                Platform Migration Without Freeze ↗
              </Link>
              <Link href="/advisory/product-operating-model-diagnostic" className="hover:underline">
                Product Operating Model Diagnostic ↗
              </Link>
              <Link href="/advisory/ai-hiring-bias-eu-ai-act-readiness" className="hover:underline">
                AI Hiring &amp; EU AI Act Readiness ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="fractional-cpo-alternatives"
            metricLabel="Cash Preserved vs. Ongoing Retainer"
            metricValue={formatUsd(cashPreserved)}
            headline="Fix Product Economics First, Then Decide Who Needs a Permanent Chair"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} fit call, or lock in a capped sprint before signing a multi-quarter retainer.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Executive Hiring &amp; Compliance Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions CEOs and General Counsel ask before picking a leadership or audit partner
            </h2>
            <div className="space-y-3">
              {faqs.map((item) => (
                <FAQItem key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
