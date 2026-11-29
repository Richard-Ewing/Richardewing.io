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

export default function VsBablAiClient({ faqs }: { faqs: FaqEntry[] }) {
  const [quotedAuditFee, setQuotedAuditFee] = useState<number>(22000);
  const [monthlyAiBill, setMonthlyAiBill] = useState<number>(18000);
  const [overuseSharePct, setOveruseSharePct] = useState<number>(25);

  const monthlyUncappedBleed = Math.round(monthlyAiBill * (overuseSharePct / 100));
  const annualUncappedBleed = monthlyUncappedBleed * 12;
  const buildFee = ADVISORY_OFFERS.BUILD_SPRINT_21D_USD;
  const sprintFee = ADVISORY_OFFERS.SPRINT_14D_USD;
  const paybackDays =
    monthlyUncappedBleed > 0 ? Math.max(1, Math.round((sprintFee / monthlyUncappedBleed) * 30)) : 30;

  // Dual semicircular SVG gauge math (radius 64, circumference half = pi * 64 = 201.06)
  const halfCirc = Math.PI * 64;
  const bleedStroke = (overuseSharePct / 100) * halfCirc;
  // Right gauge fills proportionally to payback speed (faster payback -> fuller forest arc, bounded 10%..98%)
  const paybackSpeedFraction = Math.max(0.1, Math.min(0.98, 1 - Math.min(paybackDays, 90) / 100));
  const sprintStroke = paybackSpeedFraction * halfCirc;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. FRAMED PAPER2 MASTHEAD */}
        <section className="bg-[var(--paper2)] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="bg-white border border-[var(--line)] rounded-2xl p-7 sm:p-11">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                Updated November 2026 · Compliance Certification vs. Commercial Guardrails
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-[var(--ink)] max-w-4xl mb-5">
                Passing a bias audit will not stop an AI feature from giving away unauthorized
                refunds.
              </h1>
              <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] max-w-3xl mb-7">
                BABL AI performs independent algorithmic bias audits, NYC Local Law 144 hiring
                certifications, and auditor training. I work with your General Counsel and CFO for{' '}
                {ADVISORY_OFFERS.SPRINT_14D_DAYS} to {ADVISORY_OFFERS.BUILD_SPRINT_21D_DAYS} days (
                {formatUsd(sprintFee)} to {formatUsd(buildFee)}) to install hard spending ceilings,
                approval rules, and profit protection directly inside your product.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#babl-exposure" className="button button-gold">
                  Measure your commercial AI exposure ↗
                </a>
                <Link href="/schedule?source=vs-babl-ai" className="button button-outline">
                  Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} guardrail check
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 02. THREE-CARD ASYMMETRIC BENTO */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[var(--line)] rounded-2xl p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--forest)] block mb-2">
                WHEN TO CALL BABL AI
              </span>
              <h2 className="font-serif text-2xl text-[var(--ink)] mb-3">
                Legal employment &amp; bias sign-off
              </h2>
              <p className="text-[14.5px] leading-relaxed text-[var(--muted)] m-0">
                If you operate an automated hiring screener covered by NYC Local Law 144 or need an
                accredited outside compliance auditor to sign a regulatory fairness certificate,
                call BABL AI. That is their exact lane.
              </p>
            </div>

            <div className="bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                WHERE AUDITS STOP SHORT
              </span>
              <h2 className="font-serif text-2xl text-[var(--ink)] mb-3">
                Certificates do not check unit profit
              </h2>
              <p className="text-[14.5px] leading-relaxed text-[var(--muted)] m-0">
                I see compliance binders sitting on executive desks while the same AI product loses
                money every time a power user runs automated workflows overnight on an uncapped
                monthly contract.
              </p>
            </div>

            <div className="bg-[var(--forest2)] text-white rounded-2xl p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#f3e3c6] block mb-2">
                WHAT WE INSTALL TOGETHER
              </span>
              <h2 className="font-serif text-2xl text-white mb-3">
                Hard walls on cash and actions
              </h2>
              <p className="text-[14.5px] leading-relaxed text-zinc-100 m-0">
                In {ADVISORY_OFFERS.SPRINT_14D_DAYS} to {ADVISORY_OFFERS.BUILD_SPRINT_21D_DAYS}{' '}
                days we lock down per-customer usage caps, human sign-off rules for billing or
                refunds, and contract terms that keep gross margin intact.
              </p>
            </div>
          </div>
        </section>

        {/* 03. DUAL-ARC EXPOSURE & PAYBACK GAUGE SVG + USER CALCULATOR */}
        <section id="babl-exposure" className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE DUAL-GAUGE COMMERCIAL EXPOSURE CHECK
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Enter your audit quote and live AI bill to see payback speed
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 560 160"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live dual semicircular gauges showing share of uncapped AI bill exposure and fixed sprint fee relative to your audit quote"
                  >
                    <title>Live uncapped AI spend share versus sprint payback</title>
                    {/* Left Gauge: Overuse Share */}
                    <g transform="translate(140, 118)">
                      <path
                        d="M -64 0 A 64 64 0 0 1 64 0"
                        fill="none"
                        stroke="#dfd9cd"
                        strokeWidth={14}
                        strokeLinecap="round"
                      />
                      <motion.path
                        d="M -64 0 A 64 64 0 0 1 64 0"
                        fill="none"
                        stroke="#9f1239"
                        strokeWidth={14}
                        strokeLinecap="round"
                        strokeDasharray={`${halfCirc}`}
                        initial={false}
                        animate={{ strokeDashoffset: halfCirc - bleedStroke }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                      />
                      <text y={-14} textAnchor="middle" fill="#1e2924" fontSize="20" fontWeight="700" fontFamily="var(--serif)">
                        {overuseSharePct}%
                      </text>
                      <text y={18} textAnchor="middle" fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                        UNCAPPED BILL SHARE ({formatUsd(monthlyUncappedBleed)}/MO)
                      </text>
                    </g>

                    {/* Right Gauge: Fixed Sprint Ratio vs Quoted Audit */}
                    <g transform="translate(420, 118)">
                      <path
                        d="M -64 0 A 64 64 0 0 1 64 0"
                        fill="none"
                        stroke="#dfd9cd"
                        strokeWidth={14}
                        strokeLinecap="round"
                      />
                      <motion.path
                        d="M -64 0 A 64 64 0 0 1 64 0"
                        fill="none"
                        stroke="#29473b"
                        strokeWidth={14}
                        strokeLinecap="round"
                        strokeDasharray={`${halfCirc}`}
                        initial={false}
                        animate={{ strokeDashoffset: halfCirc - sprintStroke }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                      />
                      <text y={-14} textAnchor="middle" fill="#162e26" fontSize="20" fontWeight="700" fontFamily="var(--serif)">
                        {paybackDays}d
                      </text>
                      <text y={18} textAnchor="middle" fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                        EST. PAYBACK ON {formatUsd(sprintFee)} SPRINT
                      </text>
                    </g>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="babl-quote">Quoted external compliance audit fee</label>
                      <span className="font-mono text-[var(--forest)]">
                        {formatUsd(quotedAuditFee)}
                      </span>
                    </div>
                    <input
                      id="babl-quote"
                      type="range"
                      min={5000}
                      max={75000}
                      step={2500}
                      value={quotedAuditFee}
                      onChange={(e) => setQuotedAuditFee(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="babl-ai-bill">Your monthly customer AI vendor bill</label>
                      <span className="font-mono text-[var(--forest)]">
                        {formatUsd(monthlyAiBill)}/mo
                      </span>
                    </div>
                    <input
                      id="babl-ai-bill"
                      type="range"
                      min={2000}
                      max={80000}
                      step={1000}
                      value={monthlyAiBill}
                      onChange={(e) => setMonthlyAiBill(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="babl-overuse">
                        Share of AI spend coming from uncapped heavy users
                      </label>
                      <span className="font-mono text-rose-800">{overuseSharePct}%</span>
                    </div>
                    <input
                      id="babl-overuse"
                      type="range"
                      min={5}
                      max={60}
                      step={5}
                      value={overuseSharePct}
                      onChange={(e) => setOveruseSharePct(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  ANNUAL COMMERCIAL EXPOSURE
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Uncapped Spend / Yr
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {formatUsd(annualUncappedBleed)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Sprint Payback
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest2)]">
                      {paybackDays} days
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-5">
                  Even if your {formatUsd(quotedAuditFee)} bias audit comes back spotless,{' '}
                  {formatUsd(annualUncappedBleed)}/yr of uncapped usage still erodes your margin
                  until we install hard contract and product limits ({formatUsd(sprintFee)} or{' '}
                  {formatUsd(buildFee)} fixed).
                </p>
                <Link
                  href={`/schedule?source=vs-babl-ai&leak=${encodeURIComponent(`${formatUsd(annualUncappedBleed)}/yr Uncapped AI Spend`)}`}
                  style={{ color: '#ffffff' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[var(--forest2)] !text-white font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Lock down your commercial guardrails ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-12">
          <ScorecardCheckoutDrawer
            source="vs-babl-ai"
            metricLabel="Annual Uncapped Exposure"
            metricValue={formatUsd(annualUncappedBleed)}
            headline="Pair Regulatory Compliance With Real Profit Protection"
            subheadline={`Grab the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or ship hard spend and refund caps in 14 to 21 days.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Compliance &amp; Legal Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What compliance officers ask before ordering an outside AI audit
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
