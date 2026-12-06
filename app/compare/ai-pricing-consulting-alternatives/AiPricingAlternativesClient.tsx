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

const PRICING_PATHS = [
  {
    name: 'Simon-Kucher',
    bestFor: 'Global Enterprise & Multi-Region Boards',
    hireThemWhen:
      'You operate across ten countries above $250M in annual sales and need massive customer survey panels to satisfy a public board.',
    callMeWhen:
      'You are a $5M to $150M software company whose heavy AI customers are draining gross margin this quarter.',
    href: '/compare/advisory-vs-simon-kucher',
  },
  {
    name: 'Monetizely & Pricing I/O',
    bestFor: 'Dedicated Packaging & Tier Specialists',
    hireThemWhen:
      'Your product costs are already predictable and you mainly want clean SaaS tier naming, upgrade paths, and pricing page copy.',
    callMeWhen:
      'You need pricing tiers rebuilt alongside heavy-user cost ceilings, sales discount limits, and product scope cuts.',
    href: '/compare/advisory-vs-monetizely-pricingio',
  },
  {
    name: 'Gartner',
    bestFor: 'Annual Analyst Seats & Industry Benchmarks',
    hireThemWhen:
      'Procurement wants third-party market quadrant decks and unlimited seat access for broad executive reading all year.',
    callMeWhen:
      'You do not want another annual research subscription; you want one finished price sheet and CFO margin model shipped.',
    href: '/compare/advisory-vs-gartner',
  },
  {
    name: 'AI Pricing Newsletters',
    bestFor: 'DIY Reading & Early-Stage Founders',
    hireThemWhen:
      'You have fewer than twenty customers, plenty of margin cushion, and a Finance Director who can test new tiers this week.',
    callMeWhen:
      'Your leadership team has been forwarding Kyle Poyar articles for four months while zero customer contracts actually changed.',
    href: '/compare/ai-pricing-newsletters-vs-sprint',
  },
];

