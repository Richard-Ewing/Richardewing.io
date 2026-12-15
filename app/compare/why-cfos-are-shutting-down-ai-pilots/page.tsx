import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { DollarSign, AlertCircle, ArrowRight } from 'lucide-react';
import EmergencyTriageCard from '@/components/EmergencyTriageCard';
import AdvisoryCTA from '@/components/AdvisoryCTA';

export const metadata: Metadata = {
    title: 'Why CFOs Are Shutting Down AI Pilots',
    description: 'CFOs and boards cancel six-figure AI pilots when inference burn and cleanup drag erase margin. Calculate real Return on AI Investment (ROAI).',
    keywords: [
        'why cfos kill ai pilots', 'ai pilot failure rate 2026', 'enterprise ai roi calculation',
        'why companies cancel ai projects', 'board ai budget scrutiny', 'roai return on ai investment'
    ],
    alternates: { canonical: 'https://www.richardewing.io/compare/why-cfos-are-shutting-down-ai-pilots' },
};

export default function WhyCFOsShuttingDownPilotsPage() {
    return (
        <main className="min-h-screen bg-[#F5F0EB] pt-32 pb-24">
            <div className="max-w-4xl mx-auto px-6">
                
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-rose-200 bg-rose-50 text-rose-800 font-mono text-xs tracking-widest font-bold uppercase">
                        <DollarSign size={14} /> Executive AI Finance
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-grotesk font-bold text-[#1A1A1A] mb-4">
                        Why CFOs Are Canceling AI Pilots in 2026
                    </h1>
                    <p className="text-lg text-[#4A4A4A] max-w-2xl mx-auto">
                        Companies spent millions greenlighting internal AI experiments in 2024 and 2025. Now finance chiefs are asking for hard dollar returns and finding almost none.
                    </p>
                </div>

                {/* Emergency Triage Card */}
                <EmergencyTriageCard 
                    headline="The AI Pilot Write-Off Crisis"
                    symptom="Your company spent $300,000 on an internal AI proof-of-concept or chatbot. Six months later, it is barely used by employees and cannot demonstrate a single dollar of gross margin improvement."
                    quickChecks={[
                        "Did the project define a measurable dollar savings or revenue target before development started?",
                        "What is your ongoing monthly token and server cost per active internal user?",
                        "Can your engineering team prove whether this software is a capitalizable asset or pure operating waste?"
                    ]}
                    whyItBroke="Most AI pilots were started as hype-driven tech experiments rather than business economics projects. When the initial excitement wears off, ongoing token bills and high maintenance costs eat up all potential value."
                    directFix="Tie every AI initiative directly to measurable headcount savings or gross margin expansion before asking for further budget."
                    toolLink={{
                        label: "Audit Your AI ROI Timeline",
                        href: "/tools/ai-roi-timeline"
                    }}
                    citationSnippet="CFOs are canceling enterprise AI pilots because over 80% fail to demonstrate positive unit economics or capitalizable software value after initial proof-of-concept funding."
                />

                {/* Plain English Deep Dive */}
                <div className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] p-8 mb-8 shadow-sm">
                    <h2 className="text-2xl font-grotesk font-bold text-[#1A1A1A] mb-4">
                        What the Board Actually Cares About
                    </h2>
                    <p className="text-[#4A4A4A] leading-relaxed mb-4">
                        Board members and finance leaders do not care which foundation model you use or how clever your prompt engineering is. They care about two simple financial questions:
                    </p>

                    <div className="space-y-4 my-6">
                        <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                            <h3 className="font-bold text-zinc-900 text-sm mb-1">1. Did this reduce our cost to serve customers?</h3>
                            <p className="text-sm text-zinc-700">If customer support headcount and agency contractor bills stayed the same after launching an AI tool, there is zero operational ROI.</p>
                        </div>
                        <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                            <h3 className="font-bold text-zinc-900 text-sm mb-1">2. Did this increase our net profit margins?</h3>
                            <p className="text-sm text-zinc-700">If an AI feature brings in $50,000 in customer subscriptions but costs $45,000 in monthly API tokens, it is destroying company valuation.</p>
                        </div>
                    </div>

                    <h3 className="text-xl font-grotesk font-bold text-[#1A1A1A] mb-3">
                        How to Defend (or Fix) Your AI Budget
                    </h3>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed mb-3">
                        Before your next executive review, run our CFO Capitalization Audit and AI Unit Economics tools to build a deterministic, boardroom-ready business case with hard numbers.
                    </p>
                </div>

                {/* First-Person CFO Margin Check */}
                <div className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] p-8 mb-8 shadow-sm">
                    <h2 className="text-2xl font-grotesk font-bold text-[#1A1A1A] mb-4">
                        Why I Tell Engineering Leaders to Burn the &quot;Hours Saved&quot; Survey
                    </h2>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed mb-4">
                        When a VP of Product walks into a budget review claiming staff saved 4 hours a week, every experienced CFO stops listening. If headcount stayed flat, contractor invoices stayed flat, and monthly cloud spend jumped $18,000, the ledger sees pure overhead with zero cash payback.
                    </p>
                    <p className="text-sm text-[#4A4A4A] leading-relaxed mb-4">
                        Before any quarterly board meeting I advise on, I require one honest 3-line contribution check: <strong>Verified Hard Cost Replaced + New Paid Revenue - (Monthly Token Bill + Maintenance Engineering Hours)</strong>. If that total runs negative for two consecutive quarters, freeze new vendor licenses and fix routing waste before requesting another dollar.
                    </p>
                    <div className="p-4 bg-[#F5F0EB] rounded-xl border border-[rgba(0,0,0,0.08)]">
                        <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-1">Which Pilots Actually Pass Finance Review</p>
                        <p className="text-sm text-[#4A4A4A]">
                            I tell a CIO to double down only on narrow workflows backed by an existing cost ledger: tier-1 support ticket deflection with measured seat savings, or deterministic contract review where external legal fees drop on month-end statements.
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-[rgba(0,0,0,0.08)] p-6 mb-8 shadow-sm">
                    <h2 className="text-sm font-mono font-bold text-zinc-700 uppercase tracking-widest mb-4">
                        CFO QBR Defense &amp; Advisory Comparisons
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href="/advisory/deal-desk-qbr-defense" className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-amber-400 transition-colors">
                            <div className="text-sm font-bold text-[#1A1A1A] mb-1">Deal Desk &amp; QBR Margin Defense ↗</div>
                            <p className="text-xs text-[#4A4A4A]">Install discount floors, written usage ceilings, and clean quarterly board margin proof.</p>
                        </Link>
                        <Link href="/compare/advisory-vs-rsm" className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-amber-400 transition-colors">
                            <div className="text-sm font-bold text-[#1A1A1A] mb-1">Richard Ewing vs. RSM US ↗</div>
                            <p className="text-xs text-[#4A4A4A]">Add internal executive meeting hours to national consulting quotes before signing an advisory letter.</p>
                        </Link>
                        <Link href="/compare/advisory-vs-gartner" className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 hover:border-amber-400 transition-colors">
                            <div className="text-sm font-bold text-[#1A1A1A] mb-1">Richard Ewing vs. Gartner ↗</div>
                            <p className="text-xs text-[#4A4A4A]">Compare annual analyst seat renewals per shipped decision against pay-per-decision working sprints.</p>
                        </Link>
                    </div>
                </div>

                <AdvisoryCTA variant="compare" />
            </div>
        </main>
    );
}
