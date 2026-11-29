'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import FAQItem from '@/app/components/FAQItem';
import ScorecardCheckoutDrawer from '@/app/components/ScorecardCheckoutDrawer';

interface FaqEntry {
  q: string;
  a: string;
}

export default function VsHolisticAiClient({ faqs }: { faqs: FaqEntry[] }) {
  const [goal, setGoal] = useState<'caps' | 'ma' | 'registry'>('caps');
  const [featureCount, setFeatureCount] = useState<number>(6);

  const internalHoursYr1 = featureCount * 24 + 90;
  const recommendedFee = goal === 'ma' ? '$7,500 (21-Day Sprint)' : '$2,500 (14-Day Sprint)';
  const pickHolistic = goal === 'registry' && featureCount >= 12;

  const laneSteps =
    goal === 'registry'
      ? [
          { title: '1. Inventory', sub: 'Log every internal tool', w: 96, color: '#29473b' },
          { title: '2. Policy Binder', sub: 'EU AI Act & ISO logs', w: 94, color: '#29473b' },
          { title: '3. Spend Caps', sub: 'Contract & margin walls', w: 34, color: '#b77a35' },
        ]
      : [
          { title: '1. Inventory', sub: 'Audit live customer tools', w: 86, color: '#52525b' },
          { title: '2. Refund Rules', sub: 'Stop unapproved promises', w: 96, color: '#047857' },
          { title: '3. Spend Caps', sub: 'Hard per-account ceiling', w: 98, color: '#b77a35' },
        ];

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
              42001, and risk inventories across big organizations. I step in for 14 to 21 days
              ($2,500 to $7,500 fixed) to cap runaway customer usage bills, tighten refund rules,
              and remove M&amp;A dealbreakers with zero annual license.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#guardrail-check"
                style={{ color: '#09090b' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
              >
                Check software vs. operator fit ↗
              </a>
              <Link
                href="/schedule?source=vs-holistic-ai"
                style={{ color: '#ffffff' }}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/30 !text-white font-semibold text-sm hover:bg-white/10 transition-colors min-h-[44px]"
              >
                Book a $450 risk &amp; margin review
              </Link>
            </div>
          </div>
        </section>

        {/* 02. COMPLIANCE REGISTRY VS COMMERCIAL GUARDRAIL BOUNDARY SVG */}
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
                Source baseline: Holistic AI public platform scope (Nov 2026)
              </span>
            </div>

            <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5 mb-6">
              <svg
                viewBox="0 0 640 165"
                className="w-full h-auto block"
                role="img"
                aria-label="Three-stage comparison between compliance inventory and commercial guardrails"
              >
                <title>Compliance registry coverage versus hard commercial guardrails</title>
                {laneSteps.map((step, i) => {
                  const y = 12 + i * 50;
                  return (
                    <g key={step.title}>
                      <text x={8} y={y + 18} fill="#1e2924" fontSize="13" fontWeight="700" fontFamily="var(--sans)">
                        {step.title}
                      </text>
                      <text x={8} y={y + 34} fill="#52525b" fontSize="11" fontFamily="var(--sans)">
                        {step.sub}
                      </text>
                      <rect x={185} y={y + 10} width={445} height={24} rx={6} fill="#ffffff" stroke="#dfd9cd" />
                      <motion.rect
                        x={185}
                        y={y + 10}
                        height={24}
                        rx={6}
                        fill={step.color}
                        initial={false}
                        animate={{ width: (step.w / 100) * 445 }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20, delay: i * 0.06 }}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-[var(--paper2)] border border-[var(--line)]">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--forest)] block mb-1.5">
                  WHEN HOLISTIC AI WINS
                </span>
                <p className="text-[14.5px] leading-relaxed text-[var(--ink)] m-0">
                  If your General Counsel must keep an evergreen compliance binder for European
                  regulators, ISO 42001 auditors, and annual bias reports across forty internal
                  models, buy Holistic AI. Ongoing software is built for permanent recordkeeping.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#faf8f2] border border-[var(--line)]">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gold)] block mb-1.5">
                  WHEN YOU CALL ME FIRST
                </span>
                <p className="text-[14.5px] leading-relaxed text-[var(--ink)] m-0">
                  Most mid-market software companies do not have a paperwork crisis. They have
                  customer-facing AI tools making unapproved refund promises, exposing wrong account
                  records, or running uncapped compute bills on flat contracts. Fix those before
                  buying governance shelfware.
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
              Do you need an annual software license or a 14-day fix?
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
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block mb-2">
                  HONEST RECOMMENDATION
                </span>
                <h3 className="font-serif text-2xl text-white mb-3">
                  {pickHolistic
                    ? 'Buy Holistic AI for permanent audit logging'
                    : `Install hard guardrails first: ${recommendedFee}`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Est. Staff Upkeep / Yr
                    </span>
                    <span className="font-serif text-xl font-bold text-white">
                      {internalHoursYr1} hrs
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Ewing Sprint Fee
                    </span>
                    <span className="font-serif text-xl font-bold text-[#f3e3c6]">
                      {goal === 'ma' ? '$7,500' : '$2,500'}
                    </span>
                  </div>
                </div>
                <p className="text-[13.5px] leading-relaxed text-zinc-100 mb-5">
                  {pickHolistic
                    ? `With ${featureCount} live AI tools under formal regulatory review, an ongoing platform justifies the internal staff hours (${internalHoursYr1} hrs/yr) to maintain continuous audit trails.`
                    : `Managing ${featureCount} features does not justify an annual governance subscription before your pricing caps, refund limits, and data boundaries are fixed.`}
                </p>
                <Link
                  href={`/schedule?source=vs-holistic-ai&leak=${encodeURIComponent(`${featureCount} AI Features (${goal})`)}`}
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
            metricValue="$2,500 to $7,500"
            headline="Install Hard Contract & Cost Guardrails Before Buying Compliance Software"
            subheadline="Start with the $29 executive workbook, bring your riskiest AI feature to a $450 teardown, or ship full guardrails in 14 to 21 days."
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
