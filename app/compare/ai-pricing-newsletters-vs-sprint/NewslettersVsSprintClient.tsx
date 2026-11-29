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

export default function NewslettersVsSprintClient({ faqs }: { faqs: FaqEntry[] }) {
  const [payingAccounts, setPayingAccounts] = useState<number>(120);
  const [heavySharePct, setHeavySharePct] = useState<number>(15);
  const [leakPerHeavyAcctMo, setLeakPerHeavyAcctMo] = useState<number>(280);
  const [debateWeeks, setDebateWeeks] = useState<number>(12);

  const heavyAccounts = Math.max(1, Math.round(payingAccounts * (heavySharePct / 100)));
  const weeklyBleed = Math.round((heavyAccounts * leakPerHeavyAcctMo) / 4.33);
  const totalDelayCost = weeklyBleed * debateWeeks;
  const sprintFee = ADVISORY_OFFERS.SPRINT_14D_USD;
  const maxVal = Math.max(totalDelayCost, sprintFee * 2, 1);

  // Cumulative area polygon from Week 0 (x=46, y=166) to Week N (x=568, y=topY)
  const topY = Math.max(28, 166 - (totalDelayCost / maxVal) * 130);
  const sprintY = Math.max(28, 166 - (sprintFee / maxVal) * 130);
  const areaPath = `M 46 166 L 568 ${topY.toFixed(1)} L 568 166 Z`;
  const linePath = `M 46 166 L 568 ${topY.toFixed(1)}`;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. JOURNAL EDITORIAL MASTHEAD */}
        <section className="bg-[#faf8f2] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
              Updated November 2026 · Reading Benchmarks vs. Shipping Your Price Sheet
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-[var(--ink)] max-w-4xl mb-5">
              Reading ten great AI pricing newsletters still leaves your losing price sheet live on
              Friday.
            </h1>
            <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] max-w-3xl mb-7">
              Newsletters like Kyle Poyar&apos;s Growth Unhinged are worth reading every week for
              broad SaaS pricing benchmarks. I step in for {ADVISORY_OFFERS.SPRINT_14D_DAYS} days (
              {formatUsd(sprintFee)} fixed) when forwarding articles in Slack stops helping and we
              need to reprice your live accounts before another quarter of profit disappears.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#delay-clock" className="button button-gold">
                Calculate what debating costs per week ↗
              </a>
              <Link href="/schedule?source=newsletters-vs-sprint" className="button button-outline">
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} price-sheet teardown
              </Link>
            </div>
          </div>
        </section>

        {/* 02. LIVE CUMULATIVE LEAKED MARGIN AREA CHART + CALCULATOR */}
        <section id="delay-clock" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE WAITING-TO-REPRICE COST CLOCK
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Enter your active accounts and debate timeline to see real delay burn
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 600 198"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live cumulative area chart showing unrecovered AI margin leak during internal pricing debates against Richard Ewing fixed 14-day sprint"
                  >
                    <title>Cumulative unrecovered AI cost while debating pricing</title>
                    <line x1={46} y1={166} x2={568} y2={166} stroke="#dfd9cd" strokeWidth={1.5} />
                    <line x1={46} y1={24} x2={46} y2={166} stroke="#dfd9cd" strokeWidth={1.5} />

                    <motion.path
                      initial={false}
                      animate={{ d: areaPath }}
                      fill="rgba(159, 18, 57, 0.14)"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.path
                      initial={false}
                      animate={{ d: linePath }}
                      fill="none"
                      stroke="#9f1239"
                      strokeWidth={3.5}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <motion.line
                      x1={46}
                      x2={568}
                      initial={false}
                      animate={{ y1: sprintY, y2: sprintY }}
                      stroke="#29473b"
                      strokeWidth={3}
                      strokeDasharray="6 4"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={56} y={38} fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Waiting {debateWeeks} Weeks: {formatUsd(totalDelayCost)} Unrecovered ({heavyAccounts} heavy accts)
                    </text>
                    <text
                      x={56}
                      y={Math.min(156, Math.max(58, sprintY - 7))}
                      fill="#162e26"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="var(--sans)"
                    >
                      14-Day Pricing Sprint: {formatUsd(sprintFee)} Fixed
                    </text>

                    <text x={46} y={188} fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      WEEK 1
                    </text>
                    <text x={568} y={188} textAnchor="end" fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      WEEK {debateWeeks} ({formatUsd(weeklyBleed)}/WK)
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="nl-accounts">Active paying accounts</label>
                      <span className="font-mono text-[var(--forest)]">{payingAccounts}</span>
                    </div>
                    <input
                      id="nl-accounts"
                      type="range"
                      min={10}
                      max={500}
                      step={10}
                      value={payingAccounts}
                      onChange={(e) => setPayingAccounts(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="nl-share">Share of heavy AI users</label>
                      <span className="font-mono text-[var(--forest)]">
                        {heavySharePct}% ({heavyAccounts})
                      </span>
                    </div>
                    <input
                      id="nl-share"
                      type="range"
                      min={5}
                      max={50}
                      step={5}
                      value={heavySharePct}
                      onChange={(e) => setHeavySharePct(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="nl-leak">Unrecovered monthly AI cost / heavy acct</label>
                      <span className="font-mono text-rose-800">{formatUsd(leakPerHeavyAcctMo)}/mo</span>
                    </div>
                    <input
                      id="nl-leak"
                      type="range"
                      min={40}
                      max={1200}
                      step={20}
                      value={leakPerHeavyAcctMo}
                      onChange={(e) => setLeakPerHeavyAcctMo(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="nl-weeks">Weeks debating pricing internally</label>
                      <span className="font-mono text-rose-800">{debateWeeks} weeks</span>
                    </div>
                    <input
                      id="nl-weeks"
                      type="range"
                      min={2}
                      max={24}
                      step={1}
                      value={debateWeeks}
                      onChange={(e) => setDebateWeeks(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7 space-y-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block">
                  READ IT VS. SHIP IT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Weekly Bleed
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(weeklyBleed)}/wk
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      {debateWeeks}-Wk Delay Cost
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {formatUsd(totalDelayCost)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 m-0">
                  Keep reading Growth Unhinged when you are brainstorming next year&apos;s roadmap
                  with zero live burn. When {heavyAccounts} heavy accounts are draining{' '}
                  {formatUsd(weeklyBleed)} every single week, spending {formatUsd(sprintFee)} to
                  ship a new price sheet in fourteen days pays for itself fast.
                </p>
                <Link
                  href={`/schedule?source=newsletters-vs-sprint&leak=${encodeURIComponent(`${formatUsd(totalDelayCost)} in ${debateWeeks} Wks`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Ship your new price sheet in 14 days ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="newsletters-vs-sprint"
            metricLabel={`${debateWeeks}-Week Delay Burn`}
            metricValue={formatUsd(totalDelayCost)}
            headline="Turn Industry Pricing Benchmarks Into Your Live Order Form in 14 Days"
            subheadline={`Use the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} pricing kit, run a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} 60-minute teardown, or book the ${formatUsd(sprintFee)} sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CFO &amp; CPO Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions leaders ask when moving from reading to repricing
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
