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

export default function VsRsmClient({ faqs }: { faqs: FaqEntry[] }) {
  const [proposalBudget, setProposalBudget] = useState<number>(65000);
  const [proposalWeeks, setProposalWeeks] = useState<number>(10);
  const [weeklyInternalHours, setWeeklyInternalHours] = useState<number>(8);
  const [blendedHourly, setBlendedHourly] = useState<number>(225);

  const internalMeetingTax = proposalWeeks * weeklyInternalHours * blendedHourly;
  const totalConsultingLoaded = proposalBudget + internalMeetingTax;
  const ewingSprint = ADVISORY_OFFERS.SPRINT_14D_USD;
  const ewingInternalTax = ADVISORY_OFFERS.SPRINT_14D_WEEKS * 3 * blendedHourly;
  const totalEwingLoaded = ewingSprint + ewingInternalTax;
  const totalSavings = Math.max(0, totalConsultingLoaded - totalEwingLoaded);

  const maxCost = Math.max(totalConsultingLoaded, totalEwingLoaded, 1);
  const maxWks = Math.max(proposalWeeks, ADVISORY_OFFERS.SPRINT_14D_WEEKS, 1);
  const taxW = Math.min(560, Math.max(8, (internalMeetingTax / maxCost) * 580));
  const budgetW = Math.max(16, Math.min(580 - taxW, (proposalBudget / maxCost) * 580));

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. EXECUTIVE FOREST TOP BAND */}
        <section className="bg-[var(--forest)] text-white border-b border-white/15">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated November 2026 · National CPA Firm vs. Direct Product Operator
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-white max-w-4xl mb-5">
              Your accounting firm knows tax and SOX. Your product margin leak needs a software
              operator.
            </h1>
            <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-100 max-w-3xl mb-8">
              RSM US serves middle-market companies across statutory audit, tax, ERP, and
              enterprise governance programs. I work directly with you and your CFO for{' '}
              {ADVISORY_OFFERS.SPRINT_14D_DAYS} days ({formatUsd(ewingSprint)} fixed) to cut dead
              roadmap projects and fix leaking AI pricing without multi-layer consulting overhead.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#rsm-waterfall"
                style={{ color: '#09090b' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
              >
                Calculate true loaded consulting cost ↗
              </a>
              <Link
                href="/schedule?source=vs-rsm"
                style={{ color: '#ffffff' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/30 !text-white font-semibold text-sm hover:bg-white/10 transition-colors min-h-[44px]"
              >
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} CFO working session
              </Link>
            </div>
          </div>
        </section>

        {/* 02. LIVE DYNAMIC GANTT & LOADED COST WATERFALL SVG */}
        <section id="rsm-waterfall" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE GANTT &amp; TRUE LOADED COST COMPARATOR
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Add your proposal fee plus your own team&apos;s meeting hours
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 600 205"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live Gantt timeline and loaded cash waterfall comparing your consulting proposal against Richard Ewing 14-day sprint"
                  >
                    <title>Live calendar weeks and loaded cost comparison</title>
                    {/* Calendar Gantt */}
                    <text x={8} y={18} fill="#1e2924" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Calendar Weeks: Proposal ({proposalWeeks} wks) vs. Ewing ({ADVISORY_OFFERS.SPRINT_14D_WEEKS} wks)
                    </text>
                    <rect x={8} y={26} width={580} height={16} rx={4} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={26}
                      height={16}
                      rx={4}
                      fill="#52525b"
                      initial={false}
                      animate={{ width: Math.max(24, (proposalWeeks / maxWks) * 580) }}
                      transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                    />
                    <rect x={8} y={48} width={580} height={16} rx={4} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={48}
                      height={16}
                      rx={4}
                      fill="#b77a35"
                      initial={false}
                      animate={{ width: Math.max(24, (ADVISORY_OFFERS.SPRINT_14D_WEEKS / maxWks) * 580) }}
                      transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                    />

                    {/* Stacked Fee + Meeting Tax Waterfall */}
                    <text x={8} y={102} fill="#1e2924" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Loaded Cost (Fee + Internal Staff Hours): {formatUsd(totalConsultingLoaded)} vs.{' '}
                      {formatUsd(totalEwingLoaded)}
                    </text>
                    <rect x={8} y={112} width={580} height={24} rx={5} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={112}
                      height={24}
                      rx={5}
                      fill="#29473b"
                      initial={false}
                      animate={{ width: budgetW }}
                      transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                    />
                    <motion.rect
                      y={112}
                      height={24}
                      rx={4}
                      fill="#9f1239"
                      initial={false}
                      animate={{
                        x: 8 + budgetW,
                        width: taxW,
                      }}
                      transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                    />

                    <rect x={8} y={144} width={580} height={24} rx={5} fill="#ffffff" stroke="#dfd9cd" />
                    <motion.rect
                      x={8}
                      y={144}
                      height={24}
                      rx={5}
                      fill="#b77a35"
                      initial={false}
                      animate={{ width: Math.max(20, (totalEwingLoaded / maxCost) * 580) }}
                      transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                    />

                    <text x={8} y={192} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      FOREST: EXTERNAL FEE · CRIMSON: INTERNAL MEETING TAX ({formatUsd(internalMeetingTax)})
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="rsm-budget">Proposed consulting fee</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(proposalBudget)}</span>
                    </div>
                    <input
                      id="rsm-budget"
                      type="range"
                      min={20000}
                      max={250000}
                      step={5000}
                      value={proposalBudget}
                      onChange={(e) => setProposalBudget(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="rsm-weeks">Proposed timeline (weeks)</label>
                      <span className="font-mono text-[var(--forest)]">{proposalWeeks} weeks</span>
                    </div>
                    <input
                      id="rsm-weeks"
                      type="range"
                      min={4}
                      max={24}
                      step={1}
                      value={proposalWeeks}
                      onChange={(e) => setProposalWeeks(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="rsm-hours">Staff hours in status calls / wk</label>
                      <span className="font-mono text-rose-800">{weeklyInternalHours} hrs/wk</span>
                    </div>
                    <input
                      id="rsm-hours"
                      type="range"
                      min={2}
                      max={20}
                      step={1}
                      value={weeklyInternalHours}
                      onChange={(e) => setWeeklyInternalHours(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="rsm-rate">Your blended hourly staff cost</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(blendedHourly)}/hr</span>
                    </div>
                    <input
                      id="rsm-rate"
                      type="range"
                      min={100}
                      max={500}
                      step={25}
                      value={blendedHourly}
                      onChange={(e) => setBlendedHourly(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 space-y-5">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                    LOADED COST SUMMARY
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                      <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                        Hidden Meeting Tax
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                        {formatUsd(internalMeetingTax)}
                      </span>
                    </div>
                    <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                      <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                        Loaded Cash Kept
                      </span>
                      <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest2)]">
                        {formatUsd(totalSavings)}
                      </span>
                    </div>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[var(--ink)] m-0">
                    Keep RSM US on your statutory audit, tax, and SOX controls. Bring me in for{' '}
                    {formatUsd(ewingSprint)} when you want pricing tiers and dead engineering spend
                    settled in two weeks instead of feeding a {proposalWeeks}-week consulting
                    steering committee.
                  </p>
                </div>

                <Link
                  href={`/schedule?source=vs-rsm&leak=${encodeURIComponent(`${formatUsd(totalSavings)} Loaded Cost Saved`)}`}
                  style={{ color: '#ffffff' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[var(--forest2)] !text-white font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Run a direct 14-day sprint with me ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-rsm"
            metricLabel="Loaded Cost Difference"
            metricValue={formatUsd(totalSavings)}
            headline="Leave Tax & SOX With Your CPA Firm. Fix Product Margins in 14 Days."
            subheadline={`Review the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} CFO kit, bring your price sheet to a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or book the ${formatUsd(ewingSprint)} 14-day sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CFO &amp; Audit Committee Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              How middle-market finance teams split work between RSM and Richard Ewing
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