export default function AiPricingAlternativesClient({ faqs }: { faqs: FaqEntry[] }) {
  const [monthlyRev, setMonthlyRev] = useState<number>(400000);
  const [leakPct, setLeakPct] = useState<number>(6);
  const [outsideQuote, setOutsideQuote] = useState<number>(85000);
  const [outsideWeeks, setOutsideWeeks] = useState<number>(12);
  const [sprintChoice, setSprintChoice] = useState<'14d' | '21d'>('14d');

  const sprintFee =
    sprintChoice === '14d' ? ADVISORY_OFFERS.SPRINT_14D_USD : ADVISORY_OFFERS.BUILD_SPRINT_21D_USD;
  const sprintWeeks =
    sprintChoice === '14d' ? ADVISORY_OFFERS.SPRINT_14D_WEEKS : ADVISORY_OFFERS.BUILD_SPRINT_21D_WEEKS;
  const sprintDays =
    sprintChoice === '14d' ? ADVISORY_OFFERS.SPRINT_14D_DAYS : ADVISORY_OFFERS.BUILD_SPRINT_21D_DAYS;

  const monthlyLeakUsd = (monthlyRev * leakPct) / 100;
  const weeklyLeakUsd = monthlyLeakUsd / 4.33;

  const outsideDelayLeak = weeklyLeakUsd * outsideWeeks;
  const outsideTotalDrag = outsideQuote + outsideDelayLeak;

  const ewingDelayLeak = weeklyLeakUsd * sprintWeeks;
  const ewingTotalDrag = sprintFee + ewingDelayLeak;

  const totalCashPreserved = Math.max(0, outsideTotalDrag - ewingTotalDrag);
  const maxBar = Math.max(outsideTotalDrag, ewingTotalDrag, 1);
  const barMaxW = 490;

  const outFeeW = Math.min(barMaxW, Math.max(6, (outsideQuote / maxBar) * barMaxW));
  const outLeakW = Math.min(barMaxW - outFeeW, Math.max(0, (outsideDelayLeak / maxBar) * barMaxW));
  const ewFeeW = Math.min(barMaxW, Math.max(6, (sprintFee / maxBar) * barMaxW));
  const ewLeakW = Math.min(barMaxW - ewFeeW, Math.max(0, (ewingDelayLeak / maxBar) * barMaxW));

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. EDITORIAL CENTERED MASTHEAD + 3-METRIC STRIP */}
        <section className="bg-[#faf8f2] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="max-w-4xl">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                Updated November 2026 · Pillar 02 Alternatives Hub · AI Pricing &amp; Packaging
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-[var(--ink)] mb-5">
                A slow pricing study costs twice: once on the consulting bill and again every week broken AI tiers stay live.
              </h1>
              <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] mb-8 max-w-3xl">
                Companies compare Simon-Kucher, Monetizely, Pricing I/O, Gartner, and DIY pricing
                newsletters when AI bills outrun flat subscriptions. I rebuild price sheets,
                heavy-user ceilings, and sales guardrails in {ADVISORY_OFFERS.SPRINT_14D_DAYS} days (
                {formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)}) or{' '}
                {ADVISORY_OFFERS.BUILD_SPRINT_21D_DAYS} days (
                {formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)}) flat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
              <div className="bg-white border border-[var(--line)] rounded-xl p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gold)] block mb-1">
                  14-Day Pricing Sprint
                </span>
                <p className="font-serif text-2xl font-medium text-[var(--ink)] m-0">
                  {formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)} fixed
                </p>
                <p className="text-xs text-[var(--muted)] mt-1 m-0">
                  New tier math, usage ceilings, and CFO margin model
                </p>
              </div>
              <div className="bg-white border border-[var(--line)] rounded-xl p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gold)] block mb-1">
                  21-Day Build Sprint
                </span>
                <p className="font-serif text-2xl font-medium text-[var(--ink)] m-0">
                  {formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)} fixed
                </p>
                <p className="text-xs text-[var(--muted)] mt-1 m-0">
                  Adds live sales deal-desk rules and renewal scripts
                </p>
              </div>
              <div className="bg-white border border-[var(--line)] rounded-xl p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gold)] block mb-1">
                  60-Min Price Sheet Check
                </span>
                <p className="font-serif text-2xl font-medium text-[var(--ink)] m-0">
                  {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} flat
                </p>
                <p className="text-xs text-[var(--muted)] mt-1 m-0">
                  Live tear-down before you hire any firm
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#pricing-drag-calc" className="button button-gold">
                Calculate true consulting cost + waiting leak ↗
              </a>
              <Link href="/schedule?source=ai-pricing-alternatives" className="button button-outline">
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pricing tear-down
              </Link>
            </div>
          </div>
        </section>

        {/* 02. LIVE TOTAL CASH DRAG STACKED BAR SVG */}
        <section id="pricing-drag-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE TOTAL CASH DRAG CALCULATOR (FEE + WAITING LEAK)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Plug in your revenue, margin leak, and the proposal sitting in your inbox
                </h2>
              </div>
              <div className="inline-flex rounded-lg border border-[var(--line)] bg-[#faf8f2] p-1">
                <button
                  type="button"
                  onClick={() => setSprintChoice('14d')}
                  aria-pressed={sprintChoice === '14d'}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                    sprintChoice === '14d' ? 'bg-[var(--forest2)] text-white' : 'text-[var(--ink)]'
                  }`}
                >
                  14-Day ({formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)})
                </button>
                <button
                  type="button"
                  onClick={() => setSprintChoice('21d')}
                  aria-pressed={sprintChoice === '21d'}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                    sprintChoice === '21d' ? 'bg-[var(--forest2)] text-white' : 'text-[var(--ink)]'
                  }`}
                >
                  21-Day ({formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 225"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Stacked horizontal cash drag chart comparing outside consulting quote plus unrecovered waiting leak against Richard Ewing fixed pricing sprint"
                  >
                    <title>Consulting invoice plus waiting-period margin leak</title>

                    {/* Legend */}
                    <rect x={54} y={14} width={12} height={12} rx={2} fill="#162e26" />
                    <text x={72} y={24} fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Direct Advisory Fee
                    </text>
                    <rect x={210} y={14} width={12} height={12} rx={2} fill="#9f1239" />
                    <text x={228} y={24} fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Unrecovered Margin Leak While Waiting
                    </text>

                    {/* Row 1: Outside Consulting Quote */}
                    <text x={54} y={62} fill="#18181b" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Outside Proposal ({outsideWeeks} wks): {formatUsd(outsideTotalDrag)} total drag
                    </text>
                    <rect x={54} y={70} width={barMaxW} height={32} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={54}
                      y={70}
                      height={32}
                      rx={4}
                      initial={false}
                      animate={{ width: outFeeW }}
                      fill="#162e26"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.rect
                      y={70}
                      height={32}
                      rx={4}
                      initial={false}
                      animate={{ x: 54 + outFeeW, width: outLeakW }}
                      fill="#9f1239"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={54} y={117} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      Fee {formatUsd(outsideQuote)} + {outsideWeeks}w leak {formatUsd(outsideDelayLeak)}
                    </text>

                    {/* Row 2: Richard Ewing Sprint */}
                    <text x={54} y={148} fill="#162e26" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Richard Ewing {sprintDays}-Day Sprint: {formatUsd(ewingTotalDrag)} total drag
                    </text>
                    <rect x={54} y={156} width={barMaxW} height={32} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={54}
                      y={156}
                      height={32}
                      rx={4}
                      initial={false}
                      animate={{ width: ewFeeW }}
                      fill="#29473b"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.rect
                      y={156}
                      height={32}
                      rx={4}
                      initial={false}
                      animate={{ x: 54 + ewFeeW, width: ewLeakW }}
                      fill="#b77a35"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={54} y={203} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      Fee {formatUsd(sprintFee)} + {sprintWeeks}w leak {formatUsd(ewingDelayLeak)}
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="pricing-monthly-rev">Monthly revenue</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(monthlyRev)}</span>
                    </div>
                    <input
                      id="pricing-monthly-rev"
                      type="range"
                      min={50000}
                      max={2000000}
                      step={25000}
                      value={monthlyRev}
                      onChange={(e) => setMonthlyRev(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="pricing-leak-pct">Estimated monthly pricing leak</label>
                      <span className="font-mono text-rose-800">
                        {leakPct}% ({formatUsd(monthlyLeakUsd)}/mo)
                      </span>
                    </div>
                    <input
                      id="pricing-leak-pct"
                      type="range"
                      min={2}
                      max={25}
                      step={1}
                      value={leakPct}
                      onChange={(e) => setLeakPct(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="pricing-outside-quote">Outside consulting quote</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(outsideQuote)}</span>
                    </div>
                    <input
                      id="pricing-outside-quote"
                      type="range"
                      min={15000}
                      max={350000}
                      step={5000}
                      value={outsideQuote}
                      onChange={(e) => setOutsideQuote(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="pricing-outside-weeks">Outside study turnaround</label>
                      <span className="font-mono text-rose-800">{outsideWeeks} weeks</span>
                    </div>
                    <input
                      id="pricing-outside-weeks"
                      type="range"
                      min={4}
                      max={20}
                      step={1}
                      value={outsideWeeks}
                      onChange={(e) => setOutsideWeeks(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block mb-2">
                  CASH PRESERVED BY SHIPPING FASTER
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Monthly Leak Rate
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(monthlyLeakUsd)}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Total Cash Preserved
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {formatUsd(totalCashPreserved)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-5">
                  Waiting {outsideWeeks} weeks while {formatUsd(monthlyLeakUsd)} leaks every month
                  quietly adds {formatUsd(outsideDelayLeak)} in lost gross profit on top of your{' '}
                  {formatUsd(outsideQuote)} proposal. If your board does not need a 200-slide global
                  survey, my {sprintDays}-day sprint puts live tiers and spend ceilings in your CFO
                  and sales team&apos;s hands for {formatUsd(sprintFee)}.
                </p>
                <Link
                  href={`/schedule?source=ai-pricing-alternatives&leak=${encodeURIComponent(`${formatUsd(totalCashPreserved)} Cash Drag`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Stress-test your price sheet with me ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. FOUR PRICING PATH COMPARISONS + TOPIC GUIDES */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <p className="eyebrow">
            <i /> Side-by-Side Pricing Alternatives
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
            Read the honest breakdown for every pricing path you are weighing
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PRICING_PATHS.map((path) => (
              <div
                key={path.name}
                className="bg-white border border-[var(--line)] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1.5">
                    {path.bestFor}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[var(--ink)] mb-3">
                    Richard Ewing vs. {path.name}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[var(--muted)] mb-3">
                    <strong className="text-[var(--ink)]">Choose {path.name}:</strong> {path.hireThemWhen}
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-[var(--muted)] mb-5">
                    <strong className="text-[var(--forest)]">Work with me instead:</strong> {path.callMeWhen}
                  </p>
                </div>
                <Link href={path.href} className="text-xs font-semibold text-[var(--forest)] hover:underline">
                  Open full {path.name} comparison ↗
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[var(--paper2)] border border-[var(--line)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-[var(--ink)]">
              Still deciding which pricing model fits your product? Run my free 60-second pricing checks:
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/pass-through-vs-credit-ai-pricing" className="hover:underline">
                Pass-Through vs. Credit Pricing ↗
              </Link>
              <Link href="/compare/output-vs-outcome-ai-pricing" className="hover:underline">
                Output vs. Outcome Pricing ↗
              </Link>
              <Link href="/compare/pricing-when-ai-agents-buy" className="hover:underline">
                When Automated Buyers Shrink Seats ↗
              </Link>
              <Link href="/compare/freemium-vs-free-trial-ai-pricing" className="hover:underline">
                Freemium vs. Free Trial AI Bleed ↗
              </Link>
              <Link href="/compare/seat-expansion-vs-usage-tier-expansion" className="hover:underline">
                Seat vs. Usage Tier Expansion ↗
              </Link>
              <Link href="/compare/ai-company-pricing-teardowns" className="hover:underline">
                AI Company Pricing Teardowns ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="ai-pricing-alternatives"
            metricLabel="Cash Drag Saved vs. Slow Study"
            metricValue={formatUsd(totalCashPreserved)}
            headline="Ship a Margin-Safe Price Sheet Without a Six-Month Retainer"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} tear-down, or lock in the ${formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)} 14-day pricing sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CFO &amp; CPO Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions finance and product leaders ask before hiring a pricing advisor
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
