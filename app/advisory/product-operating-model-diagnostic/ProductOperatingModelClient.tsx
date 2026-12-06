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

const OPERATING_GATES = [
  {
    step: 'GATE 01 · KILL PROTOTYPE BLINDNESS',
    title: 'Price the Running Bill Before Writing Production Code',
    detail:
      'A prototype proves a screen can click together in two hours. Before an Engineering Manager assigns a sprint, require one line showing expected monthly customer revenue minus expected monthly AI computing bills.',
  },
  {
    step: 'GATE 02 · STOP SALES-FLOOR FORKS',
    title: 'Put a Hard Quarterly Cap on One-Off Account Favors',
    detail:
      'Uncontrolled executive promises to individual enterprise prospects turn product teams into unpaid custom shops. Give sales a fixed percentage budget and route every custom request through CFO margin sign-off.',
  },
  {
    step: 'GATE 03 · MEASURE CASH PER SQUAD',
    title: 'Replace Velocity Points With Quarterly Payroll Return',
    detail:
      'Story points and shipped ticket counts let teams look busy while gross margin drops. Tie each product squad directly to retained revenue, expansion dollars, or measurable support cost reduction.',
  },
];

export default function ProductOperatingModelClient({ faqs }: { faqs: FaqEntry[] }) {
  const [headcount, setHeadcount] = useState<number>(28);
  const [avgLoadedPay, setAvgLoadedPay] = useState<number>(175000);
  const [maintenancePct, setMaintenancePct] = useState<number>(35);
  const [prototypeWastePct, setPrototypeWastePct] = useState<number>(25);

  const clampedProtoPct = Math.min(prototypeWastePct, 95 - maintenancePct);
  const revenuePct = Math.max(5, 100 - maintenancePct - clampedProtoPct);

  const quarterlyPayroll = Math.round((headcount * avgLoadedPay) / 4);
  const maintenanceDollars = Math.round((quarterlyPayroll * maintenancePct) / 100);
  const protoDollars = Math.round((quarterlyPayroll * clampedProtoPct) / 100);
  const revenueDollars = Math.max(0, quarterlyPayroll - maintenanceDollars - protoDollars);
  const trappedQuarterly = maintenanceDollars + protoDollars;
  const sprintFee = ADVISORY_OFFERS.SPRINT_14D_USD;

  const trackMaxW = 470;
  const startX = 65;
  const revW = Math.max(10, (revenuePct / 100) * trackMaxW);
  const maintW = Math.max(0, (maintenancePct / 100) * trackMaxW);
  const protoW = Math.max(0, trackMaxW - revW - maintW);

  const maxCompare = Math.max(protoDollars, sprintFee, 1);
  const wasteBarW = protoDollars === 0 ? 0 : Math.min(trackMaxW, Math.max(14, (protoDollars / maxCompare) * trackMaxW));
  const sprintBarW = Math.min(trackMaxW, Math.max(12, (sprintFee / maxCompare) * trackMaxW));

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DEEP FOREST EXECUTIVE BANNER */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated December 2026 · Product &amp; Engineering Operating Model Audit
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-white mb-5">
                  Fast AI prototypes do not fix a product operating model that burns half its payroll on rework.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-100 mb-7 max-w-3xl">
                  Your product managers can pass every textbook discovery quiz and build five shiny AI
                  demos before lunch, yet quarterly earnings still stall when engineering payroll sits
                  trapped inside bug fixes and unpriced sales favors. I work directly with your CEO,
                  VP of Product, and Engineering Manager for {ADVISORY_OFFERS.SPRINT_14D_DAYS} days at{' '}
                  {formatUsd(sprintFee)} flat to cut dead work and wire profit gates before next
                  quarter starts.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#operating-model-calc" className="button button-gold">
                    Audit your quarterly payroll split ↗
                  </a>
                  <Link
                    href="/schedule?source=product-model-diagnostic"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
                  >
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} backlog teardown
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/10 border border-white/15 rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6] block mb-2">
                  COACHING VS. BACKLOG SURGERY
                </span>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-3">
                  <strong>Hire SVPG or Product Institute</strong> when your core product already earns
                  clean margin and you want multi-quarter team coaching or self-paced PM courses.
                </p>
                <p className="text-[14px] leading-relaxed text-zinc-200 m-0">
                  <strong>Bring me in first</strong> when trapped engineering payroll and unpriced
                  AI prototypes are hurting cash flow right now and cannot wait two quarters.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE QUARTERLY R&D PAYROLL ALLOCATION SVG */}
        <section id="operating-model-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE R&amp;D PAYROLL ALLOCATION DIAGNOSTIC (YOUR TEAM NUMBERS)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  See how much quarterly product payroll actually reaches paying customers
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                Adjust headcount, pay, maintenance drag, and unpriced demo load
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 230"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live stacked quarterly R&D payroll allocation comparing revenue-earning work, maintenance drag, and unpriced prototypes against a 14-day fixed reset sprint"
                  >
                    <title>Quarterly R&amp;D payroll allocation and prototype drag</title>

                    {/* Legend */}
                    <rect x={startX} y={12} width={11} height={11} rx={2} fill="#29473b" />
                    <text x={startX + 16} y={22} fill="#18181b" fontSize="10.5" fontWeight="600" fontFamily="var(--sans)">
                      Revenue Work ({revenuePct}%)
                    </text>
                    <rect x={210} y={12} width={11} height={11} rx={2} fill="#b77a35" />
                    <text x={226} y={22} fill="#18181b" fontSize="10.5" fontWeight="600" fontFamily="var(--sans)">
                      Bug &amp; Rework ({maintenancePct}%)
                    </text>
                    <rect x={375} y={12} width={11} height={11} rx={2} fill="#9f1239" />
                    <text x={391} y={22} fill="#18181b" fontSize="10.5" fontWeight="600" fontFamily="var(--sans)">
                      Unpriced Demos ({clampedProtoPct}%)
                    </text>

                    {/* Track 1: Stacked Quarterly Payroll */}
                    <text x={startX} y={56} fill="#18181b" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Quarterly Product &amp; Eng Payroll: {formatUsd(quarterlyPayroll)}
                    </text>
                    <rect x={startX} y={64} width={trackMaxW} height={32} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={64}
                      height={32}
                      rx={4}
                      initial={false}
                      animate={{ width: revW }}
                      fill="#29473b"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.rect
                      y={64}
                      height={32}
                      rx={2}
                      initial={false}
                      animate={{ x: startX + revW, width: maintW }}
                      fill="#b77a35"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.rect
                      y={64}
                      height={32}
                      rx={4}
                      initial={false}
                      animate={{ x: startX + revW + maintW, width: protoW }}
                      fill="#9f1239"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={startX} y={112} fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      Earning: {formatUsd(revenueDollars)} · Trapped: {formatUsd(trappedQuarterly)}/qtr
                    </text>

                    {/* Track 2: Unpriced Prototype Waste vs 14-Day Sprint */}
                    <text x={startX} y={146} fill="#9f1239" fontSize="11.5" fontWeight="700" fontFamily="var(--sans)">
                      Quarterly Payroll Burned on Unpriced Prototypes &amp; One-Offs: {formatUsd(protoDollars)}
                    </text>
                    <rect x={startX} y={154} width={trackMaxW} height={22} rx={5} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={154}
                      height={22}
                      rx={5}
                      initial={false}
                      animate={{ width: wasteBarW }}
                      fill="#9f1239"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={startX} y={196} fill="#162e26" fontSize="11.5" fontWeight="700" fontFamily="var(--sans)">
                      14-Day Operating Model &amp; Backlog Reset: {formatUsd(sprintFee)} flat
                    </text>
                    <rect x={startX} y={203} width={trackMaxW} height={20} rx={5} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={203}
                      height={20}
                      rx={5}
                      initial={false}
                      animate={{ width: sprintBarW }}
                      fill="#162e26"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="pom-headcount">Product &amp; engineering team size</label>
                      <span className="font-mono text-[var(--forest)] shrink-0 whitespace-nowrap">
                        {headcount} people
                      </span>
                    </div>
                    <input
                      id="pom-headcount"
                      type="range"
                      min={8}
                      max={120}
                      step={2}
                      value={headcount}
                      onChange={(e) => setHeadcount(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="pom-pay">Average loaded annual cost</label>
                      <span className="font-mono text-[var(--forest)] shrink-0 whitespace-nowrap">
                        {formatUsd(avgLoadedPay)}/yr
                      </span>
                    </div>
                    <input
                      id="pom-pay"
                      type="range"
                      min={120000}
                      max={260000}
                      step={5000}
                      value={avgLoadedPay}
                      onChange={(e) => setAvgLoadedPay(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="pom-maint">Sprint hours stuck on bugs &amp; rework</label>
                      <span className="font-mono text-[var(--gold)] shrink-0 whitespace-nowrap">
                        {maintenancePct}%
                      </span>
                    </div>
                    <input
                      id="pom-maint"
                      type="range"
                      min={10}
                      max={60}
                      step={5}
                      value={maintenancePct}
                      onChange={(e) => setMaintenancePct(Number(e.target.value))}
                      className="w-full accent-[var(--gold)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="pom-proto">Unpriced AI demos &amp; sales favors</label>
                      <span className="font-mono text-rose-800 shrink-0 whitespace-nowrap">
                        {clampedProtoPct}%
                      </span>
                    </div>
                    <input
                      id="pom-proto"
                      type="range"
                      min={5}
                      max={45}
                      step={5}
                      value={clampedProtoPct}
                      onChange={(e) => setPrototypeWastePct(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  YOUR OPERATING MODEL VERDICT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Trapped Payroll / Qtr
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {formatUsd(trappedQuarterly)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Revenue Capacity Left
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest)]">
                      {revenuePct}%
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-5">
                  Right now, only {revenuePct}% ({formatUsd(revenueDollars)} per quarter) of your{' '}
                  {headcount}-person product and engineering payroll ships work tied to new cash or
                  retention. Meanwhile {formatUsd(protoDollars)} every quarter disappears into
                  unpriced prototypes and custom sales favors. Fix the release gate in 14 days for{' '}
                  {formatUsd(sprintFee)} before hiring another coach or recruiter.
                </p>
                <Link
                  href={`/schedule?source=product-model-diagnostic&leak=${encodeURIComponent(`${formatUsd(protoDollars)}/qtr Prototype Drag`)}`}
                  className="button button-gold w-full justify-center"
                >
                  Reclaim trapped sprint capacity ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. THREE OPERATING GATES & CROSS-LINKS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <p className="eyebrow">
            <i /> Commercial Release Rules
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
            Three floor rules I install before letting any AI demo enter engineering sprints
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {OPERATING_GATES.map((item) => (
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
              Comparing product coaching programs, PM training courses, or fractional product leaders?
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/advisory-vs-svpg" className="hover:underline">
                Richard Ewing vs. SVPG Coaching ↗
              </Link>
              <Link href="/compare/advisory-vs-product-institute" className="hover:underline">
                Richard Ewing vs. Product Institute ↗
              </Link>
              <Link href="/compare/fractional-cpo-ai-governance-alternatives" className="hover:underline">
                All 8 Leadership Alternatives ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="product-model-diagnostic"
            metricLabel="Quarterly Prototype & Favor Drag"
            metricValue={formatUsd(protoDollars)}
            headline="Turn Fast AI Demos Into Profitable Shipped Software"
            subheadline={`Grab my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} backlog review, or run the ${formatUsd(sprintFee)} 14-day reset sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CEO, CPO &amp; Engineering Manager Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions leaders ask when fixing a stalled product operating model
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
