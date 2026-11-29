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

export default function VsBig4Client({ faqs }: { faqs: FaqEntry[] }) {
  const [hourlyRate, setHourlyRate] = useState<number>(375);
  const [estimatedHours, setEstimatedHours] = useState<number>(200);
  const [overrunPct, setOverrunPct] = useState<number>(25);

  const baseEstimate = hourlyRate * estimatedHours;
  const overrunDollars = Math.round(baseEstimate * (overrunPct / 100));
  const finalTmInvoice = baseEstimate + overrunDollars;
  const fixedCeiling = ADVISORY_OFFERS.PE_AUDIT_14D_USD;
  const savingsVsFinal = Math.max(0, finalTmInvoice - fixedCeiling);

  const maxBill = Math.max(finalTmInvoice, fixedCeiling, 1);
  const baseW = Math.max(20, (baseEstimate / maxBill) * 520);
  const overrunW = Math.max(0, (overrunDollars / maxBill) * 520);
  const fixedW = Math.max(20, (fixedCeiling / maxBill) * 520);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. FRAMED DOUBLE-BORDER MASTHEAD */}
        <section className="bg-[var(--paper2)] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="bg-white border border-[var(--line)] rounded-2xl p-7 sm:p-11">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                Updated November 2026 · Time &amp; Materials Consulting vs. Fixed Price Ceiling
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-[var(--ink)] max-w-4xl mb-5">
                Hourly consulting meters reward extra interviews. Fixed-fee audits reward hard
                answers.
              </h1>
              <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] max-w-3xl mb-7">
                Deloitte, PwC, EY, and KPMG are essential for statutory financial audits, tax
                opinions, SOC 2 attestation, and massive ERP rollouts. When you need product
                profit, AI billing floors, and backlog waste checked without hourly scope creep, I
                deliver fixed-fee audits ({formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)} to{' '}
                {formatUsd(fixedCeiling)}) with zero overrun billing.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#big4-overrun" className="button button-gold">
                  Model your hourly estimate &amp; overrun ↗
                </a>
                <Link href="/schedule?source=vs-big4" className="button button-outline">
                  Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} second opinion
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE TIME-AND-MATERIALS OVERRUN BAND VS FIXED CEILING SVG */}
        <section id="big4-overrun" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE HOURLY OVERRUN CONE VS. ZERO-OVERRUN CEILING
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Enter your quoted hourly rate, hours, and scope-creep buffer
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 580 175"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live comparison of your time-and-materials estimate plus scope overrun against Richard Ewing fixed-fee ceiling"
                  >
                    <title>Hourly estimate plus overrun versus fixed ceiling</title>
                    <text x={8} y={22} fill="#1e2924" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Your Quoted Hourly Scope: {formatUsd(baseEstimate)} base + {formatUsd(overrunDollars)} overrun
                    </text>
                    <rect x={8} y={32} width={520} height={30} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={32}
                      height={30}
                      rx={6}
                      fill="#52525b"
                      initial={false}
                      animate={{ width: baseW }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    {overrunW > 0 && (
                      <motion.rect
                        y={32}
                        height={30}
                        rx={4}
                        fill="#9f1239"
                        initial={false}
                        animate={{ x: 8 + baseW, width: overrunW }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                      />
                    )}

                    <text x={8} y={100} fill="#1e2924" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Richard Ewing 14-Day PE Audit Ceiling: {formatUsd(fixedCeiling)} ($0 change orders)
                    </text>
                    <rect x={8} y={110} width={520} height={30} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={110}
                      height={30}
                      rx={6}
                      fill="#29473b"
                      initial={false}
                      animate={{ width: fixedW }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={8} y={164} fill="#8a5a22" fontSize="11" fontWeight="700" fontFamily="var(--mono)">
                      FINAL INVOICE EXPOSURE: {formatUsd(finalTmInvoice)} VS. {formatUsd(fixedCeiling)} FIXED
                    </text>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="b4-rate">Quoted blended hourly consulting rate</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(hourlyRate)}/hr</span>
                    </div>
                    <input
                      id="b4-rate"
                      type="range"
                      min={175}
                      max={650}
                      step={25}
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="b4-hours">Estimated billed hours on proposal</label>
                      <span className="font-mono text-[var(--forest)]">{estimatedHours} hours</span>
                    </div>
                    <input
                      id="b4-hours"
                      type="range"
                      min={60}
                      max={600}
                      step={20}
                      value={estimatedHours}
                      onChange={(e) => setEstimatedHours(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="b4-overrun">Typical follow-up &amp; scope-creep buffer</label>
                      <span className="font-mono text-rose-800">+{overrunPct}%</span>
                    </div>
                    <input
                      id="b4-overrun"
                      type="range"
                      min={0}
                      max={50}
                      step={5}
                      value={overrunPct}
                      onChange={(e) => setOverrunPct(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7 space-y-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block">
                  INVOICE CERTAINTY
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Expected T&amp;M Bill
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(finalTmInvoice)}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Budget Preserved
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {formatUsd(savingsVsFinal)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 m-0">
                  Keep Big-4 firms on tax, statutory audit, and SOC 2 compliance. For product
                  margins, AI billing exposure, and dead roadmap cuts, lock in a flat{' '}
                  {formatUsd(fixedCeiling)} 14-day ceiling ({formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)}{' '}
                  for a 21-day build sprint) with zero hourly surprises.
                </p>
                <Link
                  href={`/schedule?source=vs-big4&leak=${encodeURIComponent(`${formatUsd(savingsVsFinal)} vs T&M Audit`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Lock in a fixed-fee audit with Richard ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-big4"
            metricLabel="Budget Saved vs. T&M"
            metricValue={formatUsd(savingsVsFinal)}
            headline="Zero Hourly Meters. Zero Change Orders. Clear Numbers in 14 Days."
            subheadline={`Review the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} audit workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or schedule your fixed-fee audit.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CFO &amp; Deal Team Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What finance leaders clarify before approving Big-4 tech advisory hours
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
