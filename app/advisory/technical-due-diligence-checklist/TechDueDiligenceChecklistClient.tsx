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

type GateStatus = 'clean' | 'unverified' | 'red';

interface DealGate {
  id: string;
  shortLabel: string;
  title: string;
  detail: string;
  fullWeightPct: number;
}

const DEAL_GATES: DealGate[] = [
  {
    id: 'uncapped-ai',
    shortLabel: 'AI Usage',
    title: 'Uncapped customer AI usage inside flat enterprise plans',
    detail: 'Heavy buyers run unlimited automated jobs while paying a frozen annual fee that wipes out account margin.',
    fullWeightPct: 4,
  },
  {
    id: 'single-person',
    shortLabel: 'Key Person',
    title: 'One engineer holds billing or core product keys',
    detail: 'If the founder or one senior builder walks out six months after close, releases freeze while payroll stalls.',
    fullWeightPct: 3,
  },
  {
    id: 'custom-branches',
    shortLabel: 'One-Off Code',
    title: 'Private custom branches promised to top five accounts',
    detail: 'Every flagship buyer runs a separate software copy, forcing your team to patch five forks on every upgrade.',
    fullWeightPct: 4,
  },
  {
    id: 'expiring-licenses',
    shortLabel: 'Vendor Ties',
    title: 'Shared parent or expiring software licenses at close',
    detail: 'Master vendor discounts or parent directories terminate at closing day, jumping monthly hosting costs immediately.',
    fullWeightPct: 3,
  },
  {
    id: 'bug-payroll',
    shortLabel: 'Bug Payroll',
    title: 'Over half of engineering hours stuck on maintenance',
    detail: 'When bug fixes swallow the majority of sprint capacity, post-close roadmap promises slip by three quarters.',
    fullWeightPct: 4,
  },
  {
    id: 'data-rights',
    shortLabel: 'Data Rights',
    title: 'Missing customer permission on automated workflows',
    detail: 'Enterprise buyers freeze renewals when legal discovers their records feed automated models without written sign-off.',
    fullWeightPct: 3,
  },
];

const INITIAL_STATUSES: Record<string, GateStatus> = {
  'uncapped-ai': 'red',
  'single-person': 'unverified',
  'custom-branches': 'unverified',
  'expiring-licenses': 'clean',
  'bug-payroll': 'red',
  'data-rights': 'unverified',
};

const FIELD_MOVES = [
  {
    step: 'CHECK 01 · DAY 1 TO DAY 4',
    title: 'Pull Account-Level AI Bills Before Reading Pitch Decks',
    detail:
      'Management decks always show blended gross margin across the entire company. I pair top twenty customer invoices against actual monthly AI and hosting usage so your Deal Partner sees which flagship logos lose cash.',
  },
  {
    step: 'CHECK 02 · DAY 5 TO DAY 9',
    title: 'Separate Real Roadmap Speed From One-Off Sales Favors',
    detail:
      'Many software targets look fast because engineers ship private workarounds for vocal accounts. Auditing the last ninety days of completed tickets shows whether you are buying scalable software or disguised consulting.',
  },
  {
    step: 'CHECK 03 · DAY 10 TO DAY 14',
    title: 'Hand Your Investment Committee Exact Bid Adjustments',
    detail:
      'Instead of an 85-row checklist of minor IT reminders, you get a plain-English board memo listing every real holdback, escrow clause, and Day-1 repricing move needed to protect fund returns.',
  },
];

