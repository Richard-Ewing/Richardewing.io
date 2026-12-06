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

type ArchetypeKey = 'flat' | 'hybrid' | 'credits' | 'job';

interface PricingArchetype {
  label: string;
  trapNote: string;
  price: number;
  medianCost: number;
  heavyMult: number;
  recoveryPct: number;
}

const ARCHETYPES: Record<ArchetypeKey, PricingArchetype> = {
  flat: {
    label: 'Flat Unlimited AI Add-On',
    trapNote: 'Easiest to sell on a website, fastest to bleed cash when power accounts run 8x normal volume with zero cap.',
    price: 125,
    medianCost: 30,
    heavyMult: 8,
    recoveryPct: 0,
  },
  hybrid: {
    label: 'Platform Base + Usage Band',
    trapNote: 'Protects predictable monthly base revenue while forcing heavy accounts to step up into paid volume bands.',
    price: 250,
    medianCost: 35,
    heavyMult: 7,
    recoveryPct: 80,
  },
  credits: {
    label: 'Prepaid Credit Pool',
    trapNote: 'Locks in upfront cash and hard ceilings, provided credit units map clearly to plain business actions buyers understand.',
    price: 200,
    medianCost: 30,
    heavyMult: 6,
    recoveryPct: 90,
  },
  job: {
    label: 'Pay Per Finished Job',
    trapNote: 'Scales cleanly with heavy volume, yet requires ironclad written rules defining what counts as a completed job.',
    price: 300,
    medianCost: 45,
    heavyMult: 5,
    recoveryPct: 100,
  },
};

function formatSignedUsd(value: number): string {
  const rounded = Math.round(value);
  if (rounded === 0) return formatUsd(0);
  return rounded < 0 ? `-${formatUsd(Math.abs(rounded))}` : formatUsd(rounded);
}

const TEARDOWN_BLINDSPOTS = [
  {
    step: 'BLINDSPOT 01 · HIDDEN ORDER-FORM CAPS',
    title: 'Public Pages Say Unlimited While Contracts Carry Fair-Use Ceilings',
    detail:
      'Big software brands routinely advertise simple flat add-ons on their marketing site while quietly writing strict monthly volume caps into enterprise terms. Copying only the webpage skips the shield.',
  },
  {
    step: 'BLINDSPOT 02 · PRIVATE CLOUD COMMITS',
    title: 'Multi-Million-Dollar Vendor Discounts Do Not Transfer to You',
    detail:
      'A giant public vendor buying volume commitments at half your delivery rate can turn a profit at a sticker price that leaves a mid-market software company underwater.',
  },
  {
    step: 'BLINDSPOT 03 · LOSS-LEADER SUBSIDIES',
    title: 'Some Public AI Stickers Intentionally Lose Money to Defend Core Seats',
    detail:
      'Incumbents often subsidize a cheap AI add-on to stop customers from leaving their core platform. Unless your core suite generates massive cushion, copying a loss-leader kills gross margin.',
  },
];

