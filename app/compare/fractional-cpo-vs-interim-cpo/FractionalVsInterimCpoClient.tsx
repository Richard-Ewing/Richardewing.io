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

type SituationKey = 'crisis' | 'guidance' | 'reset';

const SITUATIONS: Record<
  SituationKey,
  { label: string; verdict: string; detail: string; recommendedHours: number }
> = {
  crisis: {
    label: 'Sudden VP Departure',
    verdict: 'Hire a Full-Time Interim CPO',
    detail:
      'When your product head just left and 15+ staff need daily management during a release or merger, part-time advice will not cut it. Put a 40-hour interim leader in the seat while your recruiter runs a permanent search.',
    recommendedHours: 40,
  },
  guidance: {
    label: 'Part-Time Direction',
    verdict: 'Hire a Fractional CPO (1 to 2 Days/Wk)',
    detail:
      'When strong product managers already ship weekly work yet need senior board alignment, roadmap discipline, and coaching without a $300K salary, a 10 to 15 hour fractional leader fits cleanly.',
    recommendedHours: 14,
  },
  reset: {
    label: 'Urgent Margin & Backlog Reset',
    verdict: `Start With a Fixed 14-Day Sprint (${formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)})`,
    detail:
      'Before paying monthly retainers for six months, cut dead products, repair broken AI pricing tiers, and hand your CFO a clean 90-day profit plan in 14 calendar days. Half of my clients realize they do not need an ongoing seat afterward.',
    recommendedHours: 8,
  },
};

