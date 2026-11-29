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

export default function VsBainClient({ faqs }: { faqs: FaqEntry[] }) {
  const [targetRevM, setTargetRevM] = useState<number>(30);
  const [reportedMarginPct, setReportedMarginPct] = useState<number>(72);
  const [unpricedDragPct, setUnpricedDragPct] = useState<number>(9);

  const reportedGrossProfitM = targetRevM * (reportedMarginPct / 100);
  const dragDollarsM = targetRevM * (unpricedDragPct / 100);
  const realGrossProfitM = Math.max(0, reportedGrossProfitM - dragDollarsM);
  const realMarginPct = Math.max(0, reportedMarginPct - unpricedDragPct);
  const dragDollars = Math.round(dragDollarsM * 1_000_000);
  const auditFee = ADVISORY_OFFERS.PE_AUDIT_14D_USD;

  // Dynamic 4-column waterfall SVG heights (base y=170, max height=130)
  const scaleH = (valM: number) => Math.max(10, (valM / Math.max(targetRevM, 1)) * 130);
  const revH = scaleH(targetRevM);
  const repH = scaleH(reportedGrossProfitM);
  const dragH = scaleH(dragDollarsM);
  const realH = scaleH(realGrossProfitM);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. WARM EDITORIAL MASTHEAD */}
        <section className="bg-[#faf8f2] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
              Updated November 2026 · Commercial Market Diligence vs. Product Margin Reality
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-[var(--ink)] max-w-4xl mb-5">
              Customers can love a software product while every heavy account quietly drains EBITDA.
            </h1>
            <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] max-w-3xl mb-7">
              Bain &amp; Company excels at commercial market sizing, buyer surveys, and category
              share research on large buyouts. I step in for {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS}{' '}
              days ({formatUsd(auditFee)} fixed) so we verify whether the target&apos;s actual gross
              margin, AI delivery bills, and engineering payroll match the investment memo.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#bain-waterfall" className="button button-gold">
                Stress-test target gross profit live ↗
              </a>
              <Link href="/schedule?source=vs-bain" className="button button-outline">
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} deal-team check
              </Link>
            </div>
          </div>
        </section>

        {/* 02. LIVE 4-COLUMN GROSS PROFIT WATERFALL BRIDGE SVG */}
        <section id="bain-waterfall" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE GROSS PROFIT WATERFALL BRIDGE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              See what hidden AI &amp; custom-work drag does to slide-deck EBITDA
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 600 205"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live four-column gross profit bridge comparing reported software margin against real margin after unpriced AI and custom-work drag"
                  >
                    <title>Target revenue to real gross profit waterfall bridge</title>
                    <line x1={28} y1={170} x2={572} y2={170} stroke="#dfd9cd" strokeWidth={1.5} />

                    {/* Col 1: Target Revenue */}
                    <motion.rect
                      x={46}
                      width={96}
                      rx={6}
                      fill="#52525b"
                      initial={false}
                      animate={{ y: 170 - revH, height: revH }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={94} y={30} textAnchor="middle" fill="#1e2924" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                      ${targetRevM.toFixed(0)}M
                    </text>
                    <text x={94} y={190} textAnchor="middle" fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      REVENUE
                    </text>

                    {/* Col 2: Reported Gross Profit */}
                    <motion.rect
                      x={182}
                      width={96}
                      rx={6}
                      fill="#29473b"
                      initial={false}
                      animate={{ y: 170 - repH, height: repH }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={230} y={Math.max(30, 162 - repH)} textAnchor="middle" fill="#162e26" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                      ${reportedGrossProfitM.toFixed(1)}M ({reportedMarginPct}%)
                    </text>
                    <text x={230} y={190} textAnchor="middle" fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      DECK PROFIT
                    </text>

                    {/* Col 3: Unpriced AI & Custom Drag (floating waterfall drop) */}
                    <motion.rect
                      x={318}
                      width={96}
                      rx={6}
                      fill="#9f1239"
                      initial={false}
                      animate={{ y: 170 - repH, height: dragH }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={366} y={Math.max(30, 162 - repH)} textAnchor="middle" fill="#9f1239" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                      -${dragDollarsM.toFixed(1)}M
                    </text>
                    <text x={366} y={190} textAnchor="middle" fill="#9f1239" fontSize="10.5" fontFamily="var(--mono)">
                      HIDDEN DRAG
                    </text>

                    {/* Col 4: True Gross Profit */}
                    <motion.rect
                      x={454}
                      width={96}
                      rx={6}
                      fill="#b77a35"
                      initial={false}
                      animate={{ y: 170 - realH, height: realH }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={502} y={Math.max(30, 162 - realH)} textAnchor="middle" fill="#8a5a22" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                      ${realGrossProfitM.toFixed(1)}M ({realMarginPct}%)
                    </text>
                    <text x={502} y={190} textAnchor="middle" fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      REAL PROFIT
                    </text>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="bain-rev">Target annual revenue ($M)</label>
                      <span className="font-mono text-[var(--forest)]">${targetRevM}M ARR</span>
                    </div>
                    <input
                      id="bain-rev"
                      type="range"
                      min={5}
                      max={150}
                      step={5}
                      value={targetRevM}
                      onChange={(e) => setTargetRevM(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="bain-margin">Reported software gross margin</label>
                      <span className="font-mono text-[var(--forest)]">{reportedMarginPct}%</span>
                    </div>
                    <input
                      id="bain-margin"
                      type="range"
                      min={40}
                      max={85}
                      step={1}
                      value={reportedMarginPct}
                      onChange={(e) => setReportedMarginPct(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="bain-drag">Unpriced AI usage &amp; custom-work drag</label>
                      <span className="font-mono text-rose-800">-{unpricedDragPct} pts</span>
                    </div>
                    <input
                      id="bain-drag"
                      type="range"
                      min={2}
                      max={25}
                      step={1}
                      value={unpricedDragPct}
                      onChange={(e) => setUnpricedDragPct(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7 space-y-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block">
                  DEAL COMMITTEE REALITY CHECK
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Hidden Annual Drag
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      ${dragDollarsM.toFixed(1)}M
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Real Gross Margin
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {realMarginPct}%
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 m-0">
                  Keep Bain on commercial market sizing and buyer interviews. Bring me in for{' '}
                  {formatUsd(auditFee)} ({ADVISORY_OFFERS.PE_AUDIT_14D_DAYS} days) so we verify
                  whether {formatUsd(dragDollars)} of annual gross profit is quietly missing before
                  you wire funds.
                </p>
                <Link
                  href={`/schedule?source=vs-bain&leak=${encodeURIComponent(`$${dragDollarsM.toFixed(1)}M Margin Drag`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Verify your target&apos;s true margin in 14 days ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-bain"
            metricLabel="Unpriced Margin Exposure"
            metricValue={`$${dragDollarsM.toFixed(1)}M/yr`}
            headline="Verify Real Software Unit Profit Alongside Commercial Market Diligence"
            subheadline={`Review the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} diligence kit, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or run the ${formatUsd(auditFee)} 14-day audit.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Deal Partner Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions PE funds ask when pairing commercial and operator diligence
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
