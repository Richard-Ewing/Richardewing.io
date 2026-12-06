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

const FUNNEL_MODELS = [
  {
    kicker: 'MODEL 01 · OPEN FREEMIUM',
    title: 'Forever-Free AI Access',
    summary:
      'Works only when monthly free-user delivery cost is pennies and free users pull paid team members in quickly.',
  },
  {
    kicker: 'MODEL 02 · TIME-BOXED TRIAL',
    title: '7-to-14-Day Capped Trial',
    summary:
      'Gives real buyers enough runs to prove workflow value while shutting off unpaid bills on Day 14.',
  },
  {
    kicker: 'MODEL 03 · DEAL-DESK GUARDRAILS',
    title: 'Rules-Based Volume Tiers',
    summary:
      'Replaces ad-hoc sales rep discounting with written volume steps tied to annual prepay or usage minimums.',
  },
];

export default function FreemiumVsTrialAiClient({ faqs }: { faqs: FaqEntry[] }) {
  const [activePool, setActivePool] = useState<number>(4000);
  const [conversionPct, setConversionPct] = useState<number>(4);
  const [freeUserCost, setFreeUserCost] = useState<number>(3.5);
  const [listPrice, setListPrice] = useState<number>(120);
  const [discountPct, setDiscountPct] = useState<number>(18);

  const paidUsers = Math.max(1, Math.round((activePool * conversionPct) / 100));
  const unpaidUsers = Math.max(0, activePool - paidUsers);

  const grossListRevenue = paidUsers * listPrice;
  const discountLeak = grossListRevenue * (discountPct / 100);
  const freeTierBill = unpaidUsers * freeUserCost;
  const totalLeak = discountLeak + freeTierBill;
  const netContribution = grossListRevenue - totalLeak;
  const isUnderwater = netContribution < 0;

  const maxColVal = Math.max(grossListRevenue, discountLeak, freeTierBill, Math.abs(netContribution), 1);
  const baseY = 178;
  const maxBarH = 118;

  const col1H = Math.min(maxBarH, Math.max(8, (grossListRevenue / maxColVal) * maxBarH));
  const col2H = Math.min(maxBarH, Math.max(6, (discountLeak / maxColVal) * maxBarH));
  const col3H = Math.min(maxBarH, Math.max(6, (freeTierBill / maxColVal) * maxBarH));
  const col4H = Math.min(maxBarH, Math.max(8, (Math.abs(netContribution) / maxColVal) * maxBarH));

  const ewingSprint = ADVISORY_OFFERS.SPRINT_14D_USD;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        {/* 01. EDITORIAL CENTERED MASTHEAD + 3-MODEL COMPARISON STRIP */}
        <section className="bg-[#faf8f2] border-b border-[var(--line)]">
          <div className="max-w-[var(--max)] mx-auto px-[5vw] py-14 sm:py-20">
            <div className="max-w-4xl">
              <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--gold)] mb-3">
                Updated December 2026 · Free-to-Paid Funnel &amp; Sales Discount Check
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] font-medium text-[var(--ink)] mb-5">
                Open freemium at the top and rogue sales discounts at the bottom can put an AI product underwater in sixty days.
              </h1>
              <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[var(--muted)] mb-8 max-w-3xl">
                Free plans worked in older software because hosting an extra unpaid account cost
                almost nothing. On AI products, ninety-five unpaid accounts burning real monthly
                computing bills plus a sales team handing out 25% ad-hoc discounts quietly wipe out
                gross profit. Plug in your actual signup pool, conversion rate, and average
                discount to test your funnel before your CFO pulls the plug.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
              {FUNNEL_MODELS.map((item) => (
                <div key={item.kicker} className="bg-white border border-[var(--line)] rounded-xl p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gold)] block mb-1">
                    {item.kicker}
                  </span>
                  <p className="font-serif text-xl font-medium text-[var(--ink)] m-0">{item.title}</p>
                  <p className="text-xs text-[var(--muted)] mt-1.5 m-0 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#freemium-bleed-calc" className="button button-gold">
                Run your free-tier &amp; discount check ↗
              </a>
              <Link href="/schedule?source=freemium-vs-trial-ai" className="button button-outline">
                Book a {formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pricing teardown
              </Link>
            </div>
          </div>
        </section>

        {/* 02. LIVE 4-COLUMN NET CONTRIBUTION BRIDGE SVG */}
        <section id="freemium-bleed-calc" className="max-w-[var(--max)] mx-auto px-[5vw] py-14">
          <div className="bg-white border border-[var(--line)] rounded-2xl p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--gold)] block mb-1">
                  LIVE MONTHLY FUNNEL PROFIT BRIDGE (YOUR REAL NUMBERS)
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] m-0">
                  Watch free-user bills and sales discounts eat into paid list revenue
                </h2>
              </div>
              <span className="font-mono text-[11px] text-[var(--muted)]">
                {paidUsers.toLocaleString('en-US')} paid · {unpaidUsers.toLocaleString('en-US')} unpaid active
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-4 sm:p-5">
                  <svg
                    viewBox="0 0 600 230"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Live four-column monthly profit bridge comparing gross paid list revenue against sales discount leak, free-user AI delivery bills, and net monthly cash kept"
                  >
                    <title>Monthly gross paid revenue vs. sales discount and free-tier bleed</title>

                    <line x1={32} y1={baseY} x2={568} y2={baseY} stroke="#dfd9cd" strokeWidth={1.5} />

                    {/* Column 1: List Paid Revenue */}
                    <motion.rect
                      x={54}
                      width={96}
                      rx={6}
                      initial={false}
                      animate={{ y: baseY - col1H, height: col1H }}
                      fill="#29473b"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={102} y={Math.max(24, baseY - col1H - 8)} textAnchor="middle" fill="#162e26" fontSize="11" fontWeight="700" fontFamily="var(--mono)">
                      {formatUsd(grossListRevenue)}
                    </text>
                    <text x={102} y={198} textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      List Paid Rev
                    </text>

                    {/* Column 2: Sales Discount Leak */}
                    <motion.rect
                      x={186}
                      width={96}
                      rx={6}
                      initial={false}
                      animate={{ y: baseY - col2H, height: col2H }}
                      fill="#b77a35"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={234} y={Math.max(24, baseY - col2H - 8)} textAnchor="middle" fill="#8a5a24" fontSize="11" fontWeight="700" fontFamily="var(--mono)">
                      {discountLeak > 0 ? `-${formatUsd(discountLeak)}` : formatUsd(0)}
                    </text>
                    <text x={234} y={198} textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Sales Discounts
                    </text>

                    {/* Column 3: Free-User Delivery Bill */}
                    <motion.rect
                      x={318}
                      width={96}
                      rx={6}
                      initial={false}
                      animate={{ y: baseY - col3H, height: col3H }}
                      fill="#9f1239"
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text x={366} y={Math.max(24, baseY - col3H - 8)} textAnchor="middle" fill="#9f1239" fontSize="11" fontWeight="700" fontFamily="var(--mono)">
                      -{formatUsd(freeTierBill)}
                    </text>
                    <text x={366} y={198} textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      Free-User Bills
                    </text>

                    {/* Column 4: Net Cash Kept / Shortfall */}
                    <motion.rect
                      x={450}
                      width={96}
                      rx={6}
                      initial={false}
                      animate={{ y: baseY - col4H, height: col4H }}
                      fill={isUnderwater ? '#be123c' : '#162e26'}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                    <text
                      x={498}
                      y={Math.max(24, baseY - col4H - 8)}
                      textAnchor="middle"
                      fill={isUnderwater ? '#9f1239' : '#162e26'}
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="var(--mono)"
                    >
                      {netContribution < 0 ? `-${formatUsd(Math.abs(netContribution))}` : formatUsd(netContribution)}
                    </text>
                    <text x={498} y={198} textAnchor="middle" fill="#18181b" fontSize="11" fontWeight="600" fontFamily="var(--sans)">
                      {isUnderwater ? 'Monthly Shortfall' : 'Net Kept'}
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="free-pool">Monthly active free &amp; trial users</label>
                      <span className="font-mono text-[var(--forest)]">{activePool.toLocaleString('en-US')}</span>
                    </div>
                    <input
                      id="free-pool"
                      type="range"
                      min={200}
                      max={20000}
                      step={200}
                      value={activePool}
                      onChange={(e) => setActivePool(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="conv-rate">Free-to-paid conversion rate</label>
                      <span className="font-mono text-[var(--forest)]">{conversionPct}%</span>
                    </div>
                    <input
                      id="conv-rate"
                      type="range"
                      min={1}
                      max={20}
                      step={1}
                      value={conversionPct}
                      onChange={(e) => setConversionPct(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="free-cost">Monthly AI cost per unpaid user</label>
                      <span className="font-mono text-rose-800">${freeUserCost.toFixed(2)}</span>
                    </div>
                    <input
                      id="free-cost"
                      type="range"
                      min={0.5}
                      max={15}
                      step={0.5}
                      value={freeUserCost}
                      onChange={(e) => setFreeUserCost(Number(e.target.value))}
                      className="w-full accent-rose-700 h-2 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="list-price">Monthly list price per paid customer</label>
                      <span className="font-mono text-[var(--forest)]">{formatUsd(listPrice)}/mo</span>
                    </div>
                    <input
                      id="list-price"
                      type="range"
                      min={25}
                      max={500}
                      step={5}
                      value={listPrice}
                      onChange={(e) => setListPrice(Number(e.target.value))}
                      className="w-full accent-[var(--forest)] h-2 cursor-pointer"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <div className="flex justify-between text-sm font-semibold text-[var(--ink)] mb-1.5">
                      <label htmlFor="rep-discount">Average discretionary sales rep discount</label>
                      <span className="font-mono text-amber-800">{discountPct}% ({formatUsd(discountLeak)}/mo lost)</span>
                    </div>
                    <input
                      id="rep-discount"
                      type="range"
                      min={0}
                      max={40}
                      step={1}
                      value={discountPct}
                      onChange={(e) => setDiscountPct(Number(e.target.value))}
                      className="w-full accent-amber-700 h-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[var(--forest2)] text-white rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#f3e3c6] block mb-2">
                  YOUR FUNNEL MARGIN READOUT
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      Combined Monthly Bleed
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-white">
                      {formatUsd(totalLeak)}
                    </span>
                  </div>
                  <div className="bg-white/10 rounded-xl p-3.5 border border-white/15">
                    <span className="block font-mono text-[10px] uppercase text-zinc-200">
                      {isUnderwater ? 'Monthly Shortfall' : 'Net Monthly Kept'}
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#f3e3c6]">
                      {netContribution < 0
                        ? `-${formatUsd(Math.abs(netContribution))}`
                        : formatUsd(netContribution)}
                    </span>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-zinc-100 mb-5">
                  {isUnderwater
                    ? `Your funnel is losing ${formatUsd(Math.abs(netContribution))} every month before paying a single engineer or salesperson. Cap unpaid usage with a 7-to-14-day trial and replace ${discountPct}% ad-hoc rep discounts with written volume tiers immediately.`
                    : `Unpaid accounts (${formatUsd(freeTierBill)}/mo) plus ${discountPct}% sales discounting (${formatUsd(discountLeak)}/mo) strip ${formatUsd(totalLeak)} every month out of ${formatUsd(grossListRevenue)} in list sales. If your team has fewer than twenty customers, tighten your trial cap this Friday yourself; otherwise my ${formatUsd(ewingSprint)} 14-day sprint fixes both leaks together.`}
                </p>
                <Link
                  href={`/schedule?source=freemium-vs-trial-ai&leak=${encodeURIComponent(`${formatUsd(totalLeak)}/mo Funnel Bleed`)}`}
                  style={{ color: '#09090b' }}
                  className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#d8c7a8] !text-zinc-950 font-semibold text-sm hover:opacity-95 transition-opacity min-h-[44px]"
                >
                  Fix your trial caps &amp; discount table ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 03. RELATED PRICING GUIDES */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-6">
          <div className="bg-[var(--paper2)] border border-[var(--line)] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <span className="text-sm font-medium text-[var(--ink)]">
              Want to stress-test your paid billing tiers or compare outside pricing advisors too?
            </span>
            <div className="flex flex-wrap gap-5 text-xs font-semibold text-[var(--forest)]">
              <Link href="/compare/pass-through-vs-credit-ai-pricing" className="hover:underline">
                Pass-Through vs. Credit Pricing ↗
              </Link>
              <Link href="/compare/output-vs-outcome-ai-pricing" className="hover:underline">
                Output vs. Outcome Pricing ↗
              </Link>
              <Link href="/advisory/deal-desk-qbr-defense" className="hover:underline">
                Deal Desk &amp; QBR Defense ↗
              </Link>
              <Link href="/compare/ai-pricing-consulting-alternatives" className="hover:underline">
                All Pricing Consulting Alternatives ↗
              </Link>
            </div>
          </div>
        </section>

        {/* 04. DRAWER + FAQS */}
        <section className="max-w-[var(--max)] mx-auto px-[5vw] py-10">
          <ScorecardCheckoutDrawer
            source="freemium-vs-trial-ai"
            metricLabel="Combined Free-Tier & Discount Leak"
            metricValue={`${formatUsd(totalLeak)}/mo`}
            headline="Turn Unpaid AI Usage and Ad-Hoc Discounts Into Predictable Gross Profit"
            subheadline={`Start with my ${formatUsd(ADVISORY_OFFERS.WORKBOOK_KIT_USD)} workbook, book a ${formatUsd(ADVISORY_OFFERS.TEARDOWN_60MIN_USD)} pricing teardown, or lock in the ${formatUsd(ewingSprint)} 14-day pricing sprint.`}
          />

          <div className="mt-12 max-w-4xl">
            <p className="eyebrow">
              <i /> CFO &amp; Head of Sales Questions
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl leading-tight font-medium text-[var(--ink)] mb-6">
              Questions SaaS founders and finance leads ask before capping a free plan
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
