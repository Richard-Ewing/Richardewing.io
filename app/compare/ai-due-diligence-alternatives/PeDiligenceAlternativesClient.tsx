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

type StageFilter = 'all' | 'pre-loi' | 'buyout' | 'mid-market';

interface FirmCard {
  name: string;
  stage: Exclude<StageFilter, 'all'>;
  stageLabel: string;
  hireThemWhen: string;
  callMeWhen: string;
  href: string;
}

const FIRM_CARDS: FirmCard[] = [
  {
    name: 'RingStone',
    stage: 'buyout',
    stageLabel: 'Full Buyout Data Room',
    hireThemWhen:
      'Your investment committee needs an 85-area buyout sweep covering infrastructure, security, and team structure before signing.',
    callMeWhen:
      'You want a 14-day pre-LOI check on whether AI power users and dead products will crush gross profit after close.',
    href: '/compare/advisory-vs-ringstone',
  },
  {
    name: 'Crosslake',
    stage: 'buyout',
    stageLabel: 'Full Buyout Data Room',
    hireThemWhen:
      'You are closing an institutional buyout and need a multi-specialist confirmation audit plus a post-close delivery bench.',
    callMeWhen:
      'You need one senior operator to stress-test AI unit profit, pricing tiers, and backlog waste before paying big-firm retainers.',
    href: '/compare/advisory-vs-crosslake',
  },
  {
    name: 'McKinsey',
    stage: 'pre-loi',
    stageLabel: 'Pre-LOI Red-Flag Check',
    hireThemWhen:
      'A board or lender demands a global brand-name market sizing study across multiple business units and geographies.',
    callMeWhen:
      'You care less about slide pedigree and want straight product P&L math delivered in 14 calendar days.',
    href: '/compare/advisory-vs-mckinsey',
  },
  {
    name: 'Bain',
    stage: 'pre-loi',
    stageLabel: 'Pre-LOI Red-Flag Check',
    hireThemWhen:
      'You need deep commercial buyer interviews and market-share diligence for a billion-dollar private equity thesis.',
    callMeWhen:
      'The market looks strong on paper, yet unpriced AI features and custom promises are quietly draining cash.',
    href: '/compare/advisory-vs-bain',
  },
  {
    name: 'Big-4 Tech Audits',
    stage: 'mid-market',
    stageLabel: 'Mid-Market Finance & Tax',
    hireThemWhen:
      'Your debt lender or board requires formal quality-of-earnings attestation, tax structuring, or compliance sign-off.',
    callMeWhen:
      'You want zero hourly overruns and a blunt operator verdict on what the product team actually ships for its payroll.',
    href: '/compare/advisory-vs-big4',
  },
  {
    name: 'RSM US',
    stage: 'mid-market',
    stageLabel: 'Mid-Market Finance & Tax',
    hireThemWhen:
      'A middle-market portfolio company wants one firm handling tax, assurance, ERP rollout, and broad advisory under one roof.',
    callMeWhen:
      'Your CFO and Deal Partner want direct answers without burning executive calendar hours in weekly status meetings.',
    href: '/compare/advisory-vs-rsm',
  },
];

const STAGE_TABS: { id: StageFilter; label: string }[] = [
  { id: 'all', label: 'All 6 Firms' },
  { id: 'pre-loi', label: 'Pre-LOI Red-Flag Check' },
  { id: 'buyout', label: 'Full Buyout Data Room' },
  { id: 'mid-market', label: 'Mid-Market Finance & Tax' },
];

