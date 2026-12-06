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

function formatSignedUsd(value: number): string {
  const rounded = Math.round(value);
  if (rounded === 0) return formatUsd(0);
  return rounded < 0 ? `-${formatUsd(Math.abs(rounded))}` : formatUsd(rounded);
}

const MIGRATION_RULES = [
  {
    step: 'RULE 01 · PROTECT THE RENEWAL FLOOR',
    title: 'Convert Legacy Seat Totals Into a Platform Minimum',
    detail:
      'At renewal, anchor the account to a steady annual platform fee instead of letting a 20% headcount reduction automatically chop your contract value.',
  },
  {
    step: 'RULE 02 · PICK ONE VOLUME METER BUYERS TRUST',
    title: 'Meter Work Completed, Not Raw Back-End Units',
    detail:
      'CFOs and VPs of Operations gladly approve tiers priced by processed documents, resolved support cases, or active projects because those numbers match their own board reports.',
  },
  {
    step: 'RULE 03 · SEND SOFT ALERTS AT 80% USAGE',
    title: 'Turn Heavy Usage Into Planned Mid-Year Upgrades',
    detail:
      'When an account crosses 80% of its annual band in Month 7, your account manager opens a clean tier-up conversation instead of hitting finance with surprise overage bills.',
  },
];

