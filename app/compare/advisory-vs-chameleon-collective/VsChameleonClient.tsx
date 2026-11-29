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

export default function VsChameleonClient({ faqs }: { faqs: FaqEntry[] }) {
  const [agencyMonthly, setAgencyMonthly] = useState<number>(25000);
  const [retainerMonths, setRetainerMonths] = useState<number>(6);
  const [monthlyLeak, setMonthlyLeak] = useState<number>(18000);

  const sprintCost = ADVISORY_OFFERS.SPRINT_14D_USD;
  const agencyTotalOutlay = agencyMonthly * retainerMonths;
  // Net cash saved by plugging the product leak in Month 1 vs running an agency retainer while leak continues
  const netGainWithSprint = monthlyLeak * retainerMonths - sprintCost;
  const netLossIfLeakContinues = agencyTotalOutlay + monthlyLeak * retainerMonths;
  const paybackDays = monthlyLeak > 0 ? Math.max(1, Math.round((sprintCost / monthlyLeak) * 30)) : 30;

  // Dynamic Breakeven Crossing SVG (x: 48..568, y: 24..168, zero-line at y=110)
  const maxVal = Math.max(netGainWithSprint, agencyTotalOutlay, 10000);
  const yZero = 104;
  const sprintEndY = yZero - (netGainWithSprint / maxVal) * 76;
  const agencyEndY = yZero + (agencyTotalOutlay / maxVal) * 60;
  const breakevenMonth = monthlyLeak > 0 ? Math.min(retainerMonths, sprintCost / monthlyLeak) : 1;
  const breakevenX = 48 + (breakevenMonth / retainerMonths) * 520;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. BROADSHEET TWO-COLUMN MASTHEAD */}
        <section className="bg-[var(--paper)] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="border-t-2 border-b border-[var(--ink)]/20 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                  Updated November 2026 · Interim Agency Collective vs. Single P&amp;L Operator
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-[var(--ink)] mb-5">
                  Buying more leads for a leaking price tier only helps you lose money faster.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] mb-0 max-w-3xl">
                  Chameleon Collective staffs interim executives and delivery squads across brand,
                  marketing, customer experience, and commerce. I step in directly for{' '}
                  {ADVISORY_OFFERS.SPRINT_14D_DAYS} days ({formatUsd(sprintCost)} fixed) when your
                  real bottleneck sits inside product pricing, runaway AI bills, and overloaded
                  engineering backlogs that ad campaigns cannot cure.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <a href="#chameleon-breakeven" className="button button-gold text-center justify-center">
                  Plot your retainer vs. payback ↗
                </a>
                <Link
                  href="/schedule?source=vs-chameleon"
                  className="button button-outline text-center justify-center"
                >
                  Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} 60-min check
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE NET-CASH BREAKEVEN CROSSING SVG + CALCULATOR */}
        <section id="chameleon-breakeven" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE NET CASH BREAKEVEN PLOT
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              See what happens to cash when you fix product margin before paying a squad retainer
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 600 198"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live net cash crossing chart comparing Richard Ewing 14-day margin fix against your quoted monthly collective retainer"
                  >
                    <title>Net cash trajectory: Plug product leak first vs agency squad retainer</title>
                    <line x1={48} y1={yZero} x2={568} y2={yZero} stroke="#1e2924" strokeWidth={1} strokeDasharray="4 4" />
                    <line x1={48} y1={22} x2={48} y2={172} stroke="#dfd9cd" strokeWidth={1.5} />

                    <motion.path
                      initial={false}
                      animate={{ d: `M 48 ${yZero + 6} L ${breakevenX.toFixed(1)} ${yZero} L 568 ${Math.max(26, sprintEndY).toFixed(1)}` }}
                      fill="none"
                      stroke="#047857"
                      strokeWidth={4}
                      strokeLinecap="round"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <motion.path
                      initial={false}
                      animate={{ d: `M 48 ${yZero} L 568 ${Math.min(168, agencyEndY).toFixed(1)}` }}
                      fill="none"
                      stroke="#9f1239"
                      strokeWidth={3.5}
                      strokeDasharray="6 4"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <motion.circle
                      initial={false}
                      animate={{ cx: Math.max(60, Math.min(540, breakevenX)), cy: yZero }}
                      r={6}
                      fill="#b77a35"
                    />

                    <text x={58} y={36} fill="#047857" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Plug Leak First ({formatUsd(sprintCost)}): +{formatUsd(netGainWithSprint)} net over {retainerMonths} mos
                    </text>
                    <text x={58} y={168} fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Quoted Collective Retainer Alone: -{formatUsd(agencyTotalOutlay)} cash outlay
                    </text>
                    <text x={48} y={190} fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      PAYBACK DOT: ~{paybackDays} DAYS
                    </text>
                    <text x={568} y={190} textAnchor="end" fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      MONTH {retainerMonths}
                    </text>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="cham-monthly">Proposed monthly agency / collective retainer</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(agencyMonthly)}/mo</span>
                    </div>
                    <input
                      id="cham-monthly"
                      type="range"
                      min={10000}
                      max={60000}
                      step={2500}
                      value={agencyMonthly}
                      onChange={(e) => setAgencyMonthly(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="cham-months">Proposed retainer commitment</label>
                      <span className="font-mono text-[var(--forest)]">{retainerMonths} months</span>
                    </div>
                    <input
                      id="cham-months"
                      type="range"
                      min={3}
                      max={12}
                      step={1}
                      value={retainerMonths}
                      onChange={(e) => setRetainerMonths(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="cham-leak">Monthly margin leak inside product / AI tiers</label>
                      <span className="font-mono text-rose-800">{formatUsd(monthlyLeak)}/mo</span>
                    </div>
                    <input
                      id="cham-leak"
                      type="range"
                      min={5000}
                      max={75000}
                      step={1000}
                      value={monthlyLeak}
                      onChange={(e) => setMonthlyLeak(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7 space-y-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block">
                  SEQUENCE THAT PROTECTS CASH
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Squad + Unfixed Leak
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(netLossIfLeakContinues)}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Net Recovered First
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {formatUsd(netGainWithSprint)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 m-0">
                  If your core pricing works and you need a brand and marketing overhaul, hire
                  Chameleon Collective. If {formatUsd(monthlyLeak)}/mo is still leaking out of your
                  product tiers, fix that with me in two weeks ({formatUsd(sprintCost)}) before
                  signing a {formatUsd(agencyTotalOutlay)} collective retainer.
                </p>
                <Link
                  href={`/schedule?source=vs-chameleon&leak=${encodeURIComponent(`${formatUsd(monthlyLeak)}/mo Leak Before Agency`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Fix product margins before hiring an agency ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-chameleon"
            metricLabel="Est. 14-Day Sprint Payback"
            metricValue={`~${paybackDays} Days`}
            headline="Tighten Your Product P&L First, Then Spend Confidently on Demand"
            subheadline={`Start with the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} kit, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or run the ${formatUsd(sprintCost)} 14-day margin sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CEO &amp; Growth Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What CEOs compare before hiring an interim agency collective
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
