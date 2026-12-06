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

type TriggerKey = 'hiring' | 'eu' | 'customer';

const TRIGGER_PROFILES: Record<
  TriggerKey,
  {
    label: string;
    ownerLine: string;
    firstRule: string;
    defaultTotal: number;
    defaultUngated: number;
    defaultQuote: number;
  }
> = {
  hiring: {
    label: 'Hiring & Candidate Screening',
    ownerLine: 'Chief People Officer + General Counsel',
    firstRule:
      'Stop letting resume rankers or automated interview scorers reject applicants silently without a logged recruiter sign-off.',
    defaultTotal: 12,
    defaultUngated: 7,
    defaultQuote: 65000,
  },
  eu: {
    label: 'EU Staff or EU Customer Workflows',
    ownerLine: 'General Counsel + VP of Operations',
    firstRule:
      'High-risk employment and customer scoring rules demand clear human override logs and vendor contract accountability before launch.',
    defaultTotal: 16,
    defaultUngated: 9,
    defaultQuote: 95000,
  },
  customer: {
    label: 'Automated Pricing, Credit, or Support',
    ownerLine: 'CFO + Customer Support Manager',
    firstRule:
      'Put hard dollar ceilings on automated refunds, discounts, and account changes so one mistaken workflow cannot promise away margin.',
    defaultTotal: 10,
    defaultUngated: 6,
    defaultQuote: 55000,
  },
};

const CLEANUP_MOVES = [
  {
    step: 'STEP 01 · KILL SHADOW SIGNUPS',
    title: 'Shut Down Unapproved Department Subscriptions First',
    detail:
      'Every extra tool recruiters or support reps swipe onto corporate cards expands your legal audit bill. Cancel overlapping tools before handing a roster to external certifiers.',
  },
  {
    step: 'STEP 02 · INSTALL HUMAN STOP-BUTTONS',
    title: 'Require Named Approval on Every High-Risk Action',
    detail:
      'Automated screening, customer refunds, and contract changes need a visible human approval gate and written threshold so staff can prove who reviewed any disputed decision.',
  },
  {
    step: 'STEP 03 · HAND AUDITORS A CLEAN SCOPE',
    title: 'Buy Formal Certification Only Where Statute Requires It',
    detail:
      'Once live workflows are trimmed and gated, your General Counsel can hire BABL AI, Holistic AI, or RSM US for exact statutory sign-off at a fraction of the messy first-pass quote.',
  },
];

