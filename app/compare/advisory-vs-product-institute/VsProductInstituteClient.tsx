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

export default function VsProductInstituteClient({ faqs }: { faqs: FaqEntry[] }) {
  const [teamSize, setTeamSize] = useState<number>(32);
  const [monthlyCostPerPerson, setMonthlyCostPerPerson] = useState<number>(14000);
  const [wastePct, setWastePct] = useState<number>(30);

  const monthlyPayrollStuck = Math.round(teamSize * monthlyCostPerPerson * (wastePct / 100));
  const twoQuarterLagCost = monthlyPayrollStuck * 6;
  const surgeryMode = wastePct >= 25 || monthlyPayrollStuck >= 80000;

  // Dynamic SVG path driven directly by user's wastePct (10..60)
  const recoveredY = Math.round(150 - (wastePct / 60) * 110);
  const slowMidY = Math.round(154 - (wastePct / 60) * 44);
  const slowEndY = Math.round(150 - (wastePct / 60) * 86);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. BROADSHEET DOUBLE-RULE EDITORIAL MASTHEAD */}
        <section className="bg-[var(--paper)] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="border-y border-[var(--line)] py-8 sm:py-10">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                Updated November 2026 · Training Academy vs. Executive Backlog Surgery
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] font-medium text-[var(--ink)] max-w-4xl mb-5">
                Training twenty product managers will not save cash if nobody cancels the six dead
                projects.
              </h1>
              <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] max-w-3xl mb-7">
                Product Institute, founded by Melissa Perri, runs respected product management
                courses and multi-month operating model academies. I run fixed-fee{' '}
                {ADVISORY_OFFERS.SPRINT_14D_DAYS}-day backlog surgery (
                {formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)}) so we free your trapped payroll and cut
                losing work this month instead of waiting two quarters.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#surgery-calc" className="button button-gold">
                  Calculate two-quarter waiting cost ↗
                </a>
                <Link href="/schedule?source=vs-product-institute" className="button button-outline">
                  Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} roadmap teardown
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE DYNAMIC TRAINING CURVE VS DAY-14 BACKLOG SURGERY SVG + FOREST LEDGER */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE RECOVERED CAPACITY CURVE ({wastePct}% TRAPPED PAYROLL)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-5">
                  Classroom habits compound slowly. Cutting dead work pays back on Day 14.
                </h2>

                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 195"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Dynamic six-month payroll recovery curve computed from your headcount and low-return roadmap share"
                  >
                    <title>Live recovered payroll timeline: 14-day surgery vs 6-month training</title>
                    <line x1={48} y1={160} x2={576} y2={160} stroke="#dfd9cd" strokeWidth={1.5} />
                    <line x1={48} y1={24} x2={48} y2={160} stroke="#dfd9cd" strokeWidth={1.5} />

                    <motion.path
                      initial={false}
                      animate={{ d: `M 48 156 L 96 ${recoveredY} L 576 ${Math.max(28, recoveredY - 8)}` }}
                      fill="none"
                      stroke="#29473b"
                      strokeWidth={4}
                      strokeLinecap="round"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.path
                      initial={false}
                      animate={{ d: `M 48 156 Q 240 152, 390 ${slowMidY} T 576 ${slowEndY}` }}
                      fill="none"
                      stroke="#b77a35"
                      strokeWidth={3}
                      strokeDasharray="7 5"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <motion.circle
                      cx={96}
                      initial={false}
                      animate={{ cy: recoveredY }}
                      r={5.5}
                      fill="#29473b"
                    />
                    <text x={110} y={Math.max(36, recoveredY + 4)} fill="#162e26" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Day 14 Cut: {formatUsd(monthlyPayrollStuck)}/mo Freed ({formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)})
                    </text>

                    <text x={320} y={146} fill="#8a5a22" fontSize="11.5" fontWeight="600" fontFamily="var(--sans)">
                      Month 4-6: Course Cohort Habits Take Hold
                    </text>

                    <text x={52} y={180} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      WK 1
                    </text>
                    <text x={215} y={180} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      MONTH 2
                    </text>
                    <text x={385} y={180} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      MONTH 4
                    </text>
                    <text x={525} y={180} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      MONTH 6
                    </text>
                  </svg>
                </div>
              </div>

              <p className="text-[14px] leading-relaxed text-[var(--muted)] mt-4 mb-0">
                Curve height updates directly from your team headcount, monthly cost per person,
                and low-return roadmap percentage below.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[var(--forest)] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6] block mb-2">
                  WHO SITS IN THE ROOM
                </span>
                <h3 className="font-serif text-2xl text-white mb-5">
                  Education builds craft. Surgery stops monthly cash burn.
                </h3>
                <div className="space-y-4 text-[14px] text-zinc-100">
                  <div className="pb-3 border-b border-white/15">
                    <strong className="text-[#f3e3c6] block text-xs font-mono uppercase mb-1">
                      When Product Institute fits best
                    </strong>
                    <span>
                      Margins are healthy, no board fire is burning, and you want structured video
                      courses and coaching to level up junior and mid-level product managers.
                    </span>
                  </div>
                  <div className="pb-3 border-b border-white/15">
                    <strong className="text-[#f3e3c6] block text-xs font-mono uppercase mb-1">
                      When I step in first
                    </strong>
                    <span>
                      Engineering feels busy every week yet revenue barely moves because half the
                      roadmap is unpaid custom favors and forgotten legacy products.
                    </span>
                  </div>
                  <div>
                    <strong className="text-[#f3e3c6] block text-xs font-mono uppercase mb-1">
                      Best sequence for growing teams
                    </strong>
                    <span>
                      Cut the dead backlog in fourteen days first, then enroll your managers in
                      training once they actually have calendar space to practice it.
                    </span>
                  </div>
                </div>
              </div>
              <Link
                href="/schedule?source=vs-product-institute"
                style={{ color: '#09090b' }}
                className="mt-6 w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
              >
                Walk through your active roadmap with me ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 03. INTERACTIVE 60-SECOND COURSE COHORT VS BACKLOG SURGERY CALCULATOR */}
        <section id="surgery-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-6">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              60-SECOND PAYROLL LAG CALCULATOR
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Enter your real team numbers to see what waiting two quarters costs
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="pi-team-size">Product &amp; engineering headcount</label>
                    <span className="font-mono text-[var(--forest)]">{teamSize} people</span>
                  </div>
                  <input
                    id="pi-team-size"
                    type="range"
                    min={8}
                    max={120}
                    step={2}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="pi-monthly-cost">Your average monthly cost per person</label>
                    <span className="font-mono text-[var(--forest)]">
                      {formatUsd(monthlyCostPerPerson)}/mo
                    </span>
                  </div>
                  <input
                    id="pi-monthly-cost"
                    type="range"
                    min={8000}
                    max={25000}
                    step={500}
                    value={monthlyCostPerPerson}
                    onChange={(e) => setMonthlyCostPerPerson(Number(e.target.value))}
                    className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="pi-waste-pct">Share of team stuck on low-return work</label>
                    <span className="font-mono text-rose-800">{wastePct}% of capacity</span>
                  </div>
                  <input
                    id="pi-waste-pct"
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={wastePct}
                    onChange={(e) => setWastePct(Number(e.target.value))}
                    className="w-full accent-rose-700 h-2 cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-rose-800 block mb-2">
                  COST OF WAITING TWO QUARTERS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Stuck Monthly Payroll
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {formatUsd(monthlyPayrollStuck)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      6-Month Lag Burn
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest2)]">
                      {formatUsd(twoQuarterLagCost)}
                    </span>
                  </div>
                </div>
                <p className="text-[13.5px] leading-relaxed text-[var(--ink)] mb-5">
                  {surgeryMode
                    ? `With ${formatUsd(monthlyPayrollStuck)}/mo locked in low-return work, training alone waits too long. Cut the backlog in 14 days for ${formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)} first.`
                    : `Your backlog drag looks manageable (${formatUsd(monthlyPayrollStuck)}/mo). Product Institute training cohorts are a strong long-term fit here.`}
                </p>
                <Link
                  href={`/schedule?source=vs-product-institute&leak=${encodeURIComponent(`${formatUsd(monthlyPayrollStuck)}/mo Stuck Payroll`)}`}
                  style={{ color: '#ffffff' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[var(--forest2)] !text-white font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Pressure-test your roadmap in 14 days ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-12">
          <ScorecardCheckoutDrawer
            source="vs-product-institute"
            metricLabel="Stuck Monthly Payroll"
            metricValue={`${formatUsd(monthlyPayrollStuck)}/mo`}
            headline="Clear the Dead Backlog in 14 Days Before Spending Two Quarters Training"
            subheadline={`Run the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} backlog audit kit yourself, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session this week, or schedule the ${formatUsd(ADVISORY_OFFERS.SPRINT_14D_USD)} 14-day surgery sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Leadership Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What CEOs and VPs of Product weigh before picking courses or surgery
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