export default function FractionalVsInterimCpoClient({ faqs }: { faqs: FaqEntry[] }) {
  const [situation, setSituation] = useState<SituationKey>('reset');
  const [hoursNeeded, setHoursNeeded] = useState<number>(12);
  const [fractionalMonthly, setFractionalMonthly] = useState<number>(10000);
  const [interimMonthly, setInterimMonthly] = useState<number>(24000);
  const [bridgeMonths, setBridgeMonths] = useState<number>(6);

  const interimTotal = interimMonthly * bridgeMonths;
  const fractionalTotal = fractionalMonthly * bridgeMonths;
  const ewingSprint = ADVISORY_OFFERS.SPRINT_14D_USD;
  const needsFullTimeSeat = hoursNeeded >= 30;
  const cashSavedVsInterim = Math.max(0, interimTotal - ewingSprint);
  const cashSavedVsFractional = Math.max(0, fractionalTotal - ewingSprint);

  const maxCost = Math.max(interimTotal, fractionalTotal, ewingSprint, 1);
  const maxBarW = 470;
  const barX = 65;

  const interimW = Math.min(maxBarW, Math.max(18, (interimTotal / maxCost) * maxBarW));
  const fractionalW = Math.min(maxBarW, Math.max(18, (fractionalTotal / maxCost) * maxBarW));
  const sprintW = Math.min(maxBarW, Math.max(14, (ewingSprint / maxCost) * maxBarW));

  const activeSit = SITUATIONS[situation];

  function handleSituationSelect(key: SituationKey) {
    setSituation(key);
    setHoursNeeded(SITUATIONS[key].recommendedHours);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. ASYMMETRIC 8/4 WARM-LINEN MASTHEAD */}
        <section className="bg-[#faf8f2] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
              Updated December 2026 · Executive Hiring &amp; Leadership Comparison
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-[var(--ink)] mb-5">
                  Paying full-time interim CPO rates for a part-time strategy problem drains six figures before Q2.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] mb-7 max-w-3xl">
                  A fractional CPO joins part-time (10 to 20 hours a week) to guide strategy and
                  coach product managers. An interim CPO works full-time (40+ hours a week) to hold
                  an empty executive chair during a sudden departure or restructuring. Before
                  signing either multi-month contract, test whether a fixed{' '}
                  {ADVISORY_OFFERS.SPRINT_14D_DAYS}-day reset ({formatUsd(ewingSprint)}) solves the
                  real profit leak first.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#cpo-lane-calc" className="button button-gold">
                    Compare your real quotes side by side ↗
                  </a>
                  <Link href="/schedule?source=fractional-vs-interim-cpo" className="button button-outline">
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} CEO hiring check
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white border border-[var(--line)] rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--forest)] block mb-2">
                  PICK YOUR ACTUAL SCENARIO
                </span>
                <div className="flex flex-col gap-2 mb-4" role="group" aria-label="Select leadership scenario">
                  {(Object.keys(SITUATIONS) as SituationKey[]).map((key) => {
                    const active = situation === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSituationSelect(key)}
                        aria-pressed={active}
                        className={`text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold transition border ${
                          active
                            ? 'bg-[var(--forest2)] text-white border-[var(--forest2)]'
                            : 'bg-[#faf8f2] text-[var(--ink)] border-[var(--line)] hover:bg-white'
                        }`}
                      >
                        {SITUATIONS[key].label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs font-bold text-[var(--forest)] uppercase tracking-wider mb-1">
                  {activeSit.verdict}
                </p>
                <p className="text-[13px] leading-relaxed text-[var(--muted)] m-0">
                  {activeSit.detail}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE 3-LANE COMMITMENT & WEEKLY HOURS COMPARISON SVG */}
        <section id="cpo-lane-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE 3-LANE CASH &amp; HOURS CHECK (YOUR QUOTES ONLY)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Plug in weekly hours needed and the retainers on your desk
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                {hoursNeeded} hrs/wk demand · {bridgeMonths}-month bridge
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 225"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live three-lane cash comparison between full-time interim CPO, part-time fractional CPO, and Richard Ewing fixed 14-day sprint"
                  >
                    <title>Three-lane executive leadership cash comparison</title>

                    {/* Lane 1: Full-Time Interim CPO */}
                    <text x={barX} y={32} fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Interim CPO (40+ hrs/wk): {formatUsd(interimTotal)}
                    </text>
                    <rect x={barX} y={40} width={maxBarW} height={26} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={barX}
                      y={40}
                      height={26}
                      rx={6}
                      initial={false}
                      animate={{ width: interimW }}
                      fill="#9f1239"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    {/* Lane 2: Part-Time Fractional CPO */}
                    <text x={barX} y={102} fill="#8a5a24" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Fractional CPO (10-20 hrs/wk): {formatUsd(fractionalTotal)}
                    </text>
                    <rect x={barX} y={110} width={maxBarW} height={26} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={barX}
                      y={110}
                      height={26}
                      rx={6}
                      initial={false}
                      animate={{ width: fractionalW }}
                      fill="#b77a35"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    {/* Lane 3: Fixed 14-Day Sprint */}
                    <text x={barX} y={172} fill="#162e26" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Richard Ewing 14-Day Reset: {formatUsd(ewingSprint)} flat
                    </text>
                    <rect x={barX} y={180} width={maxBarW} height={26} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={barX}
                      y={180}
                      height={26}
                      rx={6}
                      initial={false}
                      animate={{ width: sprintW }}
                      fill="#29473b"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="cpo-hours">Weekly executive hours truly needed</label>
                      <span className="font-mono text-[var(--forest)]">{hoursNeeded} hrs/wk</span>
                    </div>
                    <input
                      id="cpo-hours"
                      type="range"
                      min={5}
                      max={45}
                      step={1}
                      value={hoursNeeded}
                      onChange={(e) => setHoursNeeded(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="cpo-months">Expected bridge length</label>
                      <span className="font-mono text-[var(--forest)]">{bridgeMonths} months</span>
                    </div>
                    <input
                      id="cpo-months"
                      type="range"
                      min={2}
                      max={9}
                      step={1}
                      value={bridgeMonths}
                      onChange={(e) => setBridgeMonths(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="cpo-frac-fee">Quoted fractional CPO fee</label>
                      <span className="font-mono text-[var(--gold)]">{formatUsd(fractionalMonthly)}/mo</span>
                    </div>
                    <input
                      id="cpo-frac-fee"
                      type="range"
                      min={5000}
                      max={18000}
                      step={500}
                      value={fractionalMonthly}
                      onChange={(e) => setFractionalMonthly(Number(e.target.value))}
                      className="w-full accent-amber-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="cpo-int-fee">Quoted full-time interim CPO fee</label>
                      <span className="font-mono text-rose-800">{formatUsd(interimMonthly)}/mo</span>
                    </div>
                    <input
                      id="cpo-int-fee"
                      type="range"
                      min={15000}
                      max={35000}
                      step={1000}
                      value={interimMonthly}
                      onChange={(e) => setInterimMonthly(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block mb-2">
                  BLUNT HIRING VERDICT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Saved vs. Interim
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(cashSavedVsInterim)}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Saved vs. Fractional
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {formatUsd(cashSavedVsFractional)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-5">
                  {needsFullTimeSeat
                    ? `At ${hoursNeeded} hours per week, your product organization genuinely has an empty full-time chair. Budget ${formatUsd(interimTotal)} for an interim CPO to run daily staff meetings, and use my ${formatUsd(ewingSprint)} 14-day audit only if you want an independent pricing and backlog baseline handed to them on Day One.`
                    : `At ${hoursNeeded} hours per week, paying ${formatUsd(interimTotal)} for a full-time interim CPO wastes cash on idle calendar blocks. Even before locking into ${formatUsd(fractionalTotal)} on a fractional retainer, fix broken AI pricing and dead backlog in 14 days for ${formatUsd(ewingSprint)}.`}
                </p>
                <Link
                  href={`/schedule?source=fractional-vs-interim-cpo&leak=${encodeURIComponent(`${formatUsd(cashSavedVsFractional)} vs Fractional`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Pressure-test your CPO plan with me ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. RELATED EXECUTIVE LEADERSHIP COMPARISONS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-6">
          <div className="bg-[var(--paper2)] border border-[var(--line)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-[var(--ink)]">
              Still weighing a permanent hire or external fractional firms? Compare every option:
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/fractional-cpo-vs-advisory-sprint" className="hover:underline">
                Fractional CPO vs. 14-Day Sprint ↗
              </Link>
              <Link href="/compare/fractional-cpo-vs-vp-product" className="hover:underline">
                Fractional CPO vs. VP of Product ↗
              </Link>
              <Link href="/compare/advisory-vs-fractional-product-manager" className="hover:underline">
                vs. Fractional PM Retainers ↗
              </Link>
              <Link href="/compare/fractional-cpo-ai-governance-alternatives" className="hover:underline">
                All 8 Leadership Options ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="fractional-vs-interim-cpo"
            metricLabel="Cash Preserved vs. Multi-Month Retainer"
            metricValue={formatUsd(cashSavedVsFractional)}
            headline="Fix Product Profit Math Before Putting a Six-Figure Seat in Charge"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} CEO hiring call, or run a ${formatUsd(ewingSprint)} 14-day backlog and pricing reset.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CEO &amp; COO Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions founders and boards ask before hiring an interim or fractional CPO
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