export default function AiHiringEuActClient({ faqs }: { faqs: FaqEntry[] }) {
  const [trigger, setTrigger] = useState<TriggerKey>('hiring');
  const [totalWorkflows, setTotalWorkflows] = useState<number>(12);
  const [ungatedWorkflows, setUngatedWorkflows] = useState<number>(7);
  const [outsideQuote, setOutsideQuote] = useState<number>(65000);

  const selectTrigger = (key: TriggerKey) => {
    setTrigger(key);
    setTotalWorkflows(TRIGGER_PROFILES[key].defaultTotal);
    setUngatedWorkflows(TRIGGER_PROFILES[key].defaultUngated);
    setOutsideQuote(TRIGGER_PROFILES[key].defaultQuote);
  };

  const safeUngated = Math.min(ungatedWorkflows, totalWorkflows);
  const gatedCount = Math.max(0, totalWorkflows - safeUngated);
  const ungatedPct = totalWorkflows > 0 ? Math.round((safeUngated / totalWorkflows) * 100) : 0;
  const gatedPct = 100 - ungatedPct;

  const buildSprint = ADVISORY_OFFERS.BUILD_SPRINT_21D_USD;
  const scopeSprint = ADVISORY_OFFERS.SPRINT_14D_USD;
  const profile = TRIGGER_PROFILES[trigger];

  const trackMaxW = 470;
  const startX = 65;
  const gatedW = totalWorkflows === 0 ? 0 : (gatedCount / totalWorkflows) * trackMaxW;
  const ungatedW = Math.max(0, trackMaxW - gatedW);

  const maxFeeRef = Math.max(outsideQuote, buildSprint, 1);
  const quoteBarW = Math.min(trackMaxW, Math.max(14, (outsideQuote / maxFeeRef) * trackMaxW));
  const sprintBarW = Math.min(trackMaxW, Math.max(14, (buildSprint / maxFeeRef) * trackMaxW));

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DEEP FOREST EXECUTIVE BANNER */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated December 2026 · Operational AI Governance &amp; Pre-Audit Readiness
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-white mb-5">
                  Buying an AI policy portal will not save you when automated workflows lack a human stop-button.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-100 mb-7 max-w-3xl">
                  Across NYC Local Law 144, state hiring statutes, and EU high-risk workplace rules,
                  the fastest way to waste six figures is hiring outside certifiers to inspect
                  uncontrolled department tools. I am an operating advisor, not a law firm: I help
                  your General Counsel and Chief People Officer cut shadow AI and wire real human
                  approval gates in {ADVISORY_OFFERS.BUILD_SPRINT_21D_DAYS} days for{' '}
                  {formatUsd(buildSprint)} flat before external audits begin.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#ai-compliance-scope-calc" className="button button-gold">
                    Check your ungated workflow exposure ↗
                  </a>
                  <Link
                    href="/schedule?source=ai-hiring-eu-act"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
                  >
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} readiness review
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/10 border border-white/15 rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6] block mb-2">
                  CLEAR LEGAL BOUNDARY
                </span>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-3">
                  <strong>Hire BABL AI, Holistic AI, or RSM US</strong> when you need statutory NYC
                  Local Law 144 bias certificates, an enterprise 50-model software registry, or
                  formal external assurance filings.
                </p>
                <p className="text-[14px] leading-relaxed text-zinc-200 m-0">
                  <strong>Bring me in first</strong> to shut down shadow tools and install human
                  approval and spending limits so auditors inspect a clean house.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE WORKFLOW EXPOSURE & PRE-AUDIT CLEANUP SVG */}
        <section id="ai-compliance-scope-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE HIGH-RISK WORKFLOW &amp; PRE-AUDIT SCOPE CHECK
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Count your ungated automated workflows before signing a governance contract
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                Pick your primary rule trigger, then set your live workflow count
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-7">
              {(Object.keys(TRIGGER_PROFILES) as TriggerKey[]).map((key) => {
                const active = trigger === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => selectTrigger(key)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-[var(--forest2)] text-white border-[var(--forest2)]'
                        : 'bg-[#faf8f2] text-[var(--ink)] border-[var(--line)] hover:bg-[var(--paper2)]'
                    }`}
                  >
                    {TRIGGER_PROFILES[key].label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 230"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live comparison of gated versus ungated automated workflows and outside compliance quotes versus a 21-day operational cleanup sprint"
                  >
                    <title>Workflow human-gate ratio and pre-audit cost comparison</title>

                    <rect x={startX} y={12} width={11} height={11} rx={2} fill="#29473b" />
                    <text x={startX + 16} y={22} fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Human-Gated ({gatedCount})
                    </text>
                    <rect x={215} y={12} width={11} height={11} rx={2} fill="#9f1239" />
                    <text x={231} y={22} fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Ungated High-Exposure ({safeUngated})
                    </text>

                    {/* Track 1: Workflow Gate Coverage */}
                    <text x={startX} y={56} fill="#18181b" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Active Automated Workflows ({totalWorkflows} total): {ungatedPct}% missing human sign-off
                    </text>
                    <rect x={startX} y={64} width={trackMaxW} height={30} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={64}
                      height={30}
                      rx={4}
                      initial={false}
                      animate={{ width: gatedW }}
                      fill="#29473b"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <motion.rect
                      y={64}
                      height={30}
                      rx={4}
                      initial={false}
                      animate={{ x: startX + gatedW, width: ungatedW }}
                      fill="#9f1239"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={startX} y={110} fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      Lead Owners: {profile.ownerLine}
                    </text>

                    {/* Track 2: Outside Quote vs Pre-Audit Cleanup Sprint */}
                    <text x={startX} y={144} fill="#18181b" fontSize="11.5" fontWeight="700" fontFamily="var(--sans)">
                      Quoted Outside Governance Software / Audit: {formatUsd(outsideQuote)}
                    </text>
                    <rect x={startX} y={152} width={trackMaxW} height={22} rx={5} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={152}
                      height={22}
                      rx={5}
                      initial={false}
                      animate={{ width: quoteBarW }}
                      fill="#b77a35"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    <text x={startX} y={196} fill="#162e26" fontSize="11.5" fontWeight="700" fontFamily="var(--sans)">
                      21-Day Operational Gate Cleanup First: {formatUsd(buildSprint)} fixed
                    </text>
                    <rect x={startX} y={204} width={trackMaxW} height={20} rx={5} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={204}
                      height={20}
                      rx={5}
                      initial={false}
                      animate={{ width: sprintBarW }}
                      fill="#162e26"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                  </svg>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="eu-total-workflows">Active automated workplace or customer workflows</label>
                      <span className="font-mono text-[var(--forest)] shrink-0 whitespace-nowrap">
                        {totalWorkflows} workflows
                      </span>
                    </div>
                    <input
                      id="eu-total-workflows"
                      type="range"
                      min={2}
                      max={40}
                      step={1}
                      value={totalWorkflows}
                      onChange={(e) => setTotalWorkflows(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="eu-ungated-workflows">Workflows running without a mandatory human stop-button</label>
                      <span className="font-mono text-rose-800 shrink-0 whitespace-nowrap">
                        {safeUngated} ungated
                      </span>
                    </div>
                    <input
                      id="eu-ungated-workflows"
                      type="range"
                      min={0}
                      max={totalWorkflows}
                      step={1}
                      value={safeUngated}
                      onChange={(e) => setUngatedWorkflows(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="eu-outside-quote">Quoted outside governance software or audit fee</label>
                      <span className="font-mono text-[var(--gold)] shrink-0 whitespace-nowrap">
                        {formatUsd(outsideQuote)}
                      </span>
                    </div>
                    <input
                      id="eu-outside-quote"
                      type="range"
                      min={20000}
                      max={180000}
                      step={5000}
                      value={outsideQuote}
                      onChange={(e) => setOutsideQuote(Number(e.target.value))}
                      className="w-full accent-[var(--gold)] h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  YOUR PRE-AUDIT READINESS READOUT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Ungated Share
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {ungatedPct}%
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Gated Share
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--forest)]">
                      {gatedPct}%
                    </span>
                  </div>
                </div>
                <p className="text-[13.5px] font-semibold text-[var(--ink)] mb-2">
                  Immediate priority ({profile.label}):
                </p>
                <p className="text-[14px] leading-relaxed text-[var(--muted)] mb-4">
                  {profile.firstRule}
                </p>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-5">
                  {safeUngated === 0
                    ? `All ${totalWorkflows} workflows already carry human sign-off gates. Move straight to your formal legal counsel or statutory bias certifier for final sign-off.`
                    : `Handing ${safeUngated} ungated workflows directly to a ${formatUsd(outsideQuote)} compliance vendor locks in bloated remediation fees. Clean up shadow tools and wire human gates first in a ${formatUsd(scopeSprint)} scope audit or ${formatUsd(buildSprint)} 21-day build sprint.`}
                </p>
                <Link
                  href={`/schedule?source=ai-hiring-eu-act&leak=${encodeURIComponent(`${safeUngated} Ungated AI Workflows`)}`}
                  className="button button-gold w-full justify-center"
                >
                  Scope your operational gate cleanup ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. THREE CLEANUP STEPS & CROSS-LINKS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <p className="eyebrow">
            <i /> Order of Operations
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
            Three operational moves before paying statutory AI auditors
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {CLEANUP_MOVES.map((item) => (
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
              Comparing AI governance software vendors, bias certifiers, or assurance firms?
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/advisory-vs-holistic-ai" className="hover:underline">
                Richard Ewing vs. Holistic AI ↗
              </Link>
              <Link href="/compare/advisory-vs-babl-ai" className="hover:underline">
                Richard Ewing vs. BABL AI ↗
              </Link>
              <Link href="/compare/advisory-vs-rsm" className="hover:underline">
                Richard Ewing vs. RSM US ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="ai-hiring-eu-act"
            metricLabel="Ungated High-Risk Workflows"
            metricValue={`${safeUngated} of ${totalWorkflows}`}
            headline="Install Human Stop-Buttons Before External AI Audits Start"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} workflow triage call, or lock in the ${formatUsd(buildSprint)} 21-day build sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> General Counsel &amp; HR Leader Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions legal and HR leaders ask about AI hiring and EU readiness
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
