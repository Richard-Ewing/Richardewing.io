import React from 'react';
import Link from 'next/link';

interface EcosystemNextStepProps {
  topic?: string;
  category?: string;
  sourceSlug: string;
}

type TrackKey = 'governance' | 'career' | 'engineering' | 'economics';

function classifyTrack(topic = '', category = ''): TrackKey {
  const haystack = `${topic} ${category}`.toLowerCase();
  if (
    /career|resume|hiring|interview|promotion|workplace|leadership|meat-proxy|workslop|botsitting|junior|seed-corn|span|flatter|manager|empire/.test(
      haystack
    )
  ) {
    return 'career';
  }
  if (
    /governance|security|agent|database|kill-switch|guardrail|mcp|memory|context|shadow|breach|rogue|exogram|persistence|authority|transaction/.test(
      haystack
    )
  ) {
    return 'governance';
  }
  if (
    /vibe|debt|copilot|cursor|antigravity|muse|coding|review|dora|software|engineering|refactor|migration|insolvency/.test(
      haystack
    )
  ) {
    return 'engineering';
  }
  return 'economics';
}

const TRACK_CARDS: Record<
  TrackKey,
  {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tool: { label: string; title: string; desc: string; href: string };
    venture: { label: string; title: string; desc: string; href: string; external?: boolean };
    advisory: { label: string; title: string; desc: string; cta: string };
  }
> = {
  governance: {
    eyebrow: 'Runtime & Governance Flywheel',
    heading: 'Turn this architecture into enforceable controls.',
    subtitle: 'Move from policy docs to deterministic runtime checks, live memory boundaries, and board-ready audit trails.',
    tool: {
      label: '01 / Free Diagnostic',
      title: 'MCP & Agent Security Auditor',
      desc: 'Score agent write permissions, shadow delegation gaps, and database boundary exposure in two minutes.',
      href: '/tools/mcp-security-auditor',
    },
    venture: {
      label: '02 / Built Infrastructure',
      title: 'Exogram.ai Runtime Layer',
      desc: 'Inspect the 3-gate deterministic control plane and persistent AI memory layer built for real production workflows.',
      href: 'https://exogram.ai',
      external: true,
    },
    advisory: {
      label: '03 / Direct Working Session',
      title: 'Architecture Boundary Audit',
      desc: 'Bring your live agent stack, database scopes, and vendor contracts for a direct 1-on-1 working session.',
      cta: 'Book Boundary Review',
    },
  },
  career: {
    eyebrow: 'Career & Leadership Flywheel',
    heading: 'Apply these operating habits across your team or search.',
    subtitle: 'Pair plain-English leadership playbooks with verified career records and structured engineering hiring scorecards.',
    tool: {
      label: '01 / Leadership Playbooks',
      title: 'AI Workplace & Leadership Hub',
      desc: 'Field-tested rules for cutting workslop, fixing 8-report manager spans, and rebuilding executive trust.',
      href: '/ai-workplace-leadership',
    },
    venture: {
      label: '02 / Free Career Tool',
      title: 'CareerWin.ai Resume Check',
      desc: 'Check your resume free with no sign-up and tailor honest 1-page applications built strictly from verified facts.',
      href: 'https://careerwin.ai/teardown',
      external: true,
    },
    advisory: {
      label: '03 / Executive Reset',
      title: 'Team & Org Operating Review',
      desc: 'Bring your org chart, manager spans, or hiring loop for a candid 30-minute or 60-minute leadership reset.',
      cta: 'Book Working Session',
    },
  },
  engineering: {
    eyebrow: 'Engineering Economics Flywheel',
    heading: 'Quantify your hidden review drag and code liability.',
    subtitle: 'Translate maintenance creep, AI PR pileups, and architecture drift into clear CFO and board dollar figures.',
    tool: {
      label: '01 / Free Calculator',
      title: 'Product Debt Index (PDI)',
      desc: 'Measure how much of your engineering payroll is trapped in maintenance drag versus new revenue output.',
      href: '/tools/pdi',
    },
    venture: {
      label: '02 / Companion Diagnostic',
      title: 'PR Review Bottleneck Calc',
      desc: 'Calculate senior engineer hours burned auditing AI-generated pull requests before hiring more developers.',
      href: '/tools/code-review-bottleneck-calc',
    },
    advisory: {
      label: '03 / Fixed-Scope Sprint',
      title: '14-Day Backlog & P&L Reset',
      desc: 'Cut dead backlog initiatives, isolate review bottlenecks, and restore shipping speed inside two weeks.',
      cta: 'Scope Turnaround Sprint',
    },
  },
  economics: {
    eyebrow: 'AI Unit Economics Flywheel',
    heading: 'Stress-test your AI margins before the next board review.',
    subtitle: 'Check whether your heaviest customers are expanding gross margin or quietly turning growth into cloud burn.',
    tool: {
      label: '01 / Free Calculator',
      title: 'AI Unit Economics (AUEB)',
      desc: 'Model token burn, retry multipliers, and per-seat gross margin floors across your live pricing tiers.',
      href: '/tools/aueb',
    },
    venture: {
      label: '02 / Instant Operator Kit',
      title: 'Pricing & Sprints Ladder',
      desc: 'Start with the $29 Operating Kit (5 Excel models + board deck) or book a fixed-scope turnaround sprint.',
      href: '/pricing-sprints',
    },
    advisory: {
      label: '03 / Direct Working Session',
      title: '60-Min P&L Teardown ($450)',
      desc: 'Walk through your real cloud invoices, feature margins, and pricing tiers 1-on-1 with Richard Ewing.',
      cta: 'Book P&L Teardown',
    },
  },
};

