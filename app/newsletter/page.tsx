import type { Metadata } from 'next';
import Link from 'next/link';
import { NewsletterForm } from '@/components/newsletter/newsletter-form';
import { RESEARCH_CORPUS } from '@/app/lib/research-corpus';

export const metadata: Metadata = {
  title: 'The AI Economist Newsletter & Briefings',
  description:
    'Weekly executive briefings on AI unit economics, R&D capital allocation, and software profitability. Browse 75 live Beehiiv editions by Richard Ewing.',
  alternates: {
    canonical: 'https://www.richardewing.io/newsletter',
  },
  openGraph: {
    title: 'The AI Economist Newsletter | Richard Ewing',
    description:
      'Weekly briefings on AI unit economics, R&D capital, and software profitability across 75 published Beehiiv editions.',
    url: 'https://www.richardewing.io/newsletter',
    type: 'website',
    images: [{ url: 'https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The AI Economist Newsletter & Briefings | Richard Ewing',
    description:
      'Weekly executive briefings on AI unit economics, R&D capital allocation, and software profitability across 75 Beehiiv editions.',
    images: ['https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg'],
  },
};

export default function NewsletterPage() {
  const beehiivEditions = RESEARCH_CORPUS.filter((a) => a.publisher === 'Beehiiv');
  const recentEditions = beehiivEditions.slice(0, 6);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Periodical',
    name: 'The AI Economist',
    author: {
      '@type': 'Person',
      name: 'Richard Ewing',
    },
    url: 'https://www.richardewing.io/newsletter',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
      { '@type': 'ListItem', position: 2, name: 'Newsletter', item: 'https://www.richardewing.io/newsletter' },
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

      {/* Hero Section */}
      <section className="inner-hero">
        <div className="inner-art" />
        <div className="inner-copy">
          <p className="eyebrow">
            <i /> The AI Economist · {beehiivEditions.length} Published Editions
          </p>
          <h1>Weekly briefings on AI, product economics, and what actually works.</h1>
          <p className="inner-lede">
            Real operational audits, zero vendor hype. Built for CEOs, CFOs, CPOs, and
            engineering leaders managing enterprise AI capital.
          </p>

          <div className="pt-6 max-w-md">
            <NewsletterForm />
          </div>
        </div>

        {/* Publication Proof Card */}
        <div className="inner-aside glass flex flex-col items-center text-center p-8">
          <div className="w-48 h-64 bg-gradient-to-br from-zinc-900 via-[#1E3327] to-[#121c16] text-white rounded-lg shadow-2xl p-5 flex flex-col justify-between border-l-4 border-r border-t border-b border-[var(--gold)]/60 transform rotate-2 hover:rotate-0 transition-transform">
            <div className="text-left">
              <span className="text-[9px] font-mono tracking-widest text-[#d8c7a8] uppercase block">
                Executive Edition
              </span>
              <div className="font-serif text-lg font-bold mt-1 text-white leading-tight">
                AI Economist
              </div>
            </div>
            <div className="my-auto py-2">
              <div className="h-14 w-full rounded bg-white/10 flex items-center justify-center text-xs font-mono text-zinc-300">
                {beehiivEditions.length} Verified Issues
              </div>
            </div>
            <div className="text-left text-[9px] font-mono text-zinc-400 border-t border-white/15 pt-2">
              Richard Ewing, MBA
            </div>
          </div>
          <span className="text-[10px] font-mono text-[var(--gold)] uppercase tracking-widest mt-4">
            Synced Live From Beehiiv
          </span>
        </div>
      </section>

      {/* Recent Briefings Archive (Dynamic from Verified Corpus) */}
      <section className="section">
        <div className="section-heading mb-12">
          <p className="eyebrow">
            <i /> Live Archive
          </p>
          <h2>Latest executive editions.</h2>
          <p>
            Recent briefings covering AI workflow economics, failed founder prototypes,
            engineering bottlenecks, and unit margin turnarounds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentEditions.map((ed) => (
            <article
              key={ed.id}
              className="bg-[#faf8f2] border border-[var(--line)] rounded-xl p-7 flex flex-col justify-between hover:border-[var(--forest)] hover:shadow-md transition group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[var(--gold)] uppercase tracking-widest mb-2">
                  <span>{ed.date || '2026'}</span>
                  <span className="text-zinc-500">{ed.domain}</span>
                </div>
                <h3 className="font-serif text-xl font-medium text-[var(--ink)] group-hover:text-[var(--forest)] transition-colors mb-3 leading-snug">
                  <a href={ed.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {ed.title}
                  </a>
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-3 mb-6">
                  {ed.thesis}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--line)] text-xs font-semibold text-[var(--forest)] flex justify-between items-center gap-3">
                <a
                  href={ed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Read on Beehiiv ↗
                </a>
                {ed.companionHref && (
                  <Link href={ed.companionHref} className="text-[11px] font-mono font-bold text-[var(--gold)] hover:underline">
                    Teardown &rarr;
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            href="https://theaieconomist.beehiiv.com"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-gold"
          >
            Browse All {beehiivEditions.length} Beehiiv Editions ↗
          </a>
          <Link href="/research/publications" className="button button-outline">
            Full Verified Press Ledger &rarr;
          </Link>
          <a
            href="https://www.youtube.com/@RichardEwingAI"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-outline"
          >
            Watch on YouTube @RichardEwingAI ↗
          </a>
        </div>
      </section>
    </>
  );
}