export default function SeatVsUsageExpansionClient({ faqs }: { faqs: FaqEntry[] }) {
  const [annualContract, setAnnualContract] = useState<number>(100000);
  const [seatCutPct, setSeatCutPct] = useState<number>(20);
  const [workloadGrowthPct, setWorkloadGrowthPct] = useState<number>(80);
  const [baseAiCostPct, setBaseAiCostPct] = useState<number>(15);
  const [hybridStepPer50Pct, setHybridStepPer50Pct] = useState<number>(18);

  const year1AiCost = Math.round((annualContract * baseAiCostPct) / 100);
  const year1Profit = annualContract - year1AiCost;

  const year2AiCost = Math.round(year1AiCost * (1 + workloadGrowthPct / 100));
  const year2SeatRev = Math.round(annualContract * (1 - seatCutPct / 100));
  const year2SeatProfit = year2SeatRev - year2AiCost;

  const hybridUpliftRatio = (workloadGrowthPct / 50) * (hybridStepPer50Pct / 100);
  const year2HybridRev = Math.round(annualContract * (1 + hybridUpliftRatio));
  const year2HybridProfit = year2HybridRev - year2AiCost;

  const profitSwing = year2HybridProfit - year2SeatProfit;
  const seatNrrPct = annualContract > 0 ? Math.round((year2SeatRev / annualContract) * 100) : 0;
  const hybridNrrPct = annualContract > 0 ? Math.round((year2HybridRev / annualContract) * 100) : 0;
  const sprintFee = ADVISORY_OFFERS.SPRINT_14D_USD;

  const cols = [
    { label: 'Year-1 Baseline', sub: '100% NRR', value: year1Profit, color: '#29473b' },
    {
      label: 'Year-2 Pure Seats',
      sub: `${seatNrrPct}% NRR`,
      value: year2SeatProfit,
      color: year2SeatProfit < year1Profit ? '#9f1239' : '#b77a35',
    },
    { label: 'Year-2 Hybrid Tiers', sub: `${hybridNrrPct}% NRR`, value: year2HybridProfit, color: '#162e26' },
  ];

  const maxAbs = Math.max(
    ...cols.map((c) => Math.abs(c.value)),
    annualContract,
    1
  );
  const hasNegative = cols.some((c) => c.value < 0);
  const zeroY = hasNegative ? 148 : 182;
  const maxPosH = hasNegative ? 105 : 138;
  const maxNegH = 44;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DEEP FOREST EXECUTIVE BANNER */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated December 2026 · Net Retention &amp; Renewal Expansion Comparison
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-white mb-5">
                  Pure per-seat expansion breaks the moment your AI helps customers shrink headcount.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-100 mb-7 max-w-3xl">
                  For fifteen years, software CFOs relied on customers adding seats every year to
                  drive renewal growth. Now your customer&apos;s VP of Operations runs twice the work
                  with fewer logins, shrinking your seat invoice while pushing your monthly AI bill
                  higher. I redesign renewal pricing into clean platform-plus-usage tiers in{' '}
                  {ADVISORY_OFFERS.SPRINT_14D_DAYS} days for {formatUsd(sprintFee)} flat.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#expansion-model-calc" className="button button-gold">
                    Compare Year-2 renewal profit ↗
                  </a>
                  <Link
                    href="/schedule?source=seat-vs-usage-expansion"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
                  >
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pricing session
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/10 border border-white/15 rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6] block mb-2">
                  SURVEY FIRM VS. 14-DAY ROLLOUT
                </span>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-3">
                  <strong>Hire Pricing I/O or Simon-Kucher</strong> when you have three months for
                  multi-segment buyer survey panels across hundreds of prospects.
                </p>
                <p className="text-[14px] leading-relaxed text-zinc-200 m-0">
                  <strong>Bring me in directly</strong> when seat downsizing is already hitting
                  renewals and your CFO needs hybrid usage bands live next month.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE 3-COLUMN RENEWAL GROSS PROFIT COMPARATOR SVG */}
        <section id="expansion-model-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE RENEWAL GROSS PROFIT COMPARATOR (YOUR CONTRACT NUMBERS)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Model one renewal when customer seats drop and automated work climbs
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                All 5 assumptions are editable to match your real renewal book
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 235"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live three-column comparison of Year-1 baseline gross profit, Year-2 pure per-seat renewal gross profit, and Year-2 hybrid usage-tier gross profit"
                  >
                    <title>Year-1 vs Year-2 pure seat and hybrid usage tier annual gross profit</title>

                    <line x1={48} y1={zeroY} x2={556} y2={zeroY} stroke="#a1a1aa" strokeWidth="1.2" />
                    <text x={48} y={zeroY - 5} fill="#71717a" fontSize="10" fontFamily="var(--mono)">
                      $0
                    </text>

                    {cols.map((col, idx) => {
                      const colW = 118;
                      const x = 88 + idx * 158;
                      const isNeg = col.value < 0;
                      const h =
                        col.value === 0
                          ? 4
                          : isNeg
                            ? Math.min(maxNegH, Math.max(8, (Math.abs(col.value) / maxAbs) * maxNegH))
                            : Math.min(maxPosH, Math.max(8, (col.value / maxAbs) * maxPosH));
                      const y = isNeg ? zeroY : zeroY - h;
                      const valLabelY = isNeg ? zeroY + h + 14 : y - 8;

                      return (
                        <g key={col.label}>
                          <motion.rect
                            x={x}
                            width={colW}
                            rx={6}
                            initial={false}
                            animate={{ y, height: h, fill: col.color }}
                            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                          />
                          <text
                            x={x + colW / 2}
                            y={valLabelY}
                            textAnchor="middle"
                            fill={isNeg ? '#9f1239' : '#18181b'}
                            fontSize="12"
                            fontWeight="700"
                            fontFamily="var(--mono)"
                          >
                            {formatSignedUsd(col.value)}
                          </text>
                          <text
                            x={x + colW / 2}
                            y={212}
                            textAnchor="middle"
                            fill="#18181b"
                            fontSize="11"
                            fontWeight="700"
                            fontFamily="var(--sans)"
                          >
                            {col.label}
                          </text>
                          <text
                            x={x + colW / 2}
                            y={227}
                            textAnchor="middle"
                            fill="#52525b"
                            fontSize="10"
                            fontFamily="var(--mono)"
                          >
                            {col.sub}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="exp-contract">Starting annual contract</label>
                      <span className="font-mono text-[var(--forest)] shrink-0 whitespace-nowrap">
                        {formatUsd(annualContract)}/yr
                      </span>
                    </div>
                    <input
                      id="exp-contract"
                      type="range"
                      min={20000}
                      max={500000}
                      step={10000}
                      value={annualContract}
                      onChange={(e) => setAnnualContract(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="exp-seat-cut">Customer seat cut at renewal</label>
                      <span className="font-mono text-rose-800 shrink-0 whitespace-nowrap">
                        -{seatCutPct}%
                      </span>
                    </div>
                    <input
                      id="exp-seat-cut"
                      type="range"
                      min={0}
                      max={45}
                      step={5}
                      value={seatCutPct}
                      onChange={(e) => setSeatCutPct(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="exp-workload">Customer AI workload growth</label>
                      <span className="font-mono text-[var(--gold)] shrink-0 whitespace-nowrap">
                        +{workloadGrowthPct}%
                      </span>
                    </div>
                    <input
                      id="exp-workload"
                      type="range"
                      min={0}
                      max={200}
                      step={10}
                      value={workloadGrowthPct}
                      onChange={(e) => setWorkloadGrowthPct(Number(e.target.value))}
                      className="w-full accent-[var(--gold)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="exp-ai-cost">Year-1 AI delivery cost share</label>
                      <span className="font-mono text-rose-800 shrink-0 whitespace-nowrap">
                        {baseAiCostPct}%
                      </span>
                    </div>
                    <input
                      id="exp-ai-cost"
                      type="range"
                      min={5}
                      max={35}
                      step={1}
                      value={baseAiCostPct}
                      onChange={(e) => setBaseAiCostPct(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="exp-hybrid-step">Hybrid usage-tier step per +50% customer workload</label>
                      <span className="font-mono text-[var(--forest)] shrink-0 whitespace-nowrap">
                        +{hybridStepPer50Pct}%
                      </span>
                    </div>
                    <input
                      id="exp-hybrid-step"
                      type="range"
                      min={5}
                      max={30}
                      step={1}
                      value={hybridStepPer50Pct}
                      onChange={(e) => setHybridStepPer50Pct(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  YOUR RENEWAL PROFIT SWING
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Annual Profit Protected
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest)]">
                      {formatSignedUsd(profitSwing)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Year-2 AI Bill
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {formatUsd(year2AiCost)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-5">
                  {seatCutPct === 0 && workloadGrowthPct === 0
                    ? `With zero seat shrinkage and zero workload growth, both models hold annual gross profit steady at ${formatUsd(year1Profit)}. Drag the seat-cut or workload sliders to see how AI automation splits pure seat billing from hybrid usage tiers.`
                    : `Under pure per-seat billing, a ${seatCutPct}% seat reduction paired with +${workloadGrowthPct}% automated volume moves this renewal's gross profit from ${formatUsd(year1Profit)} to ${formatSignedUsd(year2SeatProfit)}. Switching to a platform floor plus usage tiers moves gross profit to ${formatSignedUsd(year2HybridProfit)}, a ${formatSignedUsd(profitSwing)} swing on a single account.`}
                </p>
                <Link
                  href={`/schedule?source=seat-vs-usage-expansion&leak=${encodeURIComponent(`${formatSignedUsd(profitSwing)}/yr Per-Account Swing`)}`}
                  className="button button-gold w-full justify-center"
                >
                  Rebuild your renewal tiers in 14 days ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. THREE MIGRATION RULES & CROSS-LINKS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <p className="eyebrow">
            <i /> Renewal Migration Playbook
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
            Three pricing changes that stop AI efficiency from cutting your own renewal check
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {MIGRATION_RULES.map((item) => (
              <div key={item.step} className="bg-white border border-[var(--line)] rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-2">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl font-medium text-[var(--ink)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[var(--muted)] m-0">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[var(--paper2)] border border-[var(--line)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-[var(--ink)]">
              Comparing AI pricing consulting firms or testing free-trial margin bleed?
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/advisory-vs-monetizely-pricingio" className="hover:underline">
                Richard Ewing vs. Monetizely &amp; Pricing I/O ↗
              </Link>
              <Link href="/compare/ai-pricing-consulting-alternatives" className="hover:underline">
                All 5 Pricing Consulting Options ↗
              </Link>
              <Link href="/compare/freemium-vs-free-trial-ai-pricing" className="hover:underline">
                Freemium vs. Free Trial Bleed ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="seat-vs-usage-expansion"
            metricLabel="Per-Account Renewal Profit Swing"
            metricValue={formatSignedUsd(profitSwing)}
            headline="Protect Net Retention Before Seat Downsizing Hits Renewal"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pricing teardown, or run the ${formatUsd(sprintFee)} 14-day pricing sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CFO &amp; Head of Sales Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions finance and revenue leaders ask about seat versus usage expansion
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
