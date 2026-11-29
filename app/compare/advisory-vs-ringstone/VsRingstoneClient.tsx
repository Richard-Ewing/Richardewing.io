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

export default function VsRingstoneClient({ faqs }: { faqs: FaqEntry[] }) {
  const [dealStage, setDealStage] = useState<'pre-loi' | 'exclusivity'>('pre-loi');
  const [arrBand, setArrBand] = useState<'lower-mid' | 'large-rollup'>('lower-mid');
  const [mainWorry, setMainWorry] = useState<'margin' | 'it-sweep'>('margin');

  const pickRingstone =
    mainWorry === 'it-sweep' || (dealStage === 'exclusivity' && arrBand === 'large-rollup');

  const bars = [
    { label: 'Pre-LOI Red-Flag Speed', rw: 94, rs: 46 },
    { label: 'AI Customer Margin Math', rw: 96, rs: 52 },
    { label: 'Pricing & Dead Payroll Cuts', rw: 92, rs: 44 },
    { label: '85-Area Multi-Entity IT Sweep', rw: 38, rs: 96 },
  ];

  const scheduleTag = pickRingstone
    ? 'Pre-Close Margin Check Alongside Full IT Sweep'
    : '14-Day $15K Pre-LOI Margin & AI Cost Audit';

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. WARM SPLIT MASTHEAD WITH DARK FOREST 4-AXIS COVERAGE CHART */}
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
                  for private equity teams. I run focused 14-day operator audits for $15,000 fixed
                  that expose AI margin leaks, mispriced tiers, and dead roadmap payroll before you
                  sign exclusivity.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#ringstone-fit" className="button button-gold">
                    Run the 60-second deal fit check ↗
                  </a>
                  <Link href="/schedule?source=vs-ringstone" className="button button-outline">
                    Book a $450 pre-LOI gut-check
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6]">
                    WHERE EACH TEAM EXCELS
                  </span>
                  <span className="font-mono text-[10px] text-zinc-200">
                    Gold: Ewing · Sage: RingStone
                  </span>
                </div>
                <svg
                  viewBox="0 0 420 225"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Four-axis diligence comparison between Richard Ewing and RingStone"
                >
                  <title>Diligence focus comparison: Richard Ewing vs RingStone</title>
                  {bars.map((row, idx) => {
                    const y = 10 + idx * 54;
                    return (
                      <g key={row.label}>
                        <text x={4} y={y + 12} fill="#f4f1e9" fontSize="12" fontWeight="600" fontFamily="var(--sans)">
                          {row.label}
                        </text>
                        <rect x={4} y={y + 19} width={408} height={10} rx={4} fill="rgba(255,255,255,0.1)" />
                        <motion.rect
                          x={4}
                          y={y + 19}
                          height={10}
                          rx={4}
                          fill="#d8a25e"
                          initial={false}
                          animate={{ width: (row.rw / 100) * 408 }}
                          transition={{ duration: 0.65, delay: idx * 0.06 }}
                        />
                        <rect x={4} y={y + 33} width={408} height={10} rx={4} fill="rgba(255,255,255,0.1)" />
                        <motion.rect
                          x={4}
                          y={y + 33}
                          height={10}
                          rx={4}
                          fill="#7aa894"
                          initial={false}
                          animate={{ width: (row.rs / 100) * 408 }}
                          transition={{ duration: 0.65, delay: idx * 0.06 + 0.08 }}
                        />
                      </g>
                    );
                  })}
                </svg>
                <p className="text-[12px] text-zinc-200 mt-3 mb-0 leading-relaxed">
                  Based on RingStone&apos;s public 85-area PE technical due diligence scope as of
                  November 2026 versus my published $15,000 fixed 14-day margin audit.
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
                Nobody noticed that the company&apos;s newest AI add-on had unlimited usage on a
                flat monthly fee, so its twenty biggest accounts cost more to serve than they paid.
                One quarter after close, your operating partner inherits a profit hole.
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
              60-SECOND DEAL FIT SCORER
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Match your transaction stage to the right diligence team
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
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
                    : 'Start with my $15,000 14-day margin audit'}
                </h3>
                <p className="text-[14px] leading-relaxed text-[var(--muted)] mb-5">
                  {pickRingstone
                    ? 'Your profile calls for a multi-person specialist bench scoring every IT, cyber, and operational box. If you also want a fast commercial sanity check on AI pricing and gross margin before signing, add a single $450 call.'
                    : 'You need clear answers on customer profitability, AI cost exposure, and dead roadmap payroll before you lock closing terms. I deliver that memo directly in fourteen days for $15,000 flat.'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Turnaround
                    </span>
                    <span className="font-serif text-xl font-bold text-[var(--forest2)]">
                      {pickRingstone ? '4 to 6 Weeks' : '14 Days Fixed'}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Published Starting Fee
                    </span>
                    <span className="font-serif text-xl font-bold text-[var(--ink)]">
                      {pickRingstone ? '$450 Add-On' : '$15,000 Flat'}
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
            metricValue="$15,000 Fixed"
            headline="Verify AI Margins & Backlog Math Before Your Deal Locks"
            subheadline="Download the $29 diligence workbook, bring a live deal to a $450 60-minute session, or book the full 14-day PE audit."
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
