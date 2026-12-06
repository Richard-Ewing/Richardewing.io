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

const SEPARATION_STAGES = [
  {
    step: 'STAGE 01 · DAYS 1 TO 30',
    title: 'Split Login Directories & Customer Billing First',
    detail:
      'HR cannot run standalone payroll and finance cannot close a clean ledger while staff still log in through the parent company email and accounting tenant. Decouple identity and invoicing before touching low-risk back-office apps.',
  },
  {
    step: 'STAGE 02 · DAYS 31 TO 75',
    title: 'Untangle Parent Software & Shared AI Accounts',
    detail:
      'Divested software units routinely run customer features under parent enterprise master agreements. If you discover on Month 5 that the parent will revoke shared cloud and AI vendor discounts on exit day, your gross margin collapses overnight.',
  },
  {
    step: 'STAGE 03 · DAYS 76 TO EXIT',
    title: 'Kill Partial TSA Line Items Early',
    detail:
      'Never wait for 100% completion to cut off seller invoices. Structure clean partial exits so you drop parent payroll, helpdesk, and infrastructure charges one service line at a time the week each standalone cutover passes live load.',
  },
];

export default function PeCarveOutTsaClient({ faqs }: { faqs: FaqEntry[] }) {
  const [monthlyFee, setMonthlyFee] = useState<number>(85000);
  const [baseMonths, setBaseMonths] = useState<number>(9);
  const [delayMonths, setDelayMonths] = useState<number>(4);
  const [markupPct, setMarkupPct] = useState<number>(20);

  const baselineSpend = monthlyFee * baseMonths;
  const extensionMonthly = monthlyFee * (1 + markupPct / 100);
  const extensionSpend = extensionMonthly * delayMonths;
  const penaltySurchargeOnly = (extensionMonthly - monthlyFee) * delayMonths;
  const totalTsaCash = baselineSpend + extensionSpend;
  const ewingAudit = ADVISORY_OFFERS.PE_AUDIT_14D_USD;

  const maxSpend = Math.max(totalTsaCash, ewingAudit, 1);
  const trackMaxW = 470;
  const startX = 65;

  const baseW = Math.min(trackMaxW, Math.max(12, (baselineSpend / maxSpend) * trackMaxW));
  const extBasePart = monthlyFee * delayMonths;
  const extBaseW = Math.min(trackMaxW - baseW, Math.max(0, (extBasePart / maxSpend) * trackMaxW));
  const extMarkupW = Math.min(
    trackMaxW - baseW - extBaseW,
    Math.max(0, (penaltySurchargeOnly / maxSpend) * trackMaxW)
  );
  const auditW = Math.min(trackMaxW, Math.max(14, (ewingAudit / maxSpend) * trackMaxW));

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DEEP FOREST CARVE-OUT EXECUTIVE BANNER */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated December 2026 · Private Equity Carve-Out Separation Playbook
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-white mb-5">
                  A quiet Day One carve-out still burns six figures when seller IT locks trap your TSA exit.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-100 mb-7 max-w-3xl">
                  In a private equity carve-out, technology is the single schedule that holds every
                  other department hostage. Finance, payroll, and customer billing cannot exit a
                  seller Transition Services Agreement until shared directories and parent software
                  contracts split cleanly. I map the exact separation sequence and hidden AI vendor
                  dependencies in {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS} days for{' '}
                  {formatUsd(ewingAudit)} flat before your deal locks.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#tsa-penalty-calc" className="button button-gold">
                    Calculate your TSA extension bleed ↗
                  </a>
                  <Link
                    href="/schedule?source=pe-carve-out-tsa"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
                  >
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} carve-out review
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/10 border border-white/15 rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6] block mb-2">
                  HONEST LEADERSHIP SPLIT
                </span>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-3">
                  <strong>Hire an interim CIO (such as Fortium Partners)</strong> when the carved-out
                  business has zero permanent IT leader on Day One and needs full-time daily cutover
                  management for nine months.
                </p>
                <p className="text-[14px] leading-relaxed text-zinc-200 m-0">
                  <strong>Bring me in first</strong> before signing the TSA so your Deal Partner and
                  CFO uncover parent contract traps and realistic exit dates before penalty clauses
                  kick in.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE TSA BASELINE VS. PENALTY EXTENSION STEP-UP SVG */}
        <section id="tsa-penalty-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE TSA PENALTY STEP-UP CALCULATOR (YOUR REAL DEAL TERMS)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  See what a few months of IT cutover delay really costs on your seller TSA
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                Enter your draft seller TSA fee and extension markup
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 220"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live stacked bar comparison of planned seller TSA spend plus extension slip and penalty markup against Richard Ewing fixed 14-day pre-close carve-out audit"
                  >
                    <title>Seller TSA baseline spend plus extension penalty markup</title>

                    {/* Legend */}
                    <rect x={startX} y={12} width={11} height={11} rx={2} fill="#29473b" />
                    <text x={startX + 16} y={22} fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Baseline TSA
                    </text>
                    <rect x={180} y={12} width={11} height={11} rx={2} fill="#b77a35" />
                    <text x={196} y={22} fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Delay Base Months
                    </text>
                    <rect x={342} y={12} width={11} height={11} rx={2} fill="#9f1239" />
                    <text x={358} y={22} fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Penalty Markup
                    </text>

                    {/* Track 1: Total Seller TSA Spend */}
                    <text x={startX} y={58} fill="#18181b" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Total TSA Cash ({baseMonths + delayMonths} mos): {formatUsd(totalTsaCash)}
                    </text>
                    <rect x={startX} y={66} width={trackMaxW} height={32} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={66}
                      height={32}
                      rx={4}
                      initial={false}
                      animate={{ width: baseW }}
                      fill="#29473b"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.rect
                      y={66}
                      height={32}
                      rx={2}
                      initial={false}
                      animate={{ x: startX + baseW, width: extBaseW }}
                      fill="#b77a35"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.rect
                      y={66}
                      height={32}
                      rx={4}
                      initial={false}
                      animate={{ x: startX + baseW + extBaseW, width: extMarkupW }}
                      fill="#9f1239"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={startX} y={114} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      Extension Cost: {formatUsd(extensionSpend)} (Markup: {formatUsd(penaltySurchargeOnly)})
                    </text>

                    {/* Track 2: 14-Day Pre-Close Carve-Out Separation Audit */}
                    <text x={startX} y={148} fill="#162e26" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      14-Day Carve-Out Audit: {formatUsd(ewingAudit)} fixed
                    </text>
                    <rect x={startX} y={156} width={trackMaxW} height={28} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={156}
                      height={28}
                      rx={6}
                      initial={false}
                      animate={{ width: auditW }}
                      fill="#162e26"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={startX} y={202} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      Zero hourly overruns · Delivered in {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS} days
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="tsa-monthly-fee">Monthly seller TSA baseline fee</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(monthlyFee)}/mo</span>
                    </div>
                    <input
                      id="tsa-monthly-fee"
                      type="range"
                      min={15000}
                      max={250000}
                      step={5000}
                      value={monthlyFee}
                      onChange={(e) => setMonthlyFee(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="tsa-base-months">Planned baseline TSA length</label>
                      <span className="font-mono text-[var(--forest)]">{baseMonths} months</span>
                    </div>
                    <input
                      id="tsa-base-months"
                      type="range"
                      min={3}
                      max={18}
                      step={1}
                      value={baseMonths}
                      onChange={(e) => setBaseMonths(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="tsa-delay-months">Slip / extension months past deadline</label>
                      <span className="font-mono text-rose-800">{delayMonths} months</span>
                    </div>
                    <input
                      id="tsa-delay-months"
                      type="range"
                      min={0}
                      max={12}
                      step={1}
                      value={delayMonths}
                      onChange={(e) => setDelayMonths(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="tsa-markup-pct">Seller extension penalty markup</label>
                      <span className="font-mono text-rose-800">+{markupPct}%</span>
                    </div>
                    <input
                      id="tsa-markup-pct"
                      type="range"
                      min={10}
                      max={35}
                      step={5}
                      value={markupPct}
                      onChange={(e) => setMarkupPct(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  YOUR CARVE-OUT CASH EXPOSURE
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Extension Cash Drain
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {formatUsd(extensionSpend)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Penalty Markup Alone
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                      {formatUsd(penaltySurchargeOnly)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-5">
                  {delayMonths === 0
                    ? `With zero slip past Month ${baseMonths}, your baseline TSA stays at ${formatUsd(baselineSpend)}. Even a single unexpected billing or shared software tie that adds two months at +${markupPct}% quietly strips ${formatUsd(extensionMonthly * 2)} straight from post-close cash.`
                    : `Slipping ${delayMonths} months past Month ${baseMonths} at a +${markupPct}% step-up costs ${formatUsd(extensionSpend)} in unplanned seller payments (${formatUsd(penaltySurchargeOnly)} in pure markup). Spend ${formatUsd(ewingAudit)} before closing to map every dependency before your exit clock starts.`}
                </p>
                <Link
                  href={`/schedule?source=pe-carve-out-tsa&leak=${encodeURIComponent(`${formatUsd(extensionSpend)} TSA Slip`)}`}
                  className="button button-gold w-full justify-center"
                >
                  Pressure-test your carve-out exit clock ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. THREE-STAGE SEPARATION SEQUENCE & HONEST DISQUALIFIER */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <p className="eyebrow">
            <i /> Order of Operations
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
            The three separation moves I force Operating Partners to sequence before signing
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {SEPARATION_STAGES.map((item) => (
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
              Comparing full-time interim IT seats or buyout diligence teams for your carve-out?
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/advisory-vs-fortium-partners" className="hover:underline">
                Richard Ewing vs. Fortium Partners ↗
              </Link>
              <Link href="/compare/ai-due-diligence-alternatives" className="hover:underline">
                All 6 PE Diligence Alternatives ↗
              </Link>
              <Link href="/advisory/pe-first-100-days-ai" className="hover:underline">
                PE First 100 Days Plan ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="pe-carve-out-tsa"
            metricLabel="Avoidable TSA Extension Cash Drain"
            metricValue={formatUsd(extensionSpend)}
            headline="Map Carve-Out Software Dependencies Before Signing the Seller TSA"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} carve-out review, or lock in the ${formatUsd(ewingAudit)} 14-day PE audit.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Deal Partner &amp; CFO Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions private equity sponsors ask before signing a carve-out TSA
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
