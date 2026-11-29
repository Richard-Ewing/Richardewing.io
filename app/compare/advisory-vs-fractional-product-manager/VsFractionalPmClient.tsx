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

export default function VsFractionalPmClient({ faqs }: { faqs: FaqEntry[] }) {
  const [pmMonthlyFee, setPmMonthlyFee] = useState<number>(9500);
  const [months, setMonths] = useState<number>(6);
  const [totalProjects, setTotalProjects] = useState<number>(12);
  const [losingProjects, setLosingProjects] = useState<number>(4);

  const clampedLosing = Math.min(losingProjects, totalProjects - 1);
  const totalPmSpend = pmMonthlyFee * months;
  const spendManagingDeadWork = Math.round(totalPmSpend * (clampedLosing / totalProjects));
  const sprintFee = ADVISORY_OFFERS.SPRINT_14D_USD;
  const savedByCuttingFirst = Math.max(0, totalPmSpend - sprintFee);

  const tiles = Array.from({ length: totalProjects }, (_, idx) => ({
    id: idx,
    isDead: idx >= totalProjects - clampedLosing,
  }));

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. WHITE INSET CARD MASTHEAD OVER PAPER */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] pt-10 pb-8">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-7 sm:p-11">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
              Updated November 2026 · Ongoing Fractional PM vs. 14-Day Backlog Surgery
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-[var(--ink)] max-w-4xl mb-5">
              Do not pay a monthly retainer to neatly manage six projects you should cancel today.
            </h1>
            <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] max-w-3xl mb-7">
              The Fractional Product Manager places part-time product leaders to run weekly sprint
              rituals, customer interviews, and roadmap tickets on ongoing retainers. I step in
              first for {ADVISORY_OFFERS.SPRINT_14D_DAYS} days ({formatUsd(sprintFee)} fixed) so we
              kill the money-losing features before you pay anyone every month to organize them.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#pm-grid" className="button button-gold">
                Map your active projects &amp; retainer math ↗
              </a>
              <Link href="/schedule?source=vs-fractional-pm" className="button button-outline">
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} roadmap check
              </Link>
            </div>
          </div>
        </section>

        {/* 02. LIVE INTERACTIVE PROJECT PORTFOLIO GRID SVG + CALCULATOR */}
        <section id="pm-grid" className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              LIVE PORTFOLIO BLOCK MAP &amp; RETAINER CALCULATOR
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              See how much of a fractional PM retainer goes toward dead roadmap weight
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-5">
                  <svg
                    viewBox="0 0 600 175"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live project block grid separating profitable kept projects from low-return projects consuming your fractional PM retainer"
                  >
                    <title>Active roadmap blocks: Kept profit drivers vs projects to cancel</title>
                    <text x={8} y={18} fill="#1e2924" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Your {totalProjects} Active Projects: {totalProjects - clampedLosing} Profitable (Forest) ·{' '}
                      {clampedLosing} Low-Return (Crimson)
                    </text>
                    {tiles.map((t, i) => {
                      const col = i % 10;
                      const row = Math.floor(i / 10);
                      const x = 8 + col * 58;
                      const y = 32 + row * 48;
                      return (
                        <motion.rect
                          key={t.id}
                          x={x}
                          y={y}
                          width={50}
                          height={36}
                          rx={6}
                          initial={false}
                          animate={{ fill: t.isDead ? '#9f1239' : '#29473b' }}
                          transition={{ duration: 0.25 }}
                        />
                      );
                    })}
                    <text x={8} y={156} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      RETAINER PAID JUST TO MANAGE CRIMSON BLOCKS: {formatUsd(spendManagingDeadWork)} OVER{' '}
                      {months} MOS
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fpm-fee">Quoted monthly fractional PM fee</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(pmMonthlyFee)}/mo</span>
                    </div>
                    <input
                      id="fpm-fee"
                      type="range"
                      min={4000}
                      max={20000}
                      step={500}
                      value={pmMonthlyFee}
                      onChange={(e) => setPmMonthlyFee(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fpm-months">Planned retainer duration</label>
                      <span className="font-mono text-[var(--forest)]">{months} months</span>
                    </div>
                    <input
                      id="fpm-months"
                      type="range"
                      min={3}
                      max={12}
                      step={1}
                      value={months}
                      onChange={(e) => setMonths(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fpm-total">Active roadmap projects</label>
                      <span className="font-mono text-[var(--forest)]">{totalProjects} projects</span>
                    </div>
                    <input
                      id="fpm-total"
                      type="range"
                      min={4}
                      max={20}
                      step={1}
                      value={totalProjects}
                      onChange={(e) => {
                        const nextTotal = Number(e.target.value);
                        setTotalProjects(nextTotal);
                        if (losingProjects >= nextTotal) setLosingProjects(nextTotal - 1);
                      }}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="fpm-losing">Projects failing to earn back cost</label>
                      <span className="font-mono text-rose-800">{clampedLosing} projects</span>
                    </div>
                    <input
                      id="fpm-losing"
                      type="range"
                      min={1}
                      max={Math.max(1, totalProjects - 1)}
                      step={1}
                      value={clampedLosing}
                      onChange={(e) => setLosingProjects(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 space-y-4">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block">
                  HONEST SEQUENCE CHECK
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      {months}-Mo PM Spend
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                      {formatUsd(totalPmSpend)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Dead-Work Share
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {formatUsd(spendManagingDeadWork)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] m-0">
                  When your margins and roadmap are already sharp, hire a fractional PM for weekly
                  ticket execution. Right now {formatUsd(spendManagingDeadWork)} of your planned{' '}
                  {formatUsd(totalPmSpend)} retainer would go toward managing {clampedLosing}{' '}
                  unprofitable initiatives. Let us cut those first in 14 days for{' '}
                  {formatUsd(sprintFee)}.
                </p>
                <Link
                  href={`/schedule?source=vs-fractional-pm&leak=${encodeURIComponent(`${formatUsd(spendManagingDeadWork)} Managing Dead Work`)}`}
                  style={{ color: '#ffffff' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[var(--forest2)] !text-white font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Cut dead projects before hiring a PM ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="vs-fractional-pm"
            metricLabel="Cash Difference vs. Retainer"
            metricValue={formatUsd(savedByCuttingFirst)}
            headline="Hand Your Next Product Leader a Clean, Profitable Backlog"
            subheadline={`Grab the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or run the ${formatUsd(sprintFee)} 14-day cut first.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Founder Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What founders weigh before signing a fractional PM retainer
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