export default function TechDueDiligenceChecklistClient({ faqs }: { faqs: FaqEntry[] }) {
  const [enterpriseValue, setEnterpriseValue] = useState<number>(60000000);
  const [statuses, setStatuses] = useState<Record<string, GateStatus>>(INITIAL_STATUSES);

  const setGateStatus = (id: string, next: GateStatus) => {
    setStatuses((prev) => ({ ...prev, [id]: next }));
  };

  const totalExposurePct = DEAL_GATES.reduce((sum, gate) => {
    const st = statuses[gate.id];
    if (st === 'red') return sum + gate.fullWeightPct;
    if (st === 'unverified') return sum + gate.fullWeightPct * 0.5;
    return sum;
  }, 0);

  const redCount = DEAL_GATES.filter((g) => statuses[g.id] === 'red').length;
  const unverifiedCount = DEAL_GATES.filter((g) => statuses[g.id] === 'unverified').length;
  const cleanCount = DEAL_GATES.filter((g) => statuses[g.id] === 'clean').length;

  const dollarExposure = Math.round((enterpriseValue * totalExposurePct) / 100);
  const ewingAudit = ADVISORY_OFFERS.PE_AUDIT_14D_USD;

  const trackMaxW = 470;
  const startX = 65;
  const maxBarRef = Math.max(dollarExposure, enterpriseValue * 0.12, ewingAudit, 1);
  const exposureBarW =
    dollarExposure === 0 ? 0 : Math.min(trackMaxW, Math.max(14, (dollarExposure / maxBarRef) * trackMaxW));
  const auditBarW = Math.min(trackMaxW, Math.max(12, (ewingAudit / maxBarRef) * trackMaxW));

  const cellWidth = 74;
  const cellGap = 5;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DEEP FOREST EXECUTIVE BANNER */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated December 2026 · Pre-LOI Buyout Software Triage
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-white mb-5">
                  An 85-box IT checklist buries the six software red flags that actually cut buyout value.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-100 mb-7 max-w-3xl">
                  Every private equity data room arrives stuffed with polished architecture slides and
                  wide IT checklists that grade laptop policies beside core product profit. I sit with
                  your Deal Partner and CFO before exclusivity locks and test the six commercial,
                  backlog, and AI cost traps that move valuation in{' '}
                  {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS} days for {formatUsd(ewingAudit)} flat.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#pre-loi-checklist-calc" className="button button-gold">
                    Score your target deal red flags ↗
                  </a>
                  <Link
                    href="/schedule?source=tech-dd-checklist"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
                  >
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pre-LOI review
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/10 border border-white/15 rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6] block mb-2">
                  WHEN TO HIRE A BIG SWEEP
                </span>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-3">
                  <strong>Hire RingStone or Crosslake post-LOI</strong> when debt lenders or an
                  investment committee require a formal 85-area confirmatory binder across security,
                  hosting, and IT operations.
                </p>
                <p className="text-[14px] leading-relaxed text-zinc-200 m-0">
                  <strong>Bring me in pre-LOI first</strong> so you know whether hidden AI margin
                  leaks or one-off customer code forks should reprice your bid before signing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE 6-GATE DEALBREAKER HEAT STRIP & EXPOSURE SVG */}
        <section id="pre-loi-checklist-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE 6-GATE PRE-LOI SCORER (YOUR REAL TARGET DEAL)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Mark each data room gate to see your real purchase-price exposure
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                Toggle Verified Clean, Unverified, or Red Flag across all 6 gates
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 235"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live six-gate pre-LOI deal risk strip and valuation haircut bar compared to Richard Ewing fixed 14-day pre-LOI audit"
                  >
                    <title>Pre-LOI six-gate risk heat strip and valuation exposure</title>

                    <text x={startX} y={20} fill="#18181b" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      6-Gate Deal Risk Strip ({redCount} Red · {unverifiedCount} Unverified · {cleanCount} Clean)
                    </text>

                    {DEAL_GATES.map((gate, idx) => {
                      const st = statuses[gate.id];
                      const fill = st === 'red' ? '#9f1239' : st === 'unverified' ? '#b77a35' : '#29473b';
                      const label = st === 'red' ? 'FLAG' : st === 'unverified' ? 'OPEN' : 'OK';
                      const x = startX + idx * (cellWidth + cellGap);
                      return (
                        <g key={gate.id}>
                          <motion.rect
                            x={x}
                            y={30}
                            width={cellWidth}
                            height={44}
                            rx={6}
                            initial={false}
                            animate={{ fill }}
                            transition={{ duration: 0.25 }}
                          />
                          <text
                            x={x + cellWidth / 2}
                            y={49}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="10"
                            fontWeight="700"
                            fontFamily="var(--sans)"
                          >
                            {gate.shortLabel}
                          </text>
                          <text
                            x={x + cellWidth / 2}
                            y={64}
                            textAnchor="middle"
                            fill="#f4f1e9"
                            fontSize="9.5"
                            fontFamily="var(--mono)"
                          >
                            {label}
                          </text>
                        </g>
                      );
                    })}

                    {/* Track 1: Implied Purchase-Price Risk */}
                    <text x={startX} y={108} fill="#18181b" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Unpriced Deal Haircut Risk ({totalExposurePct.toFixed(1)}% of EV): {formatUsd(dollarExposure)}
                    </text>
                    <rect x={startX} y={116} width={trackMaxW} height={28} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={116}
                      height={28}
                      rx={6}
                      initial={false}
                      animate={{ width: exposureBarW }}
                      fill={redCount > 0 ? '#9f1239' : unverifiedCount > 0 ? '#b77a35' : '#29473b'}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />

                    {/* Track 2: Fixed 14-Day Pre-LOI Audit */}
                    <text x={startX} y={176} fill="#162e26" fontSize="12" fontWeight="700" fontFamily="var(--sans)">
                      Richard Ewing Pre-LOI 14-Day Audit: {formatUsd(ewingAudit)} fixed
                    </text>
                    <rect x={startX} y={184} width={trackMaxW} height={26} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      x={startX}
                      y={184}
                      height={26}
                      rx={6}
                      initial={false}
                      animate={{ width: auditBarW }}
                      fill="#162e26"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={startX} y={226} fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      Zero hourly creep · Written bid-adjustment memo in {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS} days
                    </text>
                  </svg>
                </div>

                <div>
                  <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="dd-ev-slider">Target acquisition enterprise value</label>
                    <span className="font-mono text-[var(--forest)] shrink-0 whitespace-nowrap">
                      {formatUsd(enterpriseValue)}
                    </span>
                  </div>
                  <input
                    id="dd-ev-slider"
                    type="range"
                    min={15000000}
                    max={250000000}
                    step={5000000}
                    value={enterpriseValue}
                    onChange={(e) => setEnterpriseValue(Number(e.target.value))}
                    className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                  />
                </div>

                <div className="space-y-3">
                  {DEAL_GATES.map((gate) => {
                    const st = statuses[gate.id];
                    return (
                      <div
                        key={gate.id}
                        className="rounded-xl border border-[var(--line)] bg-[#faf8f2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[var(--ink)] m-0">{gate.title}</p>
                          <p className="text-xs text-[var(--muted)] mt-1 mb-0">{gate.detail}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {(['clean', 'unverified', 'red'] as GateStatus[]).map((option) => {
                            const active = st === option;
                            const label = option === 'clean' ? 'Clean' : option === 'unverified' ? 'Unverified' : 'Red Flag';
                            const activeClass =
                              option === 'clean'
                                ? 'bg-[var(--forest)] text-white border-[var(--forest)]'
                                : option === 'unverified'
                                  ? 'bg-[var(--gold)] text-white border-[var(--gold)]'
                                  : 'bg-rose-800 text-white border-rose-800';
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => setGateStatus(gate.id, option)}
                                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                                  active
                                    ? activeClass
                                    : 'bg-white text-[var(--ink)] border-[var(--line)] hover:bg-[var(--paper2)]'
                                }`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  YOUR PRE-LOI EXPOSURE READOUT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Valuation Risk Reserve
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-rose-800">
                      {formatUsd(dollarExposure)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Open or Flagged Gates
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[var(--ink)]">
                      {redCount + unverifiedCount} of 6
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-5">
                  {dollarExposure === 0
                    ? `All six commercial gates are marked verified clean on your ${formatUsd(enterpriseValue)} target. Move straight to confirmatory legal and lender IT sign-off without paying for extra advisory layers.`
                    : `With ${redCount} confirmed red flags and ${unverifiedCount} unverified gates on a ${formatUsd(enterpriseValue)} deal, up to ${formatUsd(dollarExposure)} in post-close value sits exposed. My ${formatUsd(ewingAudit)} 14-day audit gives your Deal Partner proof to adjust price or add escrow clauses before exclusivity locks.`}
                </p>
                <Link
                  href={`/schedule?source=tech-dd-checklist&leak=${encodeURIComponent(`${formatUsd(dollarExposure)} Pre-LOI Risk`)}`}
                  className="button button-gold w-full justify-center"
                >
                  Pressure-test this target before signing ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. THREE FIELD CHECKS & CROSS-LINKS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <p className="eyebrow">
            <i /> Pre-LOI Sequence
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
            How I run a 14-day buyout audit without stalling seller momentum
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {FIELD_MOVES.map((item) => (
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
              Comparing full confirmatory diligence teams or carve-out separation timelines?
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/advisory-vs-ringstone" className="hover:underline">
                Richard Ewing vs. RingStone ↗
              </Link>
              <Link href="/compare/ai-due-diligence-alternatives" className="hover:underline">
                All 6 PE Diligence Alternatives ↗
              </Link>
              <Link href="/advisory/pe-carve-out-tsa-exit-plan" className="hover:underline">
                PE Carve-Out TSA Exit Plan ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="tech-dd-checklist"
            metricLabel="Implied Pre-LOI Valuation Risk"
            metricValue={formatUsd(dollarExposure)}
            headline="Verify Software Profit & Dealbreakers Before Bid Lock"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} data-room triage call, or lock in the ${formatUsd(ewingAudit)} 14-day PE audit.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Deal Partner &amp; Investment Committee Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions private equity teams ask before ordering technical diligence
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