export default function PeDiligenceAlternativesClient({ faqs }: { faqs: FaqEntry[] }) {
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');
  const [daysToExclusivity, setDaysToExclusivity] = useState<number>(28);
  const [quotedFee, setQuotedFee] = useState<number>(95000);
  const [quotedWeeks, setQuotedWeeks] = useState<number>(6);

  const quotedDays = quotedWeeks * 7;
  const ewingAudit = ADVISORY_OFFERS.PE_AUDIT_14D_USD;
  const ewingDays = ADVISORY_OFFERS.PE_AUDIT_14D_DAYS;
  const cashSaved = Math.max(0, quotedFee - ewingAudit);
  const feeRatio = quotedFee / ewingAudit;
  const finishesAfterLock = quotedDays > daysToExclusivity;
  const daysPastLock = Math.max(0, quotedDays - daysToExclusivity);

  const maxTimelineDays = Math.max(daysToExclusivity, quotedDays, ewingDays, 30);
  const trackWidth = 480;
  const trackStartX = 68;
  const lockX = Math.min(trackStartX + trackWidth, trackStartX + (daysToExclusivity / maxTimelineDays) * trackWidth);
  const outsideBarW = Math.min(trackWidth, Math.max(20, (quotedDays / maxTimelineDays) * trackWidth));
  const ewingBarW = Math.min(trackWidth, Math.max(20, (ewingDays / maxTimelineDays) * trackWidth));

  const visibleFirms =
    stageFilter === 'all' ? FIRM_CARDS : FIRM_CARDS.filter((item) => item.stage === stageFilter);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DARK FOREST EXECUTIVE BANNER */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated November 2026 · Pillar 01 Alternatives Hub · Private Equity &amp; M&amp;A Diligence
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-white mb-5">
                  Buying a software firm with a clean IT checklist and upside-down AI margins is a trap I see every quarter.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-100 mb-7 max-w-3xl">
                  Private equity funds hire RingStone, Crosslake, McKinsey, Bain, Big-4 teams, or RSM US
                  for buyout data rooms, market sizing, and tax sign-off. I run a fixed{' '}
                  {ewingDays}-day operator audit ({formatUsd(ewingAudit)}) to test AI gross margins,
                  pricing risk, and wasted engineering payroll before exclusivity locks.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#diligence-clock" className="button button-gold">
                    Test your deal clock vs. quote ↗
                  </a>
                  <Link
                    href="/schedule?source=pe-diligence-alternatives"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
                  >
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pre-LOI check
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/10 border border-white/15 rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6] block mb-2">
                  DIRECT ROUTING RULE
                </span>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-3">
                  My job is not to talk you out of a buyout data-room team when your investment
                  committee truly needs one.
                </p>
                <p className="text-[14px] leading-relaxed text-zinc-200 m-0">
                  Use the calculator below with the actual proposal sitting on your desk, then click
                  any of the six firm breakdowns to verify which path fits your deal clock.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE 2-TRACK EXCLUSIVITY COUNTDOWN & FEE RATIO SVG */}
        <section id="diligence-clock" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE EXCLUSIVITY COUNTDOWN (USER-ENTERED NUMBERS ONLY)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Will your outside diligence report arrive before your bid locks?
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                Zero guessed firm prices · Enter the exact proposal you received
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 220"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live two-track deal timeline comparing your outside diligence proposal turnaround against exclusivity lock and Richard Ewing 14-day fixed audit"
                  >
                    <title>Exclusivity lock countdown vs. diligence delivery speed</title>

                    <line x1={trackStartX} y1={34} x2={trackStartX} y2={182} stroke="#dfd9cd" strokeWidth={1.5} />
                    <line x1={trackStartX} y1={182} x2={560} y2={182} stroke="#dfd9cd" strokeWidth={1.5} />

                    {/* Track 1: Outside Firm */}
                    <text x={trackStartX} y={56} fill="#18181b" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Outside Firm Quote ({quotedWeeks} wks · {formatUsd(quotedFee)})
                    </text>
                    <rect x={trackStartX} y={64} width={trackWidth} height={26} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={trackStartX}
                      y={64}
                      height={26}
                      rx={6}
                      initial={false}
                      animate={{ width: outsideBarW }}
                      fill={finishesAfterLock ? '#9f1239' : '#b77a35'}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    {/* Track 2: Richard Ewing 14-Day Fixed Audit */}
                    <text x={trackStartX} y={124} fill="#162e26" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Richard Ewing 14-Day PE Audit ({ewingDays} days · {formatUsd(ewingAudit)} flat)
                    </text>
                    <rect x={trackStartX} y={132} width={trackWidth} height={26} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={trackStartX}
                      y={132}
                      height={26}
                      rx={6}
                      initial={false}
                      animate={{ width: ewingBarW }}
                      fill="#29473b"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    {/* Exclusivity Lock Vertical Marker */}
                    <motion.line
                      initial={false}
                      animate={{ x1: lockX, x2: lockX }}
                      y1={28}
                      y2={188}
                      stroke="#162e26"
                      strokeWidth={2.5}
                      strokeDasharray="5 4"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.circle
                      initial={false}
                      animate={{ cx: lockX }}
                      cy={28}
                      r={5}
                      fill="#b77a35"
                    />
                    <text
                      x={Math.min(460, Math.max(trackStartX + 4, lockX - 58))}
                      y={20}
                      fill="#162e26"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="var(--mono)"
                    >
                      BID LOCK: DAY {daysToExclusivity}
                    </text>

                    <text x={trackStartX} y={204} fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      DAY 0
                    </text>
                    <text x={548} y={204} textAnchor="end" fill="#52525b" fontSize="11" fontFamily="var(--mono)">
                      DAY {maxTimelineDays}
                    </text>
                  </svg>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="diligence-lock-days">Days until your LOI or bid locks</label>
                      <span className="font-mono text-[var(--forest)]">{daysToExclusivity} days</span>
                    </div>
                    <input
                      id="diligence-lock-days"
                      type="range"
                      min={7}
                      max={90}
                      step={1}
                      value={daysToExclusivity}
                      onChange={(e) => setDaysToExclusivity(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="diligence-quote-fee">Outside diligence firm quote on your desk</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(quotedFee)}</span>
                    </div>
                    <input
                      id="diligence-quote-fee"
                      type="range"
                      min={25000}
                      max={450000}
                      step={5000}
                      value={quotedFee}
                      onChange={(e) => setQuotedFee(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="diligence-quote-weeks">Outside firm quoted turnaround</label>
                      <span className="font-mono text-rose-800">{quotedWeeks} weeks ({quotedDays} days)</span>
                    </div>
                    <input
                      id="diligence-quote-weeks"
                      type="range"
                      min={2}
                      max={10}
                      step={1}
                      value={quotedWeeks}
                      onChange={(e) => setQuotedWeeks(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  YOUR LIVE DEAL READOUT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Fee Multiple
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                      {feeRatio.toFixed(1)}x
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Cash Difference
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest)]">
                      {formatUsd(cashSaved)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-5">
                  {finishesAfterLock
                    ? `At ${quotedWeeks} weeks (${quotedDays} days), your outside proposal lands ${daysPastLock} days after Day ${daysToExclusivity} when your bid locks. Use my ${ewingDays}-day operator audit (${formatUsd(ewingAudit)}) to test AI gross margins first, then decide if a full buyout squad is worth ${formatUsd(quotedFee)}.`
                    : `Your outside proposal finishes before Day ${daysToExclusivity}, at ${feeRatio.toFixed(1)}x the cost of my ${ewingDays}-day operator audit (${formatUsd(ewingAudit)}). Hire the broader firm if your lender requires formal assurance; call me if you specifically need product P&L and AI pricing surgery.`}
                </p>
                <Link
                  href={`/schedule?source=pe-diligence-alternatives&leak=${encodeURIComponent(`${formatUsd(cashSaved)} vs ${quotedWeeks}w Quote`)}`}
                  className="button button-gold w-full justify-center"
                >
                  Review your target company with me ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. FILTERABLE 6-FIRM HEAD-TO-HEAD ROUTING GRID */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow">
                <i /> Six Named Firm Breakdowns
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                Pick your deal stage to see who I tell buyers to hire instead of me
              </h2>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter diligence firms by deal stage">
              {STAGE_TABS.map((tab) => {
                const active = stageFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStageFilter(tab.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition border ${
                      active
                        ? 'bg-[var(--forest2)] text-white border-[var(--forest2)]'
                        : 'bg-white text-[var(--ink)] border-[var(--line)] hover:bg-[#faf8f2]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleFirms.map((firm) => (
              <div
                key={firm.name}
                className="bg-white border border-[var(--line)] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1.5">
                    {firm.stageLabel}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[var(--ink)] mb-3">
                    Richard Ewing vs. {firm.name}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-[var(--muted)] mb-3">
                    <strong className="text-[var(--ink)]">Hire {firm.name}:</strong> {firm.hireThemWhen}
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-[var(--muted)] mb-5">
                    <strong className="text-[var(--forest)]">Call me instead:</strong> {firm.callMeWhen}
                  </p>
                </div>
                <Link href={firm.href} className="text-xs font-semibold text-[var(--forest)] hover:underline">
                  Read full {firm.name} comparison ↗
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[var(--paper2)] border border-[var(--line)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-[var(--ink)]">
              Also preparing a portfolio playbook or pre-sale cleanup? Read my related private equity guides:
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/advisory/pe-first-100-days-ai" className="hover:underline">
                First 100 Days PE AI Playbook ↗
              </Link>
              <Link href="/advisory/sell-side-technical-due-diligence" className="hover:underline">
                Sell-Side Technical Due Diligence ↗
              </Link>
              <Link href="/advisory/ai-red-teaming-ma-dealbreakers" className="hover:underline">
                M&amp;A Dealbreakers Check ↗
              </Link>
              <Link href="/advisory/pe-carve-out-tsa-exit-plan" className="hover:underline">
                PE Carve-Out &amp; TSA Exit Plan ↗
              </Link>
              <Link href="/advisory/technical-due-diligence-checklist" className="hover:underline">
                Pre-LOI Technical Diligence Checklist ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="pe-diligence-alternatives"
            metricLabel="Fee Difference vs. Quoted Firm"
            metricValue={formatUsd(cashSaved)}
            headline="Verify AI Gross Margins Before Your Bid Locks"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} 60-minute pre-LOI check, or lock in the ${formatUsd(ewingAudit)} 14-day PE audit.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Deal Team Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions deal partners and founders ask before signing a diligence letter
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
