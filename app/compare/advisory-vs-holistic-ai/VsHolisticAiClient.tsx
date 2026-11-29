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

export default function VsHolisticAiClient({ faqs }: { faqs: FaqEntry[] }) {
  const [goal, setGoal] = useState<'caps' | 'ma' | 'registry'>('caps');
  const [featureCount, setFeatureCount] = useState<number>(6);
  const [quotedSoftwareYr, setQuotedSoftwareYr] = useState<number>(36000);
  const [hoursPerFeatureYr, setHoursPerFeatureYr] = useState<number>(20);

  const internalHoursYr1 = featureCount * hoursPerFeatureYr;
  const ewingFee =
    goal === 'ma' ? ADVISORY_OFFERS.BUILD_SPRINT_21D_USD : ADVISORY_OFFERS.SPRINT_14D_USD;
  const ewingLabel =
    goal === 'ma'
      ? `${formatUsd(ewingFee)} (${ADVISORY_OFFERS.BUILD_SPRINT_21D_DAYS}-Day Sprint)`
      : `${formatUsd(ewingFee)} (${ADVISORY_OFFERS.SPRINT_14D_DAYS}-Day Sprint)`;
  const pickHolistic = goal === 'registry' && featureCount >= 12;
  const cashKeptYr1 = Math.max(0, quotedSoftwareYr - ewingFee);
  const maxBar = Math.max(quotedSoftwareYr, ewingFee, 1);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DARK FOREST EXECUTIVE MASTHEAD */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated November 2026 · Governance Software vs. Operator Guardrails
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-white max-w-4xl mb-5">
              A compliance dashboard flags AI risks on Tuesday. It still cannot fix your losing
              contracts on Wednesday.
            </h1>
            <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-200 max-w-3xl mb-8">
              Holistic AI sells enterprise compliance software built to document EU AI Act, ISO
              42001, and risk inventories across big organizations. I step in for{' '}
              {ADVISORY_OFFERS.SPRINT_14D_DAYS} to {ADVISORY_OFFERS.BUILD_SPRINT_21D_DAYS} days (
              {formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)} to{' '}
              {formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)} fixed) so we cap runaway customer
              usage bills, tighten refund rules, and remove M&amp;A dealbreakers with zero annual
              license.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#guardrail-check"
                style={{ color: '#09090b' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
              >
                Model your software quote vs. fix ↗
              </a>
              <Link
                href="/schedule?source=vs-holistic-ai"
                style={{ color: '#ffffff' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/30 !text-white font-semibold text-sm hover:bg-white/10 transition-colors min-h-[44px]"
              >
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} risk &amp; margin review
              </Link>
            </div>
          </div>
        </section>

        {/* 02. LIVE YEAR-1 CASH & UPKEEP BOUNDARY SVG */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <p className="eyebrow">
                  <i /> Where Compliance Ends And Profit Starts
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Logging an incident is not the same as stopping the bill
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                Chart scales live from your quote &amp; feature count below
              </span>
            </div>

            <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5 mb-6">
              <svg
                viewBox="0 0 640 165"
                className="w-full h-auto block"
                role="img"
                aria-label="Live Year-1 cost comparison between your quoted governance software license and Richard Ewing fixed guardrail sprint"
              >
                <title>Your quoted Year-1 software fee versus Richard Ewing fixed sprint</title>
                <text x={8} y={28} fill="#1e2924" fontSize="13" fontWeight="700" fontFamily="var(--sans)">
                  Quoted Annual Platform
                </text>
                <text x={8} y={44} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                  {formatUsd(quotedSoftwareYr)}/yr + {internalHoursYr1} staff hrs
                </text>
                <rect x={215} y={18} width={415} height={26} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                <motion.rect
                  x={215}
                  y={18}
                  height={26}
                  rx={6}
                  fill="#29473b"
                  initial={false}
                  animate={{ width: Math.max(24, (quotedSoftwareYr / maxBar) * 415) }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                />

                <text x={8} y={84} fill="#1e2924" fontSize="13" fontWeight="700" fontFamily="var(--sans)">
                  Richard Ewing Fixed Sprint
                </text>
                <text x={8} y={100} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                  {ewingLabel} · $0 renewal
                </text>
                <rect x={215} y={74} width={415} height={26} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                <motion.rect
                  x={215}
                  y={74}
                  height={26}
                  rx={6}
                  fill="#b77a35"
                  initial={false}
                  animate={{ width: Math.max(24, (ewingFee / maxBar) * 415) }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                />

                <text x={8} y={145} fill="#162e26" fontSize="12" fontWeight="700" fontFamily="var(--mono)">
                  YEAR-1 LICENSE DIFFERENCE ON YOUR NUMBERS: {formatUsd(cashKeptYr1)} KEPT IN CASH
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-[var(--paper2)] border border-[var(--line)]">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--forest)] block mb-1.5">
                  WHEN HOLISTIC AI WINS
                </span>
                <p className="text-[14.5px] leading-relaxed text-[var(--ink)] m-0">
                  If your General Counsel must keep an evergreen compliance binder for European
                  regulators, ISO 42001 auditors, and annual bias reports across dozens of internal
                  tools, buy Holistic AI. Ongoing software is built for permanent recordkeeping.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#faf8f2] border border-[var(--line)]">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gold)] block mb-1.5">
                  WHEN YOU CALL ME FIRST
                </span>
                <p className="text-[14.5px] leading-relaxed text-[var(--ink)] m-0">
                  Most mid-market software companies do not have a paperwork crisis. They have
                  customer-facing AI tools making unapproved refund promises, exposing wrong account
                  records, or running uncapped compute bills on flat contracts. We fix those before
                  you buy governance shelfware.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 03. INTERACTIVE 60-SECOND SUBSCRIPTION VS OPERATOR CHECK */}
        <section id="guardrail-check" className="max-w-[var(--max)] mx-auto px-[5vw] py-6">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              60-SECOND GOVERNANCE FIT CHECK
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Enter your quote and feature count to compare both options
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="block text-sm font-semibold text-[var(--ink)] mb-2">
                    Pick the fire burning on your desk right now
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {([
                      ['caps', 'Stop Uncapped Customer AI Bills'],
                      ['ma', 'Pre-Sale M&A Dealbreaker Cleanup'],
                      ['registry', 'Ongoing EU AI Act / ISO Registry'],
                    ] as const).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={goal === val}
                        onClick={() => setGoal(val)}
                        className={`px-4 py-2.5 text-xs font-semibold rounded-xl border transition-colors min-h-[44px] ${
                          goal === val
                            ? 'bg-[var(--forest2)] text-white border-[var(--forest2)]'
                            : 'bg-[var(--paper2)] text-[var(--ink)] border-[var(--line)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="holistic-quote">Quoted annual governance software license</label>
                    <span className="font-mono text-[var(--forest)]">
                      {formatUsd(quotedSoftwareYr)}/yr
                    </span>
                  </div>
                  <input
                    id="holistic-quote"
                    type="range"
                    min={10000}
                    max={100000}
                    step={2000}
                    value={quotedSoftwareYr}
                    onChange={(e) => setQuotedSoftwareYr(Number(e.target.value))}
                    className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="ai-features-count">Live AI features your company manages</label>
                    <span className="font-mono text-[var(--forest)]">{featureCount} features</span>
                  </div>
                  <input
                    id="ai-features-count"
                    type="range"
                    min={1}
                    max={25}
                    step={1}
                    value={featureCount}
                    onChange={(e) => setFeatureCount(Number(e.target.value))}
                    className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="upkeep-hrs">Internal upkeep hours per feature each year</label>
                    <span className="font-mono text-[var(--forest)]">
                      {hoursPerFeatureYr} hrs/feature
                    </span>
                  </div>
                  <input
                    id="upkeep-hrs"
                    type="range"
                    min={4}
                    max={40}
                    step={2}
                    value={hoursPerFeatureYr}
                    onChange={(e) => setHoursPerFeatureYr(Number(e.target.value))}
                    className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block mb-2">
                  HONEST RECOMMENDATION
                </span>
                <h3 className="font-serif text-2xl text-white mb-3">
                  {pickHolistic
                    ? 'Buy Holistic AI for permanent audit logging'
                    : `Install hard guardrails first: ${ewingLabel}`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Your Staff Upkeep / Yr
                    </span>
                    <span className="font-serif text-xl font-bold text-white">
                      {internalHoursYr1} hrs
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Year-1 Cash Kept
                    </span>
                    <span className="font-serif text-xl font-bold text-[#f3e3c6]">
                      {formatUsd(cashKeptYr1)}
                    </span>
                  </div>
                </div>
                <p className="text-[13.5px] leading-relaxed text-zinc-100 mb-5">
                  {pickHolistic
                    ? `With ${featureCount} live AI tools under formal regulatory review, your ${formatUsd(quotedSoftwareYr)}/yr platform quote and ${internalHoursYr1} staff upkeep hours make sense for permanent audit logs.`
                    : `Managing ${featureCount} features does not justify spending ${formatUsd(quotedSoftwareYr)}/yr on governance software before we lock down your pricing caps, refund limits, and data boundaries for ${formatUsd(ewingFee)}.`}
                </p>
                <Link
                  href={`/schedule?source=vs-holistic-ai&leak=${encodeURIComponent(`${formatUsd(cashKeptYr1)} Kept vs ${featureCount} Features`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Review your guardrails with Richard ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-12">
          <ScorecardCheckoutDrawer
            source="vs-holistic-ai"
            metricLabel="Zero Annual Lock-In"
            metricValue={`${formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)} to ${formatUsd(ADVISORY_OFFERS.BUILD_SPRINT_21D_USD)}`}
            headline="Install Hard Contract & Cost Guardrails Before Buying Compliance Software"
            subheadline={`Start with the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} executive workbook, bring your riskiest AI feature to a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} teardown, or ship full guardrails in 14 to 21 days.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Counsel &amp; CFO Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What legal and finance leaders ask before signing a governance contract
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
