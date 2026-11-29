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

export default function VsGartnerClient({ faqs }: { faqs: FaqEntry[] }) {
  const [seatAnnualQuote, setSeatAnnualQuote] = useState<number>(35000);
  const [seatCount, setSeatCount] = useState<number>(2);
  const [decisionsNeeded, setDecisionsNeeded] = useState<number>(3);

  const totalAnnualSubscription = seatAnnualQuote * seatCount;
  const costPerDecisionGartner = Math.round(totalAnnualSubscription / Math.max(1, decisionsNeeded));
  const ewingCostPerDecision = ADVISORY_OFFERS.SPRINT_14D_USD;
  const ewingAnnualForDecisions = ewingCostPerDecision * decisionsNeeded;
  const annualCashSaved = Math.max(0, totalAnnualSubscription - ewingAnnualForDecisions);
  const maxPerDec = Math.max(costPerDecisionGartner, ewingCostPerDecision, 1);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. CLEAN EDITORIAL MASTHEAD WITH RIGHT-SIDE CALLOUT */}
        <section className="bg-[var(--paper)] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                  Updated November 2026 · Annual Research Seats vs. Pay-Per-Decision Execution
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-[var(--ink)] mb-5">
                  An industry quadrant PDF will not rewrite your losing price sheet before Friday.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] max-w-3xl mb-7">
                  Gartner subscriptions give CIOs and procurement leaders vendor quadrants, peer
                  contract benchmarks, and broad market briefs. I work directly inside your own
                  numbers ({formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session,{' '}
                  {formatUsd(ewingCostPerDecision)} 14-day sprint, or{' '}
                  {formatUsd(ADVISORY_OFFERS.BOARD_WORKSHOP_USD)} board workshop) with zero annual
                  seat lock-in.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#gartner-meter" className="button button-gold">
                    Calculate your cost per decision ↗
                  </a>
                  <Link href="/schedule?source=vs-gartner" className="button button-outline">
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} working session
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--forest)] block mb-2">
                  WHEN TO KEEP GARTNER
                </span>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-3">
                  Keep your Gartner seats if procurement checks vendor Magic Quadrants and contract
                  benchmarks every quarter before buying big software tools.
                </p>
                <p className="text-[14px] leading-relaxed text-[var(--muted)] m-0">
                  Call me when you do not need another industry report and instead need someone to
                  fix your own pricing tiers, AI cost ceiling, or board QBR story this month.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE COST-PER-SHIPPED-DECISION HORIZONTAL METER SVG */}
        <section id="gartner-meter" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE COST-PER-SHIPPED-DECISION METER
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Divide your annual seat renewal by the concrete P&amp;L decisions you ship
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 580 165"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live horizontal meter comparing your annual research subscription cost per decision against Richard Ewing 14-day sprint fee"
                  >
                    <title>Cost per concrete shipped executive decision</title>
                    <text x={8} y={22} fill="#1e2924" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">
                      Your Research Renewal ({seatCount} seats · {decisionsNeeded} decisions/yr)
                    </text>
                    <text x={572} y={22} textAnchor="end" fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                      {formatUsd(costPerDecisionGartner)} / decision
                    </text>
                    <rect x={8} y={32} width={564} height={26} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={32}
                      height={26}
                      rx={6}
                      fill="#9f1239"
                      initial={false}
                      animate={{ width: Math.max(24, (costPerDecisionGartner / maxPerDec) * 564) }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={8} y={96} fill="#1e2924" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">
                      Richard Ewing 14-Day Working Sprint (Pay only when needed)
                    </text>
                    <text x={572} y={96} textAnchor="end" fill="#047857" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                      {formatUsd(ewingCostPerDecision)} / decision
                    </text>
                    <rect x={8} y={106} width={564} height={26} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={106}
                      height={26}
                      rx={6}
                      fill="#29473b"
                      initial={false}
                      animate={{ width: Math.max(24, (ewingCostPerDecision / maxPerDec) * 564) }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={8} y={154} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      ANNUAL TOTAL: {formatUsd(totalAnnualSubscription)} SUBSCRIPTION VS.{' '}
                      {formatUsd(ewingAnnualForDecisions)} FOR {decisionsNeeded} DIRECT SPRINTS
                    </text>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="gart-seat-cost">Quoted annual fee per research seat</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(seatAnnualQuote)}/yr</span>
                    </div>
                    <input
                      id="gart-seat-cost"
                      type="range"
                      min={15000}
                      max={80000}
                      step={2500}
                      value={seatAnnualQuote}
                      onChange={(e) => setSeatAnnualQuote(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="gart-seats">Licensed executive seats</label>
                      <span className="font-mono text-[var(--forest)]">{seatCount} seats</span>
                    </div>
                    <input
                      id="gart-seats"
                      type="range"
                      min={1}
                      max={6}
                      step={1}
                      value={seatCount}
                      onChange={(e) => setSeatCount(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="gart-decisions">
                        Major pricing, roadmap, or QBR decisions needed this year
                      </label>
                      <span className="font-mono text-rose-800">{decisionsNeeded} decisions</span>
                    </div>
                    <input
                      id="gart-decisions"
                      type="range"
                      min={1}
                      max={8}
                      step={1}
                      value={decisionsNeeded}
                      onChange={(e) => setDecisionsNeeded(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7 space-y-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block">
                  RENEWAL MATH
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Seat Cost / Decision
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(costPerDecisionGartner)}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Annual Cash Saved
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {formatUsd(annualCashSaved)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 m-0">
                  Paying {formatUsd(totalAnnualSubscription)} a year for {seatCount} research seats
                  equals {formatUsd(costPerDecisionGartner)} per major decision. When you want direct
                  work inside your own numbers instead of PDFs, pay {formatUsd(ewingCostPerDecision)}{' '}
                  per 14-day sprint and keep {formatUsd(annualCashSaved)} in your operating budget.
                </p>
                <Link
                  href={`/schedule?source=vs-gartner&leak=${encodeURIComponent(`${formatUsd(annualCashSaved)}/yr vs Research Seats`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Book one working session on your numbers ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-gartner"
            metricLabel="Annual Budget Freed"
            metricValue={formatUsd(annualCashSaved)}
            headline="Pay for Finished Decisions Inside Your Own Spreadsheets, Not Annual PDFs"
            subheadline={`Test our approach with the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or run a ${formatUsd(ewingCostPerDecision)} sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Executive Renewal Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What CIOs and CFOs check before auto-renewing analyst seats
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
