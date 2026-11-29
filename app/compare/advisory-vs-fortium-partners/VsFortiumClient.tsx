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

export default function VsFortiumClient({ faqs }: { faqs: FaqEntry[] }) {
  const [interimMonthly, setInterimMonthly] = useState<number>(18000);
  const [monthsNeeded, setMonthsNeeded] = useState<number>(6);
  const [rampWeeks, setRampWeeks] = useState<number>(4);

  const interimTotal = interimMonthly * monthsNeeded;
  const ewingAudit = ADVISORY_OFFERS.PE_AUDIT_14D_USD;
  const ewingRetainerTotal = ADVISORY_OFFERS.MONTHLY_RETAINER_USD * monthsNeeded;
  const cashSavedVsAudit = Math.max(0, interimTotal - ewingAudit);
  const maxY = Math.max(interimTotal, ewingRetainerTotal, ewingAudit, 1);

  // Build dynamic SVG staircase path from user's real inputs
  const points = Array.from({ length: monthsNeeded }, (_, idx) => {
    const m = idx + 1;
    const x = 44 + (m / monthsNeeded) * 516;
    const yInterim = 172 - ((interimMonthly * m) / maxY) * 140;
    return { m, x, yInterim };
  });

  const staircaseInterim = points.reduce((acc, pt, i) => {
    const prevX = i === 0 ? 44 : points[i - 1].x;
    return `${acc} L ${prevX.toFixed(1)} ${pt.yInterim.toFixed(1)} L ${pt.x.toFixed(1)} ${pt.yInterim.toFixed(1)}`;
  }, 'M 44 172');

  const auditY = 172 - (ewingAudit / maxY) * 140;
  const auditX = 44 + (0.5 / monthsNeeded) * 516;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. SPLIT EDITORIAL MASTHEAD */}
        <section className="bg-[#faf8f2] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
              Updated November 2026 · PE Interim Leadership vs. Fixed Margin Audit
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-[var(--ink)] mb-5">
                  Filling an empty CIO chair keeps IT running. It will not fix upside-down AI
                  margins.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] mb-7 max-w-3xl">
                  Fortium Partners places fractional and interim CIOs, CTOs, CISOs, and virtual
                  AI officers inside private equity portfolio companies. I work directly with you
                  and your CFO for {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS} days (
                  {formatUsd(ewingAudit)} fixed) to stop AI cost leaks, reset customer pricing, and
                  build a First 100 Days cash plan.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#fortium-staircase" className="button button-gold">
                    Model your interim quote vs. 14-day audit ↗
                  </a>
                  <Link href="/schedule?source=vs-fortium" className="button button-outline">
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} operating partner call
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white border border-[var(--line)] rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--forest)] block mb-2">
                  QUICK DECISION SPLIT
                </span>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-3">
                  <strong>Call Fortium Partners</strong> when your portfolio company lost its IT or
                  security leader and needs an interim executive managing daily operations for six
                  to twelve months.
                </p>
                <p className="text-[14px] leading-relaxed text-[var(--muted)] m-0">
                  <strong>Call me</strong> when the servers already stay up, yet gross margins keep
                  slipping and engineering payroll is stuck on features customers refuse to pay for.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE 12-MONTH CUMULATIVE OUTFLOW STAIRCASE SVG + USER CONTROLS */}
        <section id="fortium-staircase" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE CASH OUTFLOW STAIRCASE (ZERO GUESSED QUOTES)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Compare the interim quote on your desk against a fixed 14-day reset
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                Month 1 through Month {monthsNeeded} · Live arithmetic
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 205"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Dynamic cumulative cash outflow staircase comparing your quoted interim monthly retainer against Richard Ewing fixed 14-day PE audit"
                  >
                    <title>Cumulative cash outflow over your placement horizon</title>
                    <line x1={44} y1={172} x2={566} y2={172} stroke="#dfd9cd" strokeWidth={1.5} />
                    <line x1={44} y1={24} x2={44} y2={172} stroke="#dfd9cd" strokeWidth={1.5} />

                    <path
                      d={staircaseInterim}
                      fill="none"
                      stroke="#9f1239"
                      strokeWidth={3.5}
                    />

                    <motion.line
                      x1={44}
                      x2={566}
                      initial={false}
                      animate={{ y1: auditY, y2: auditY }}
                      stroke="#29473b"
                      strokeWidth={3.5}
                      strokeDasharray="6 4"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.circle
                      initial={false}
                      animate={{ cx: Math.min(550, Math.max(60, auditX)), cy: auditY }}
                      r={5.5}
                      fill="#b77a35"
                    />

                    <text x={52} y={38} fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Your Quoted Interim Seat: {formatUsd(interimTotal)} over {monthsNeeded} mos
                    </text>
                    <text
                      x={52}
                      y={Math.min(162, Math.max(58, auditY - 8))}
                      fill="#162e26"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="var(--sans)"
                    >
                      Richard Ewing 14-Day PE Audit: {formatUsd(ewingAudit)} flat
                    </text>

                    <text x={44} y={192} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      MO 1 ({rampWeeks}w ramp)
                    </text>
                    <text x={560} y={192} textAnchor="end" fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      MONTH {monthsNeeded}
                    </text>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fortium-monthly">Quoted monthly interim executive fee</label>
                      <span className="font-mono text-[var(--forest)]">
                        {formatUsd(interimMonthly)}/mo
                      </span>
                    </div>
                    <input
                      id="fortium-monthly"
                      type="range"
                      min={8000}
                      max={35000}
                      step={1000}
                      value={interimMonthly}
                      onChange={(e) => setInterimMonthly(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fortium-months">Expected interim placement length</label>
                      <span className="font-mono text-[var(--forest)]">{monthsNeeded} months</span>
                    </div>
                    <input
                      id="fortium-months"
                      type="range"
                      min={3}
                      max={12}
                      step={1}
                      value={monthsNeeded}
                      onChange={(e) => setMonthsNeeded(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fortium-ramp">Weeks to onboard before first major cut</label>
                      <span className="font-mono text-rose-800">{rampWeeks} weeks</span>
                    </div>
                    <input
                      id="fortium-ramp"
                      type="range"
                      min={1}
                      max={8}
                      step={1}
                      value={rampWeeks}
                      onChange={(e) => setRampWeeks(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block mb-2">
                  YOUR NUMBERS SIDE BY SIDE
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Quoted Interim Total
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(interimTotal)}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Cash Difference
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {formatUsd(cashSavedVsAudit)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-5">
                  If your company genuinely needs an operational CIO sitting in vendor reviews for{' '}
                  {monthsNeeded} months, budget {formatUsd(interimTotal)} and bring in Fortium
                  Partners. If you first want to know where customer margins and AI bills are
                  leaking before paying {rampWeeks} weeks of ramp, we finish that full readout in{' '}
                  {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS} days for {formatUsd(ewingAudit)}.
                </p>
                <Link
                  href={`/schedule?source=vs-fortium&leak=${encodeURIComponent(`${formatUsd(cashSavedVsAudit)} vs ${monthsNeeded}-Mo Interim`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Scope your First 100 Days audit with me ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-fortium"
            metricLabel="Cash Preserved vs. Interim Quote"
            metricValue={formatUsd(cashSavedVsAudit)}
            headline="Separate Daily IT Coverage From Product Profit Surgery"
            subheadline={`Start with our ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} executive teardown, or lock in the ${formatUsd(ewingAudit)} 14-day PE audit.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Operating Partner Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions PE sponsors ask before signing an interim leadership contract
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