export default function EcosystemNextStep({
  topic,
  category,
  sourceSlug,
}: EcosystemNextStepProps) {
  const track = classifyTrack(topic, category);
  const config = TRACK_CARDS[track];
  const scheduleHref = `/schedule?source=${encodeURIComponent(sourceSlug)}`;

  return (
    <section
      aria-label="Connected Ecosystem Next Steps"
      className="my-12 rounded-2xl border border-[var(--line,rgba(36,51,43,0.16))] bg-[#faf8f2] p-6 sm:p-8 shadow-sm"
    >
      <div className="mb-6">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--gold,#b77a35)] block mb-1">
          {config.eyebrow}
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--ink,#1e2924)] leading-tight mb-2">
          {config.heading}
        </h2>
        <p className="text-sm text-[var(--muted,#66716a)] max-w-2xl leading-relaxed">
          {config.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href={config.tool.href}
          prefetch={false}
          className="group rounded-xl border border-[var(--line,rgba(36,51,43,0.14))] bg-white p-5 flex flex-col justify-between hover:border-[var(--forest,#29473b)] transition-colors"
        >
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--gold,#b77a35)]">
              {config.tool.label}
            </span>
            <h3 className="font-serif text-lg font-bold text-[var(--ink,#1e2924)] group-hover:text-[var(--forest,#29473b)] mt-1.5 mb-2">
              {config.tool.title}
            </h3>
            <p className="text-xs text-[var(--muted,#66716a)] leading-relaxed mb-4">
              {config.tool.desc}
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-[var(--forest,#29473b)]">
            Open Tool &rarr;
          </span>
        </Link>

        {config.venture.external ? (
          <a
            href={config.venture.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-xl border border-[var(--line,rgba(36,51,43,0.14))] bg-white p-5 flex flex-col justify-between hover:border-[var(--forest,#29473b)] transition-colors"
          >
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--gold,#b77a35)]">
                {config.venture.label}
              </span>
              <h3 className="font-serif text-lg font-bold text-[var(--ink,#1e2924)] group-hover:text-[var(--forest,#29473b)] mt-1.5 mb-2">
                {config.venture.title}
              </h3>
              <p className="text-xs text-[var(--muted,#66716a)] leading-relaxed mb-4">
                {config.venture.desc}
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[var(--forest,#29473b)]">
              Visit Platform ↗
            </span>
          </a>
        ) : (
          <Link
            href={config.venture.href}
            prefetch={false}
            className="group rounded-xl border border-[var(--line,rgba(36,51,43,0.14))] bg-white p-5 flex flex-col justify-between hover:border-[var(--forest,#29473b)] transition-colors"
          >
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--gold,#b77a35)]">
                {config.venture.label}
              </span>
              <h3 className="font-serif text-lg font-bold text-[var(--ink,#1e2924)] group-hover:text-[var(--forest,#29473b)] mt-1.5 mb-2">
                {config.venture.title}
              </h3>
              <p className="text-xs text-[var(--muted,#66716a)] leading-relaxed mb-4">
                {config.venture.desc}
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-[var(--forest,#29473b)]">
              Explore Option &rarr;
            </span>
          </Link>
        )}

        <Link
          href={scheduleHref}
          prefetch={false}
          className="group rounded-xl border border-[var(--forest,#29473b)] bg-[#1e3327] text-white p-5 flex flex-col justify-between hover:bg-[#16281e] transition-colors"
        >
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#d8c7a8]">
              {config.advisory.label}
            </span>
            <h3 className="font-serif text-lg font-bold text-white mt-1.5 mb-2">
              {config.advisory.title}
            </h3>
            <p className="text-xs text-zinc-200 leading-relaxed mb-4">
              {config.advisory.desc}
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-[#e6c786]">
            {config.advisory.cta} &rarr;
          </span>
        </Link>
      </div>

      {/* Lateral Ecosystem Strip */}
      <div className="mt-5 pt-4 border-t border-[var(--line,rgba(36,51,43,0.12))] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <span className="text-[10px] uppercase tracking-widest text-[var(--muted,#66716a)]">
          Keep Exploring
        </span>
        <div className="flex flex-wrap items-center gap-4 font-bold text-[var(--forest,#29473b)]">
          <Link href="/research/publications" prefetch={false} className="hover:underline">
            Verified Press Ledger
          </Link>
          <Link href="/newsletter" prefetch={false} className="hover:underline">
            Weekly Briefing
          </Link>
          <a
            href="https://www.youtube.com/@RichardEwingAI"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            YouTube @RichardEwingAI ↗
          </a>
          <a
            href="https://exogram.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Exogram.ai ↗
          </a>
          <a
            href="https://careerwin.ai/teardown"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            CareerWin.ai ↗
          </a>
        </div>
      </div>
    </section>
  );
}