export default function AiCompanyPricingTeardownsClient({ faqs }: { faqs: FaqEntry[] }) {
  const [archetype, setArchetype] = useState<ArchetypeKey>('flat');
  const [monthlyPrice, setMonthlyPrice] = useState<number>(125);
  const [medianCost, setMedianCost] = useState<number>(30);
  const [heavyMult, setHeavyMult] = useState<number>(8);
  const [recoveryPct, setRecoveryPct] = useState<number>(0);

  const pickArchetype = (key: ArchetypeKey) => {
    setArchetype(key);
    const preset = ARCHETYPES[key];
    setMonthlyPrice(preset.price);
    setMedianCost(preset.medianCost);
    setHeavyMult(preset.heavyMult);
    setRecoveryPct(preset.recoveryPct);
  };

  const medianProfit = monthlyPrice - medianCost;
  const heavyCost = medianCost * heavyMult;
  const extraHeavyCost = Math.max(0, heavyCost - medianCost);
  const heavyRevenue = Math.round(monthlyPrice + extraHeavyCost * (recoveryPct / 100));
  const heavyProfit = heavyRevenue - heavyCost;
  const cohort100Profit = 90 * medianProfit + 10 * heavyProfit;
  const heavyUnderwater = heavyProfit < 0;
  const sprintFee = ADVISORY_OFFERS.SPRINT_14D_USD;

  const zeroX = 285;
  const maxPosW = 245;
  const maxNegW = 210;
  const maxMag = Math.max(Math.abs(medianProfit), Math.abs(heavyProfit), monthlyPrice, 1);

  const medianIsNeg = medianProfit < 0;
  const medianBarW =
    medianProfit === 0
      ? 4
      : medianIsNeg
        ? Math.min(maxNegW, Math.max(8, (Math.abs(medianProfit) / maxMag) * maxNegW))
        : Math.min(maxPosW, Math.max(8, (medianProfit / maxMag) * maxPosW));
  const medianBarX = medianIsNeg ? zeroX - medianBarW : zeroX;

  const heavyIsNeg = heavyProfit < 0;
  const heavyBarW =
    heavyProfit === 0
      ? 4
      : heavyIsNeg
        ? Math.min(maxNegW, Math.max(8, (Math.abs(heavyProfit) / maxMag) * maxNegW))
        : Math.min(maxPosW, Math.max(8, (heavyProfit / maxMag) * maxPosW));
  const heavyBarX = heavyIsNeg ? zeroX - heavyBarW : zeroX;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. DEEP FOREST EXECUTIVE BANNER */}
        <section className="bg-[var(--forest2)] text-white border-b border-white/10">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#f3e3c6] mb-3">
              Updated December 2026 · Public AI Pricing Model Stress Test
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-white mb-5">
                  Copying another AI company&apos;s pricing page copies the sticker without the hidden unit math.
                </h1>
                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-zinc-100 mb-7 max-w-3xl">
                  Every week a CEO or VP of Product sends me a public teardown of another software
                  vendor&apos;s AI price card and asks if we should match it. Public teardowns show
                  storefront labels, never heavy-user cost spikes or private contract caps. Test all
                  four real AI pricing models against your own customer math below, or fix your live
                  price sheet with me in {ADVISORY_OFFERS.SPRINT_14D_DAYS} days for{' '}
                  {formatUsd(sprintFee)} flat.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#pricing-teardown-stress-calc" className="button button-gold">
                    Stress-test all 4 AI pricing models ↗
                  </a>
                  <Link
                    href="/schedule?source=ai-pricing-teardowns"
                    className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition"
                  >
                    Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} price card review
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/10 border border-white/15 rounded-2xl p-6">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f3e3c6] block mb-2">
                  INSPIRATION VS. UNIT REALITY
                </span>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-3">
                  <strong>Read Monetizely and Growth Unhinged</strong> to see how peers name plans
                  and structure public websites across your market.
                </p>
                <p className="text-[14px] leading-relaxed text-zinc-200 m-0">
                  <strong>Bring me in before launch</strong> so your CFO verifies that top-10% heavy
                  customers stay profitable under your exact cloud bills.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. LIVE 4-ARCHETYPE HEAVY-USER MARGIN SPLIT SVG */}
        <section id="pricing-teardown-stress-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE 4-ARCHETYPE HEAVY-USER MARGIN STRESS TEST
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  See how a pricing model behaves on normal users versus your heaviest 10%
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                Pick an archetype preset, then dial in your real price and delivery cost
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-7">
              {(Object.keys(ARCHETYPES) as ArchetypeKey[]).map((key) => {
                const active = archetype === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => pickArchetype(key)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-[var(--forest2)] text-white border-[var(--forest2)]'
                        : 'bg-[#faf8f2] text-[var(--ink)] border-[var(--line)] hover:bg-[var(--paper2)]'
                    }`}
                  >
                    {ARCHETYPES[key].label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 235"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live diverging bar chart comparing typical customer monthly net profit against top 10 percent heavy user net profit around a zero-dollar breakeven line"
                  >
                    <title>Typical customer versus top-10% heavy user monthly profit</title>

                    <text x={45} y={20} fill="#9f1239" fontSize="10.5" fontWeight="700" fontFamily="var(--mono)">
                      UNDERWATER LOSS
                    </text>
                    <text x={zeroX} y={20} textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="700" fontFamily="var(--mono)">
                      $0 BREAKEVEN
                    </text>
                    <text x={555} y={20} textAnchor="end" fill="#29473b" fontSize="10.5" fontWeight="700" fontFamily="var(--mono)">
                      NET PROFIT / MO
                    </text>

                    <line x1={zeroX} y1={28} x2={zeroX} y2={198} stroke="#71717a" strokeWidth="1.5" strokeDasharray="4 3" />

                    {/* Row 1: Median Customer */}
                    <text x={45} y={54} fill="#18181b" fontSize="11.5" fontWeight="700" fontFamily="var(--sans)">
                      Typical Customer (90% of book): {formatSignedUsd(medianProfit)}/mo
                    </text>
                    <rect x={45} y={62} width={510} height={30} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      y={62}
                      height={30}
                      rx={5}
                      initial={false}
                      animate={{
                        x: medianBarX,
                        width: medianBarW,
                        fill: medianIsNeg ? '#9f1239' : '#29473b',
                      }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={45} y={108} fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      Billed {formatUsd(monthlyPrice)} minus {formatUsd(medianCost)} monthly AI delivery bill
                    </text>

                    {/* Row 2: Top 10% Heavy Customer */}
                    <text x={45} y={138} fill={heavyIsNeg ? '#9f1239' : '#162e26'} fontSize="11.5" fontWeight="700" fontFamily="var(--sans)">
                      Top 10% Heavy User ({heavyMult}x volume): {formatSignedUsd(heavyProfit)}/mo
                    </text>
                    <rect x={45} y={146} width={510} height={30} rx={6} fill="#ebe7dc" />
                    <motion.rect
                      y={146}
                      height={30}
                      rx={5}
                      initial={false}
                      animate={{
                        x: heavyBarX,
                        width: heavyBarW,
                        fill: heavyIsNeg ? '#9f1239' : '#162e26',
                      }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={45} y={194} fill="#52525b" fontSize="10.5" fontFamily="var(--mono)">
                      Billed {formatUsd(heavyRevenue)} minus {formatUsd(heavyCost)} heavy AI bill ({recoveryPct}% overage recovery)
                    </text>

                    <text x={45} y={222} fill="#18181b" fontSize="11" fontWeight="700" fontFamily="var(--mono)">
                      100-Account Blended Monthly Gross Profit: {formatSignedUsd(cohort100Profit)}/mo
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="td-price">Monthly price per typical account</label>
                      <span className="font-mono text-[var(--forest)] shrink-0 whitespace-nowrap">
                        {formatUsd(monthlyPrice)}/mo
                      </span>
                    </div>
                    <input
                      id="td-price"
                      type="range"
                      min={25}
                      max={2500}
                      step={25}
                      value={monthlyPrice}
                      onChange={(e) => setMonthlyPrice(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="td-median-cost">Monthly AI cost for a normal user</label>
                      <span className="font-mono text-rose-800 shrink-0 whitespace-nowrap">
                        {formatUsd(medianCost)}/mo
                      </span>
                    </div>
                    <input
                      id="td-median-cost"
                      type="range"
                      min={5}
                      max={600}
                      step={5}
                      value={medianCost}
                      onChange={(e) => setMedianCost(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="td-mult">Top-10% heavy user multiplier</label>
                      <span className="font-mono text-[var(--gold)] shrink-0 whitespace-nowrap">
                        {heavyMult}x volume
                      </span>
                    </div>
                    <input
                      id="td-mult"
                      type="range"
                      min={2}
                      max={20}
                      step={1}
                      value={heavyMult}
                      onChange={(e) => setHeavyMult(Number(e.target.value))}
                      className="w-full accent-[var(--gold)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between gap-3 text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="td-recovery">Extra heavy-user bill recovered</label>
                      <span className="font-mono text-[var(--forest)] shrink-0 whitespace-nowrap">
                        {recoveryPct}%
                      </span>
                    </div>
                    <input
                      id="td-recovery"
                      type="range"
                      min={0}
                      max={100}
                      step={10}
                      value={recoveryPct}
                      onChange={(e) => setRecoveryPct(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#faf8f2] border border-[var(--line)] rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--gold)] block mb-2">
                  YOUR PRICING MODEL VERDICT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      Top-10% User Net
                    </span>
                    <span
                      className={`font-serif text-xl sm:text-2xl font-bold ${
                        heavyUnderwater ? 'text-rose-800' : 'text-[var(--forest)]'
                      }`}
                    >
                      {formatSignedUsd(heavyProfit)}
                    </span>
                  </div>
                  <div className="bg-white rounded-xl p-3.5 border border-[var(--line)]">
                    <span className="block font-mono text-[10px] uppercase text-[var(--muted)]">
                      100-Account Net / Mo
                    </span>
                    <span
                      className={`font-serif text-xl sm:text-2xl font-bold ${
                        cohort100Profit < 0 ? 'text-rose-800' : 'text-[var(--ink)]'
                      }`}
                    >
                      {formatSignedUsd(cohort100Profit)}
                    </span>
                  </div>
                </div>
                <p className="text-[13.5px] font-semibold text-[var(--ink)] mb-2">
                  {ARCHETYPES[archetype].label}:
                </p>
                <p className="text-[14px] leading-relaxed text-[var(--muted)] mb-4">
                  {ARCHETYPES[archetype].trapNote}
                </p>
                <p className="text-[14px] leading-relaxed text-[var(--ink)] mb-5">
                  {medianProfit < 0
                    ? `Even a typical account loses ${formatUsd(Math.abs(medianProfit))}/mo at ${formatUsd(monthlyPrice)} versus ${formatUsd(medianCost)} delivery cost, and top-10% heavy accounts hit ${formatSignedUsd(heavyProfit)}/mo. Raise your base price floor before adding volume tiers.`
                    : heavyUnderwater
                      ? `Your normal account makes ${formatSignedUsd(medianProfit)}/mo, yet each top-10% power account loses ${formatUsd(Math.abs(heavyProfit))}/mo because ${recoveryPct}% overage recovery cannot absorb a ${heavyMult}x delivery bill (${formatUsd(heavyCost)}/mo). Add clear volume ceilings before launching this price card.`
                      : heavyProfit === 0
                        ? `With ${recoveryPct}% heavy-user recovery, ${heavyMult}x power accounts break even at ${formatUsd(0)}/mo while normal accounts carry ${formatSignedUsd(cohort100Profit)}/mo across 100 accounts.`
                        : `With ${recoveryPct}% heavy-user recovery, even ${heavyMult}x power accounts stay positive at ${formatSignedUsd(heavyProfit)}/mo, yielding ${formatSignedUsd(cohort100Profit)}/mo across 100 accounts.`}
                </p>
                <Link
                  href={`/schedule?source=ai-pricing-teardowns&leak=${encodeURIComponent(`${formatSignedUsd(heavyProfit)}/mo Power-User Net`)}`}
                  className="button button-gold w-full justify-center"
                >
                  Stress-test your live price card ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. THREE TEARDOWN BLINDSPOTS & CROSS-LINKS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-8">
          <p className="eyebrow">
            <i /> Behind the Public Price Page
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
            Three traps hidden behind every viral AI pricing teardown
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {TEARDOWN_BLINDSPOTS.map((item) => (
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
              Comparing AI pricing directories, newsletters, or renewal tier structures?
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/advisory-vs-monetizely-pricingio" className="hover:underline">
                Richard Ewing vs. Monetizely &amp; Pricing I/O ↗
              </Link>
              <Link href="/compare/ai-pricing-newsletters-vs-sprint" className="hover:underline">
                Pricing Newsletters vs. 14-Day Fix ↗
              </Link>
              <Link href="/compare/seat-expansion-vs-usage-tier-expansion" className="hover:underline">
                Seat vs. Usage Tier Expansion ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="ai-pricing-teardowns"
            metricLabel="Top-10% Heavy User Monthly Net"
            metricValue={formatSignedUsd(heavyProfit)}
            headline="Verify Heavy-User Profit Before Copying Any Public Price Card"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pricing teardown, or run the ${formatUsd(sprintFee)} 14-day pricing sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CEO, CFO &amp; VP of Product Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions software teams ask before copying a competitor&apos;s AI pricing model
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
