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

export default function VsRingstoneClient({ faqs }: { faqs: FaqEntry[] }) {
  const [dealStage, setDealStage] = useState<'pre-loi' | 'exclusivity'>('pre-loi');
  const [arrBand, setArrBand] = useState<'lower-mid' | 'large-rollup'>('lower-mid');
  const [mainWorry, setMainWorry] = useState<'margin' | 'it-sweep'>('margin');
  const [quotedFee, setQuotedFee] = useState<number>(45000);
  const [quotedWeeks, setQuotedWeeks] = useState<number>(5);

  const pickRingstone =
    mainWorry === 'it-sweep' || (dealStage === 'exclusivity' && arrBand === 'large-rollup');

  const ewFee = ADVISORY_OFFERS.PE_AUDIT_14D_USD;
  const ewWeeks = ADVISORY_OFFERS.PE_AUDIT_14D_WEEKS;
  const maxFee = Math.max(quotedFee, ewFee, 1);
  const maxWeeks = Math.max(quotedWeeks, ewWeeks, 1);
  const feeSaved = Math.max(0, quotedFee - ewFee);
  const weeksSaved = Math.max(0, quotedWeeks - ewWeeks);

  const scheduleTag = pickRingstone
    ? `Add-On Margin Check vs ${formatUsd(quotedFee)} Sweep`
    : `${formatUsd(feeSaved)} Saved & ${weeksSaved} Wks Faster`;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. WARM SPLIT MASTHEAD WITH DYNAMIC USER-DRIVEN TIMELINE & FEE SVG */}
        <section className="bg-[#faf8f2] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                  Updated November 2026 · Private Equity Diligence Comparison
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-[var(--ink)] mb-5">
                  An 85-point IT checklist can pass a deal that still bleeds cash on heavy AI users.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] mb-7 max-w-2xl">
                  RingStone runs thorough 85-area buy-side and sell-side technical due diligence
                  for private equity teams. I run focused {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS}-day
                  operator audits for {formatUsd(ewFee)} fixed so we expose AI margin leaks,
                  mispriced tiers, and dead roadmap payroll before you sign exclusivity.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#ringstone-fit" className="button button-gold">
                    Model your own diligence quote ↗
                  </a>
                  <Link href="/schedule?source=vs-ringstone" className="button button-outline">
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pre-LOI gut-check
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6]">
                    LIVE QUOTE VS. {ADVISORY_OFFERS.PE_AUDIT_14D_DAYS}-DAY AUDIT
                  </span>
                  <span className="font-mono text-[10px] text-zinc-200">
                    Updates from your sliders below
                  </span>
                </div>
                <svg
                  viewBox="0 0 420 225"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Live comparison of your quoted diligence fee and timeline against Richard Ewing fixed 14-day audit"
                >
                  <title>Your quoted diligence scope versus Richard Ewing 14-day PE audit</title>
                  <text x={4} y={18} fill="#f4f1e9" fontSize="12" fontWeight="600" fontFamily="var(--sans)">
                    Fee: Your Quote ({formatUsd(quotedFee)}) vs. Ewing ({formatUsd(ewFee)})
                  </text>
                  <rect x={4} y={28} width={408} height={18} rx={5} fill="rgba(255,255,255,0.12)" />
                  <motion.rect
                    x={4}
                    y={28}
                    height={18}
                    rx={5}
                    fill="#7aa894"
                    initial={false}
                    animate={{ width: Math.max(24, (quotedFee / maxFee) * 408) }}
                    transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                  />
                  <rect x={4} y={52} width={408} height={18} rx={5} fill="rgba(255,255,255,0.12)" />
                  <motion.rect
                    x={4}
                    y={52}
                    height={18}
                    rx={5}
                    fill="#d8a25e"
                    initial={false}
                    animate={{ width: Math.max(24, (ewFee / maxFee) * 408) }}
                    transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                  />

                  <text x={4} y={118} fill="#f4f1e9" fontSize="12" fontWeight="600" fontFamily="var(--sans)">
                    Weeks to Memo: Your Quote ({quotedWeeks} wks) vs. Ewing ({ewWeeks} wks)
                  </text>
                  <rect x={4} y={128} width={408} height={18} rx={5} fill="rgba(255,255,255,0.12)" />
                  <motion.rect
                    x={4}
                    y={128}
                    height={18}
                    rx={5}
                    fill="#7aa894"
                    initial={false}
                    animate={{ width: Math.max(24, (quotedWeeks / maxWeeks) * 408) }}
                    transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                  />
                  <rect x={4} y={152} width={408} height={18} rx={5} fill="rgba(255,255,255,0.12)" />
                  <motion.rect
                    x={4}
                    y={152}
                    height={18}
                    rx={5}
                    fill="#d8a25e"
                    initial={false}
                    animate={{ width: Math.max(24, (ewWeeks / maxWeeks) * 408) }}
                    transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                  />

                  <text x={4} y={204} fill="#f3e3c6" fontSize="11.5" fontFamily="var(--mono)">
                    DELTA: {formatUsd(feeSaved)} CASH DIFFERENCE · {weeksSaved} WKS FASTER
                  </text>
                </svg>
                <p className="text-[12px] text-zinc-200 mt-3 mb-0 leading-relaxed">
                  Enter the real proposal sitting on your desk below. Zero guessed competitor
                  pricing; every bar calculates straight from your numbers and my published{' '}
                  {formatUsd(ewFee)} fee.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. ASYMMETRIC 3-CARD BENTO REALITY CHECK */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <p className="eyebrow">
            <i /> Field Notes From Deal Rooms
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl leading-tight font-medium text-[var(--ink)] max-w-3xl mb-8">
            Why clean security scores still hide bad acquisition math
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-7">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-2">
                WHAT CHECKLISTS MISS
              </span>
              <h3 className="font-serif text-2xl text-[var(--ink)] mb-3">
                Healthy servers cannot save upside-down pricing
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[var(--muted)] mb-3">
                I have reviewed software targets whose infrastructure passed every standard box on
                a long diligence rubric. Uptime looked solid. Security policies were written down.
              </p>
              <p className="text-[14.5px] leading-relaxed text-[var(--ink)] mb-0">
                Nobody noticed that the target&apos;s newest AI add-on carried unlimited usage on a
                flat monthly fee, so its biggest accounts cost more to serve than they paid. One
                quarter after close, your operating partner inherits a profit hole.
              </p>
            </div>

            <div className="lg:col-span-4 bg-[var(--paper2)] border border-[var(--line)] rounded-2xl p-6 sm:p-7">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--forest)] block mb-2">
                HONEST DISQUALIFIER
              </span>
              <h3 className="font-serif text-2xl text-[var(--ink)] mb-3">
                When RingStone is the right hire
              </h3>
              <p className="text-[14.5px] leading-relaxed text-[var(--muted)] mb-3">
                If your fund is acquiring a complex multi-location business and your lender wants an
                85-area sweep across servers, backups, hiring pipelines, and network security, call
                RingStone.
              </p>
              <p className="text-[14.5px] leading-relaxed text-[var(--ink)] mb-0">
                I am one senior operator, not a ten-person IT auditing firm. I will tell you on our
                first call when your transaction needs their full bench.
              </p>
            </div>

            <div className="lg:col-span-3 bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-2">
                  MY 14-DAY SCOPE
                </span>
                <h3 className="font-serif text-xl text-[var(--ink)] mb-3">
                  Three checks before signing
                </h3>
                <ul className="space-y-2.5 text-[13.5px] text-[var(--ink)] pl-0 list-none m-0">
                  <li>1. Top-20 customer profit vs. real AI bill</li>
                  <li>2. Share of payroll trapped on dead features</li>
                  <li>3. First 100 days cash-back repricing plan</li>
                </ul>
              </div>
              <Link
                href="/advisory/sell-side-technical-due-diligence"
                style={{ color: '#29473b' }}
                className="mt-5 text-xs font-semibold border-b border-[var(--gold)] pb-0.5 self-start"
              >
                Read the sell-side prep guide ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 03. INTERACTIVE 60-SECOND DEAL FIT SCORER */}
        <section id="ringstone-fit" className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
              60-SECOND DEAL FIT &amp; QUOTE CHECK
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Enter your deal scope and proposal quote to compare both paths
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="rs-quoted-fee">External diligence proposal on your desk</label>
                    <span className="font-mono text-[var(--forest)]">{formatUsd(quotedFee)}</span>
                  </div>
                  <input
                    id="rs-quoted-fee"
                    type="range"
                    min={15000}
                    max={120000}
                    step={5000}
                    value={quotedFee}
                    onChange={(e) => setQuotedFee(Number(e.target.value))}
                    className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                    <label htmlFor="rs-quoted-weeks">Quoted calendar weeks to final memo</label>
                    <span className="font-mono text-[var(--forest)]">{quotedWeeks} weeks</span>
                  </div>
                  <input
                    id="rs-quoted-weeks"
                    type="range"
                    min={2}
                    max={10}
                    step={1}
                    value={quotedWeeks}
                    onChange={(e) => setQuotedWeeks(Number(e.target.value))}
                    className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                  />
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[var(--ink)] mb-2">
                    1. Where is the deal today?
                  </span>
                  <div className="inline-flex flex-wrap rounded-xl bg-[var(--paper2)] p-1 border border-[var(--line)] gap-1">
                    {([
                      ['pre-loi', 'Pre-LOI Screening'],
                      ['exclusivity', 'Exclusivity Signed'],
                    ] as const).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={dealStage === val}
                        onClick={() => setDealStage(val)}
                        className={`relative px-4 py-2 text-xs font-semibold rounded-lg min-h-[44px] sm:min-h-[36px] transition-colors ${
                          dealStage === val ? 'text-white' : 'text-[var(--ink)]'
                        }`}
                      >
                        {dealStage === val && (
                          <motion.span
                            layoutId="rs-stage-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-lg bg-[var(--forest2)]"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[var(--ink)] mb-2">
                    2. Target annual revenue size
                  </span>
                  <div className="inline-flex flex-wrap rounded-xl bg-[var(--paper2)] p-1 border border-[var(--line)] gap-1">
                    {([
                      ['lower-mid', '$3M to $50M Software'],
                      ['large-rollup', '$100M+ Multi-Entity Roll-Up'],
                    ] as const).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={arrBand === val}
                        onClick={() => setArrBand(val)}
                        className={`relative px-4 py-2 text-xs font-semibold rounded-lg min-h-[44px] sm:min-h-[36px] transition-colors ${
                          arrBand === val ? 'text-white' : 'text-[var(--ink)]'
                        }`}
                      >
                        {arrBand === val && (
                          <motion.span
                            layoutId="rs-arr-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-lg bg-[var(--forest2)]"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[var(--ink)] mb-2">
                    3. Biggest unanswered question for your committee
                  </span>
                  <div className="inline-flex flex-wrap rounded-xl bg-[var(--paper2)] p-1 border border-[var(--line)] gap-1">
                    {([
                      ['margin', 'Customer Margin & AI Cost Risk'],
                      ['it-sweep', '85-Area IT & Cyber Sweep'],
                    ] as const).map(([val, label]) => (
                      <button
                        key={val}
                        type="button"
                        aria-pressed={mainWorry === val}
                        onClick={() => setMainWorry(val)}
                        className={`relative px-4 py-2 text-xs font-semibold rounded-lg min-h-[44px] sm:min-h-[36px] transition-colors ${
                          mainWorry === val ? 'text-white' : 'text-[var(--ink)]'
                        }`}
                      >
                        {mainWorry === val && (
                          <motion.span
                            layoutId="rs-worry-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-lg bg-[var(--forest2)]"
                          />
                        )}
                        <span className="relative z-10">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  RECOMMENDED MOVE
                </span>
                <h3 className="font-serif text-2xl text-[var(--ink)] mb-3">
                  {pickRingstone
                    ? 'Hire RingStone for the full IT sweep'
                    : `Start with my ${formatUsd(ewFee)} 14-day margin audit`}
                </h3>
                <p className="text-[14px] leading-relaxed text-[var(--muted)] mb-5">
                  {pickRingstone
                    ? `Your deal calls for a multi-person specialist bench scoring every IT and cyber box. If you also want me to sanity-check AI pricing and gross margin alongside your ${formatUsd(quotedFee)} sweep, add one ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} call.`
                    : `Compared against your ${formatUsd(quotedFee)} (${quotedWeeks}-week) quote, we can inspect customer profitability, AI cost exposure, and dead roadmap payroll in ${ewWeeks} weeks for ${formatUsd(ewFee)} flat.`}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Fee Difference
                    </span>
                    <span className="font-serif text-xl font-bold text-[var(--forest2)]">
                      {formatUsd(feeSaved)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Weeks Saved
                    </span>
                    <span className="font-serif text-xl font-bold text-[var(--ink)]">
                      {weeksSaved} weeks
                    </span>
                  </div>
                </div>
                <Link
                  href={`/schedule?source=vs-ringstone&leak=${encodeURIComponent(scheduleTag)}`}
                  style={{ color: '#ffffff' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[var(--forest2)] !text-white font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Book a pre-close call with Richard ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-12">
          <ScorecardCheckoutDrawer
            source="vs-ringstone"
            metricLabel="Published Audit Fee"
            metricValue={`${formatUsd(ewFee)} Fixed`}
            headline="Verify AI Margins & Backlog Math Before Your Deal Locks"
            subheadline={`Download the ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} diligence workbook, bring a live deal to a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} session, or book the full ${ADVISORY_OFFERS.PE_AUDIT_14D_DAYS}-day PE audit.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> Deal Team Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              What operating partners ask when comparing RingStone and Richard Ewing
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
