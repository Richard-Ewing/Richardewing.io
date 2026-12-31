import type { Metadata } from 'next';
import Link from 'next/link';
import { RESEARCH_CORPUS, VERIFIED_PUBLICATION_COUNT } from '@/app/lib/research-corpus';
import { PublicationCard } from '@/components/editorial/PublicationCard';

export const metadata: Metadata = {
  title: 'Canonical Frameworks & Publisher Archives',
  description:
    'Access canonical AI economics frameworks, CIO.com and Built In column recaps, and diagnostic calculators built for CEOs, CFOs, and VPs of Engineering.',
  alternates: {
    canonical: 'https://www.richardewing.io/articles',
  },
  openGraph: {
    title: 'Canonical Frameworks & Publisher Archives | Richard Ewing',
    description:
      'Access canonical AI economics frameworks, CIO.com and Built In column recaps, and diagnostic calculators built for CEOs, CFOs, and VPs of Engineering.',
    url: 'https://www.richardewing.io/articles',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canonical Frameworks & Publisher Archives | Richard Ewing',
    description:
      'Access canonical AI economics frameworks, CIO.com and Built In column recaps, and diagnostic calculators built for CEOs, CFOs, and VPs of Engineering.',
    images: ['https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg'],
  },
};

export default function ArticlesPage() {
  const cioCount = RESEARCH_CORPUS.filter((a) => a.publisher === 'CIO.com').length;
  const builtInCount = RESEARCH_CORPUS.filter((a) => a.publisher === 'Built In').length;
  const beehiivCount = RESEARCH_CORPUS.filter((a) => a.publisher === 'Beehiiv').length;
  const recentHighlights = RESEARCH_CORPUS.slice(0, 9);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Canonical Frameworks & Publisher Archives',
    description:
      'Canonical economic frameworks, publisher column recaps, and companion diagnostic calculators by Richard Ewing.',
    url: 'https://www.richardewing.io/articles',
    author: {
      '@type': 'Person',
      name: 'Richard Ewing',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: 'https://www.richardewing.io/articles' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Header */}
      <section className="inner-hero">
        <div className="inner-art" />
        <div className="inner-copy">
          <p className="eyebrow">
            <i /> Canonical Frameworks &amp; Press Archives
          </p>
          <h1>Canonical Frameworks &amp; Column Archives</h1>
          <p className="inner-lede">
            Explore Richard Ewing&apos;s flagship economic doctrine, publisher-specific column
            archives across CIO.com, Built In, and HackerNoon, and companion calculators.
          </p>
          <div className="actions">
            <Link className="button button-gold" href="/research/publications">
              Search All {VERIFIED_PUBLICATION_COUNT} Press Works ↗
            </Link>
            <Link className="button button-outline" href="/blog">
              Read On-Site Teardowns &rarr;
            </Link>
          </div>
        </div>

        <aside className="inner-aside glass">
          <span>THE OPERATING INVARIANT</span>
          <strong>Evidence over hype. Always.</strong>
          <p>
            Every framework and column links straight to a free calculator, runtime defense,
            or fixed-scope turnaround path.
          </p>
        </aside>
      </section>

      {/* Flagship Frameworks & Publisher Archives Feeder Section */}
      <section className="section">
        <div className="section-heading mb-10">
          <p className="eyebrow">
            <i /> Core Models &amp; Publisher Recaps
          </p>
          <h2>Flagship Frameworks &amp; Column Archives</h2>
          <p>
            Direct 1-click access to foundational economic models, publisher archives, and executive diagnostics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-[#faf8f2] border border-[var(--line)] rounded-xl flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono text-[var(--gold)] uppercase font-bold tracking-wider">01 / DOCTRINE</span>
              <h3 className="font-serif text-lg font-bold text-[var(--ink)] my-2">Flagship Frameworks</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed mb-4">
                Foundational models quantifying technical liabilities and agentic workflow risks.
              </p>
            </div>
            <ul className="space-y-2 text-xs font-mono font-bold text-[var(--forest)] border-t border-[var(--line)] pt-3">
              <li><Link href="/articles/frameworks/technical-insolvency-date" className="hover:underline">Technical Insolvency Date ↗</Link></li>
              <li><Link href="/articles/frameworks/vibe-coding-debt" className="hover:underline">Vibe Coding Debt ↗</Link></li>
              <li><Link href="/articles/frameworks/shadow-agents" className="hover:underline">Shadow Agents ↗</Link></li>
              <li><Link href="/articles/frameworks/return-on-ai-investment" className="hover:underline">Return on AI Investment ↗</Link></li>
            </ul>
          </div>

          <div className="p-6 bg-[#faf8f2] border border-[var(--line)] rounded-xl flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono text-[var(--gold)] uppercase font-bold tracking-wider">02 / PRESS ARCHIVES</span>
              <h3 className="font-serif text-lg font-bold text-[var(--ink)] my-2">Publisher Recaps</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed mb-4">
                Verified outlet-by-outlet column archives synced directly with live feeds.
              </p>
            </div>
            <ul className="space-y-2 text-xs font-mono font-bold text-[var(--forest)] border-t border-[var(--line)] pt-3">
              <li><Link href="/articles/recap/cio-com" className="hover:underline">CIO.com Archive ({cioCount}) ↗</Link></li>
              <li><Link href="/articles/recap/built-in" className="hover:underline">Built In Archive ({builtInCount}) ↗</Link></li>
              <li><Link href="/articles/recap/hackernoon" className="hover:underline">HackerNoon &amp; MtP Archive ↗</Link></li>
              <li><Link href="/newsletter" className="hover:underline">Beehiiv Newsletter ({beehiivCount}) ↗</Link></li>
            </ul>
          </div>

          <div className="p-6 bg-[#faf8f2] border border-[var(--line)] rounded-xl flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono text-[var(--gold)] uppercase font-bold tracking-wider">03 / DIAGNOSTICS</span>
              <h3 className="font-serif text-lg font-bold text-[var(--ink)] my-2">Primary Diagnostics</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed mb-4">
                Interactive calculators to stress-test your AI unit economics and technical debt.
              </p>
            </div>
            <ul className="space-y-2 text-xs font-mono font-bold text-[var(--forest)] border-t border-[var(--line)] pt-3">
              <li><Link href="/tools/pdi" className="hover:underline">Product Debt Index (PDI) ↗</Link></li>
              <li><Link href="/reality-check" className="hover:underline">AI Reality Check ↗</Link></li>
              <li><Link href="/tools/aueb" className="hover:underline">AI Unit Economics (AUEB) ↗</Link></li>
              <li><Link href="/tools/mcp-security-auditor" className="hover:underline">MCP Security Auditor ↗</Link></li>
            </ul>
          </div>

          <div className="p-6 bg-[#faf8f2] border border-[var(--line)] rounded-xl flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono text-[var(--gold)] uppercase font-bold tracking-wider">04 / GOVERNANCE</span>
              <h3 className="font-serif text-lg font-bold text-[var(--ink)] my-2">Briefings &amp; Ventures</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed mb-4">
                Executive role guides, leadership playbooks, and built software platforms.
              </p>
            </div>
            <ul className="space-y-2 text-xs font-mono font-bold text-[var(--forest)] border-t border-[var(--line)] pt-3">
              <li><Link href="/ai-workplace-leadership" className="hover:underline">AI Workplace &amp; Leadership ↗</Link></li>
              <li><Link href="/for-cfos" className="hover:underline">CFO Governance Briefing ↗</Link></li>
              <li><Link href="/exogram" className="hover:underline">Exogram Runtime Layer ↗</Link></li>
              <li><Link href="/careerwin" className="hover:underline">CareerWin.ai Platform ↗</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Latest Verified Publications Highlight Grid */}
      <section className="section border-t border-[var(--line)]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">
              <i /> Latest Verified Releases
            </p>
            <h2 className="font-serif text-3xl font-medium text-[var(--ink)] mt-1">
              Recent Columns &amp; Teardowns
            </h2>
          </div>
          <Link className="button button-outline" href="/research/publications">
            Open Full Searchable Index ({VERIFIED_PUBLICATION_COUNT}) &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentHighlights.map((art) => (
            <PublicationCard
              key={art.id}
              title={art.title}
              publisher={art.publisher}
              date={art.date}
              thesis={art.thesis}
              url={art.url}
              domain={art.domain}
              companionHref={art.companionHref}
              relatedConceptIds={art.relatedConceptIds}
              relatedFrameworkSlugs={art.relatedFrameworkSlugs}
              relatedToolIds={art.relatedToolIds}
              relatedGlossarySlugs={art.relatedGlossarySlugs}
            />
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="closing-cta">
        <p className="eyebrow">Next Step</p>
        <h2>Need independent analysis on your AI roadmap?</h2>
        <p>
          Book a 1-on-1 working session to audit your unit economics and engineering
          backlog.
        </p>
        <div className="actions center">
          <Link className="button button-gold" href="/pricing-sprints">
            View Engagement Tiers ↗
          </Link>
          <Link className="button button-ghost-light" href="/schedule?source=articles-hub">
            Book Advisory Session ↗
          </Link>
        </div>
      </section>
    </>
  );
}
