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

export default function VsFractionalCtoClient({ faqs }: { faqs: FaqEntry[] }) {
  const [hourlyRate, setHourlyRate] = useState<number>(325);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(12);
  const [months, setMonths] = useState<number>(6);

  const monthlyHourlyCto = Math.round(hourlyRate * hoursPerWeek * 4.33);
  const totalHourlyCto = monthlyHourlyCto * months;
  const ewingSprint = ADVISORY_OFFERS.SPRINT_14D_USD;
  const ewingRetainerTotal = ADVISORY_OFFERS.MONTHLY_RETAINER_USD * months;
  const diffVsSprint = Math.max(0, totalHourlyCto - ewingSprint);
  const diffVsRetainer = totalHourlyCto - ewingRetainerTotal;

  // Dynamic cumulative dual-line SVG from Month 0 to Month N
  const maxY = Math.max(totalHourlyCto, ewingRetainerTotal, ewingSprint, 1);
  const ctoEndY = Math.max(26, 168 - (totalHourlyCto / maxY) * 134);
  const retainerEndY = Math.max(26, 168 - (ewingRetainerTotal / maxY) * 134);
  const sprintY = Math.max(26, 168 - (ewingSprint / maxY) * 134);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. EXECUTIVE DARK FOREST HERO BAND */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated November 2026 · Metered Hourly CTO vs. Capped P&amp;L Outcome Advisory
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-white max-w-4xl mb-5">
              Hiring an hourly CTO to review code will not answer why your margins keep dropping.
            </h1>
            <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-200 max-w-3xl mb-8">
              Traditional hourly fractional CTOs help early startups hire programmers and review
              weekly code changes. I work directly with your CEO, CFO, and existing engineering lead
              at a fixed ceiling ({formatUsd(ewingSprint)} 14-day sprint or{' '}
              {formatUsd(ADVISORY_OFFERS.MONTHLY_RETAINER_USD)}/mo capped retainer) to tie product
              decisions, AI costs, and roadmaps directly to net profit.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#cto-curve"
                style={{ color: '#09090b' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
              >
                Plot hourly billing vs. fixed ceiling ↗
              </a>
              <Link
                href="/schedule?source=vs-fractional-cto"
                style={{ color: '#ffffff' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/30 !text-white font-semibold text-sm hover:bg-white/10 transition-colors min-h-[44px]"
              >
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} executive session
              </Link>
            </div>
          </div>
        </section>

        {/* 02. LIVE METERED HOURLY VS CAPPED OUTCOME CURVE SVG */}
        <section id="cto-curve" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE METERED HOURLY VS. CAPPED OUTCOME HORIZON
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Plug in your fractional CTO hourly rate and weekly hours to see cumulative spend
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 600 198"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live cumulative billing lines comparing metered hourly fractional CTO fees against Richard Ewing fixed sprint and capped retainer"
                  >
                    <title>Cumulative hourly billing versus capped outcome fees</title>
                    <line x1={46} y1={168} x2={566} y2={168} stroke="#dfd9cd" strokeWidth={1.5} />
                    <line x1={46} y1={24} x2={46} y2={168} stroke="#dfd9cd" strokeWidth={1.5} />

                    {/* Metered Hourly CTO Line */}
                    <motion.path
                      initial={false}
                      animate={{ d: `M 46 168 L 566 ${ctoEndY.toFixed(1)}` }}
                      fill="none"
                      stroke="#9f1239"
                      strokeWidth={4}
                      strokeLinecap="round"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    {/* Capped $10K/mo Retainer Line */}
                    <motion.path
                      initial={false}
                      animate={{ d: `M 46 168 L 566 ${retainerEndY.toFixed(1)}` }}
                      fill="none"
                      stroke="#b77a35"
                      strokeWidth={3}
                      strokeDasharray="6 4"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    {/* Flat $2,500 14-Day Sprint Line */}
                    <motion.line
                      x1={46}
                      x2={566}
                      initial={false}
                      animate={{ y1: sprintY, y2: sprintY }}
                      stroke="#29473b"
                      strokeWidth={3.5}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={54} y={36} fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Metered Hourly CTO ({formatUsd(monthlyHourlyCto)}/mo): {formatUsd(totalHourlyCto)} over {months} mos
                    </text>
                    <text x={54} y={54} fill="#8a5a22" fontSize="11.5" fontWeight="700" fontFamily="var(--sans)">
                      Capped Executive Retainer ({formatUsd(ADVISORY_OFFERS.MONTHLY_RETAINER_USD)}/mo):{' '}
                      {formatUsd(ewingRetainerTotal)}
                    </text>
                    <text
                      x={54}
                      y={Math.min(158, Math.max(72, sprintY - 6))}
                      fill="#162e26"
                      fontSize="11.5"
                      fontWeight="700"
                      fontFamily="var(--sans)"
                    >
                      14-Day Turnaround Sprint: {formatUsd(ewingSprint)} Flat
                    </text>

                    <text x={46} y={188} fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      MONTH 1
                    </text>
                    <text x={566} y={188} textAnchor="end" fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      MONTH {months}
                    </text>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fcto-rate">Quoted fractional CTO hourly rate</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(hourlyRate)}/hr</span>
                    </div>
                    <input
                      id="fcto-rate"
                      type="range"
                      min={150}
                      max={500}
                      step={25}
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fcto-hours">Billed hours per week</label>
                      <span className="font-mono text-[var(--forest)]">{hoursPerWeek} hrs/wk</span>
                    </div>
                    <input
                      id="fcto-hours"
                      type="range"
                      min={5}
                      max={25}
                      step={1}
                      value={hoursPerWeek}
                      onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fcto-months">Expected months of engagement</label>
                      <span className="font-mono text-rose-800">{months} months</span>
                    </div>
                    <input
                      id="fcto-months"
                      type="range"
                      min={2}
                      max={12}
                      step={1}
                      value={months}
                      onChange={(e) => setMonths(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 space-y-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block">
                  HONEST ROLE MATCH
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      {months}-Mo Hourly Total
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {formatUsd(totalHourlyCto)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Saved vs. 14-Day Sprint
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest2)]">
                      {formatUsd(diffVsSprint)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] m-0">
                  If you have no engineering lead and need someone interviewing junior developers
                  for {hoursPerWeek} hours every week, hire a hands-on hourly fractional CTO. If you
                  already have engineers yet need margins, pricing, and board reporting fixed, start
                  with a {formatUsd(ewingSprint)} 14-day sprint
                  {diffVsRetainer > 0
                    ? ` (even my capped ${formatUsd(ADVISORY_OFFERS.MONTHLY_RETAINER_USD)}/mo retainer saves ${formatUsd(diffVsRetainer)} over ${months} months)`
                    : ''}.
                </p>
                <Link
                  href={`/schedule?source=vs-fractional-cto&leak=${encodeURIComponent(`${formatUsd(diffVsSprint)} vs Hourly CTO`)}`}
                  style={{ color: '#ffffff' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[var(--forest2)] !text-white font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Pressure-test your technology spend with me ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-fractional-cto"
            metricLabel="Cash Difference vs. Hourly CTO"
            metricValue={formatUsd(diffVsSprint)}
            headline="Tie Engineering Output Directly to Profit Without Open-Ended Hourly Meters"
            subheadline={`Start with the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} CFO kit, run a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or book the ${formatUsd(ewingSprint)} 14-day sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CEO &amp; Founder Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What CEOs ask when comparing hourly CTOs against Richard Ewing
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
