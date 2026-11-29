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

export default function VsMckinseyClient({ faqs }: { faqs: FaqEntry[] }) {
  const [strategyQuote, setStrategyQuote] = useState<number>(180000);
  const [strategyWeeks, setStrategyWeeks] = useState<number>(10);
  const [ewingScope, setEwingScope] = useState<'build' | 'pe'>('pe');

  const ewingFee =
    ewingScope === 'pe' ? ADVISORY_OFFERS.PE_AUDIT_14D_USD : ADVISORY_OFFERS.BUILD_SPRINT_21D_USD;
  const ewingWeeks =
    ewingScope === 'pe' ? ADVISORY_OFFERS.PE_AUDIT_14D_WEEKS : ADVISORY_OFFERS.BUILD_SPRINT_21D_WEEKS;
  const cashRetained = Math.max(0, strategyQuote - ewingFee);
  const weeksFaster = Math.max(0, strategyWeeks - ewingWeeks);
  const feeMultiple = (strategyQuote / ewingFee).toFixed(1);

  // Proportional capital block widths inside SVG (max width 544)
  const maxQuote = Math.max(strategyQuote, ewingFee, 1);
  const strategyW = Math.max(40, (strategyQuote / maxQuote) * 544);
  const ewingW = Math.max(20, (ewingFee / maxQuote) * 544);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DARK FOREST SPLIT MASTHEAD */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated November 2026 · Global Strategy Firm vs. Hands-On Product Operator
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-white max-w-4xl mb-5">
              A board deck built by recent graduates will not catch a failing software margin.
            </h1>
            <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-200 max-w-3xl mb-8">
              McKinsey leads multi-continent reorganizations for global enterprises with thousands
              of staff. I work one-on-one with mid-market CEOs, CFOs, and deal partners for{' '}
              {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS} to {ADVISORY_OFFERS.BUILD_SPRINT_21D_DAYS} days (
              {formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)} to{' '}
              {formatUsd(ADVISORY_OFFERS.PE_AUDIT_14D_USD)} fixed) so we verify real customer
              profit and engineering debt without six-figure consulting cycles.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#mckinsey-blocks"
                style={{ color: '#09090b' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
              >
                Compare your proposal quote live ↗
              </a>
              <Link
                href="/schedule?source=vs-mckinsey"
                style={{ color: '#ffffff' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/30 !text-white font-semibold text-sm hover:bg-white/10 transition-colors min-h-[44px]"
              >
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} executive teardown
              </Link>
            </div>
          </div>
        </section>

        {/* 02. PROPORTIONAL CAPITAL & CALENDAR BLOCK COMPARATOR */}
        <section id="mckinsey-blocks" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE PROPORTIONAL CAPITAL &amp; SPEED BLOCKS
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Plug in the consulting proposal on your table
                </h2>
              </div>
              <div className="inline-flex rounded-xl bg-[var(--paper2)] p-1 border border-[var(--line)]">
                {([
                  ['pe', `14-Day PE Audit (${formatUsd(ADVISORY_OFFERS.PE_AUDIT_14D_USD)})`],
                  ['build', `21-Day Sprint (${formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)})`],
                ] as const).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={ewingScope === val}
                    onClick={() => setEwingScope(val)}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg min-h-[44px] sm:min-h-[36px] transition-colors ${
                      ewingScope === val ? 'text-white' : 'text-[var(--ink)]'
                    }`}
                  >
                    {ewingScope === val && (
                      <motion.span
                        layoutId="mck-scope-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-[var(--forest2)]"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 560 175"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live proportional capital and timeline bars comparing your quoted strategy proposal against Richard Ewing fixed scope"
                  >
                    <title>Proportional fee and timeline comparison</title>
                    <text x={8} y={22} fill="#1e2924" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">
                      Your Quoted Strategy Proposal ({strategyWeeks} weeks)
                    </text>
                    <text x={552} y={22} textAnchor="end" fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                      {formatUsd(strategyQuote)}
                    </text>
                    <rect x={8} y={32} width={544} height={32} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={32}
                      height={32}
                      rx={6}
                      fill="#52525b"
                      initial={false}
                      animate={{ width: strategyW }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={8} y={100} fill="#1e2924" fontSize="12.5" fontWeight="700" fontFamily="var(--sans)">
                      Richard Ewing Direct Fixed Scope ({ewingWeeks} weeks)
                    </text>
                    <text x={552} y={100} textAnchor="end" fill="#047857" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                      {formatUsd(ewingFee)}
                    </text>
                    <rect x={8} y={110} width={544} height={32} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={110}
                      height={32}
                      rx={6}
                      fill="#29473b"
                      initial={false}
                      animate={{ width: ewingW }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={8} y={165} fill="#8a5a22" fontSize="11.5" fontWeight="700" fontFamily="var(--mono)">
                      RATIO: {feeMultiple}X CAPITAL MULTIPLE · {weeksFaster} WEEKS EARLIER TO DECISION
                    </text>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="mck-quote">Strategy firm proposal budget on your desk</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(strategyQuote)}</span>
                    </div>
                    <input
                      id="mck-quote"
                      type="range"
                      min={40000}
                      max={500000}
                      step={10000}
                      value={strategyQuote}
                      onChange={(e) => setStrategyQuote(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="mck-weeks">Quoted calendar weeks until final presentation</label>
                      <span className="font-mono text-rose-800">{strategyWeeks} weeks</span>
                    </div>
                    <input
                      id="mck-weeks"
                      type="range"
                      min={4}
                      max={24}
                      step={1}
                      value={strategyWeeks}
                      onChange={(e) => setStrategyWeeks(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 space-y-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block">
                  HONEST FIT CHECK
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Capital Kept
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest2)]">
                      {formatUsd(cashRetained)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Faster Readout
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                      {weeksFaster} weeks
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] m-0">
                  Hire McKinsey when a global board needs fifty consultants across four continents.
                  For a focused software business or PE target, we inspect customer profit,
                  engineering debt, and AI cost floors in {ewingWeeks} weeks for {formatUsd(ewingFee)}{' '}
                  and keep {formatUsd(cashRetained)} inside your company.
                </p>
                <Link
                  href={`/schedule?source=vs-mckinsey&leak=${encodeURIComponent(`${formatUsd(cashRetained)} vs ${strategyWeeks}-Wk Study`)}`}
                  style={{ color: '#ffffff' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[var(--forest2)] !text-white font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Work directly with Richard Ewing ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-mckinsey"
            metricLabel="Capital Retained vs. Proposal"
            metricValue={formatUsd(cashRetained)}
            headline="Get Principal-Level Software Economics Without Six-Figure Overhead"
            subheadline={`Start with the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} kit, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or schedule your fixed-fee ${ewingWeeks}-week audit.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Board &amp; CFO Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What CEOs and directors ask before signing a global strategy proposal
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
