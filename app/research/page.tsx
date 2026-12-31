import type { Metadata } from 'next';
import Link from 'next/link';
import { RESEARCH_CORPUS, VERIFIED_PUBLICATION_COUNT } from '@/app/lib/research-corpus';
import { getSortedArticles } from '@/lib/blog-data';
import { PublicationCard } from '@/components/editorial/PublicationCard';

export const metadata: Metadata = {
  title: 'AI Economics Research & Field Benchmarks',
  description:
    'Explore verified press research, original SaaS P&L teardowns, and executive role briefings on AI unit economics, agent governance, and R&D capital.',
  alternates: {
    canonical: 'https://www.richardewing.io/research',
  },
  openGraph: {
    title: 'AI Economics Research & Field Benchmarks | Richard Ewing',
    description:
      'Explore verified press research, original SaaS P&L teardowns, and executive role briefings on AI unit economics, agent governance, and R&D capital.',
    url: 'https://www.richardewing.io/research',
    type: 'website',
    images: [{ url: 'https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Economics Research & Field Benchmarks | Richard Ewing',
    description:
      'Explore verified press research, original SaaS P&L teardowns, and executive role briefings on AI unit economics, agent governance, and R&D capital.',
    images: ['https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg'],
  },
};

const roleEntryways = [
  { role: 'CFOs & Finance', title: 'CFO Governance Briefing', href: '/for-cfos', desc: 'AI unit margins, Section 174 capitalization, and cloud bill audits.' },
  { role: 'CTOs & VPs Eng', title: 'CTO Governance Briefing', href: '/for-ctos', desc: 'PR review queues, deterministic gates, and maintenance payroll drag.' },
  { role: 'COOs & Ops', title: 'COO Operations Briefing', href: '/for-coos', desc: 'Exception queues, supervisory labor, and operational workflow controls.' },
  { role: 'Legal & Risk', title: 'General Counsel Risk Briefing', href: '/for-general-counsels', desc: 'Shadow delegation, embedded SaaS agents, and audit trails.' },
  { role: 'Boards & PE', title: 'Board & Investor Oversight', href: '/for-boards', desc: 'Technical diligence red flags and fixed-scope value creation.' },
  { role: 'People & Orgs', title: 'AI Workplace & Leadership', href: '/ai-workplace-leadership', desc: 'Stopping workslop, 8-report manager spans, and trust erosion.' },
];

export default function ResearchPage() {
  const featuredExternal = RESEARCH_CORPUS.slice(0, 6);
  const internalEssays = getSortedArticles()
    .filter((a) => !a.canonicalUrl || a.canonicalUrl.includes('richardewing.io'))
    .slice(0, 6);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'AI Economics Research & Field Benchmarks',
    description:
      'Verified press columns, on-site SaaS P&L teardowns, and role-based executive briefings by Richard Ewing.',
    url: 'https://www.richardewing.io/research',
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
      { '@type': 'ListItem', position: 2, name: 'Research', item: 'https://www.richardewing.io/research' },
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
            <i /> Research Pipeline · Evidence Over Hype
          </p>
          <h1>Research &amp; Field Benchmarks</h1>
          <p className="inner-lede">
            Start with verified external press columns, dig into on-site P&amp;L teardowns,
            or jump straight to role-specific executive briefings and free calculators.
          </p>
          <div className="actions">
            <Link className="button button-gold" href="/research/publications">
              Full Press Ledger ({VERIFIED_PUBLICATION_COUNT}) ↗
            </Link>
            <Link className="button button-outline" href="/blog">
              On-Site Teardowns &rarr;
            </Link>
          </div>
        </div>

        <aside className="inner-aside glass">
          <span>THE 5-STEP ASSET ENGINE</span>
          <strong>Research &rarr; Concept &rarr; Framework &rarr; Tool &rarr; Action</strong>
          <p>
            Every published column connects directly to a canonical concept, diagnostic
            calculator, and fixed-scope operational fix.
          </p>
        </aside>
      </section>

      {/* Latest Verified External Press Highlights */}
      <section className="section">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">
              <i /> Latest Verified External Press
            </p>
            <h2 className="font-serif text-3xl font-medium text-[var(--ink)] mt-1">
              Recent Columns Across CIO.com, Built In &amp; Beehiiv
            </h2>
          </div>
          <Link className="button button-outline" href="/research/publications">
            Search all {VERIFIED_PUBLICATION_COUNT} verified works ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredExternal.map((art) => (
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

      {/* SSR Internal Canonical Essays & Deep Dives */}
      <section className="section border-t border-[var(--line)] pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">
              <i /> Canonical On-Site Essays
            </p>
            <h2 className="font-serif text-3xl font-medium text-[var(--ink)] mt-1">
              Original Teardowns &amp; Executive Briefings
            </h2>
          </div>
          <Link className="button button-outline" href="/blog">
            Browse all executive essays ↗
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {internalEssays.map((essay) => (
            <Link
              key={essay.slug}
              href={`/blog/${essay.slug}`}
              className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-6 hover:border-[var(--forest)] transition flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[var(--gold)] uppercase tracking-wider mb-2">
                  <span>{essay.category}</span>
                  <span className="text-zinc-500">{essay.readTime}</span>
                </div>
                <h3 className="font-serif text-xl font-medium text-[var(--ink)] group-hover:text-[var(--forest)] transition-colors mb-2 leading-snug">
                  {essay.title}
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-3">
                  {essay.excerpt}
                </p>
              </div>
              <div className="pt-4 mt-4 border-t border-[var(--line)] text-xs font-mono font-bold text-[var(--forest)] flex items-center justify-between">
                <span>Read Full Analysis</span>
                <span className="text-[var(--gold)]">&rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Role-Specific Executive Entryways */}
      <section className="section border-t border-[var(--line)] pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">
              <i /> Role-Based Tracks
            </p>
            <h2 className="font-serif text-3xl font-medium text-[var(--ink)] mt-1">
              Executive Briefings by Seat
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="button button-outline" href="/briefings">
              Executive Briefings Index &rarr;
            </Link>
            <Link className="button button-outline" href="/workshops">
              Executive Workshops &rarr;
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roleEntryways.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-white border border-[var(--line)] rounded-xl p-6 hover:border-[var(--forest)] transition flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[var(--gold)]">
                  {item.role}
                </span>
                <h3 className="font-serif text-xl font-bold text-[var(--ink)] group-hover:text-[var(--forest)] mt-1 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-[var(--forest)]">
                Open Briefing &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom Link to Full Catalog & Channels */}
      <section className="publication-band">
        <div>
          <p className="eyebrow">The Verified Press Ledger</p>
          <h2>All {VERIFIED_PUBLICATION_COUNT} verified external works in one index.</h2>
          <p>
            Filter by outlet or topic across CIO.com, Built In, Mind the Product,
            HackerNoon, LinkedIn, and Beehiiv, or watch breakdowns on YouTube.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link className="button button-dark" href="/research/publications">
              Browse verified publications ledger ↗
            </Link>
            <a
              className="button button-outline"
              href="https://www.youtube.com/@RichardEwingAI"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube @RichardEwingAI ↗
            </a>
          </div>
        </div>
        <div className="publication-logos">
          <strong>CIO.com</strong>
          <strong>Built In</strong>
          <strong>Mind the Product</strong>
          <strong>HackerNoon</strong>
          <strong>LinkedIn</strong>
          <strong>Beehiiv</strong>
        </div>
      </section>
    </>
  );
}
