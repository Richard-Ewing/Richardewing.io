import type { Metadata } from 'next';
import Link from 'next/link';
import { RESEARCH_CORPUS, VERIFIED_PUBLICATION_COUNT } from '@/app/lib/research-corpus';
import { ResearchExplorer } from '@/components/research/research-explorer';

export const metadata: Metadata = {
  title: 'Verified Publications & Press Index',
  description:
    'Browse 143 verified live publications across CIO.com, Built In, Mind the Product, HackerNoon, Beehiiv, and LinkedIn on AI unit economics and governance.',
  alternates: {
    canonical: 'https://www.richardewing.io/research/publications',
  },
  openGraph: {
    title: 'Verified Publications & Press Index | Richard Ewing',
    description:
      'Browse 143 verified live publications across CIO.com, Built In, Mind the Product, HackerNoon, Beehiiv, and LinkedIn.',
    url: 'https://www.richardewing.io/research/publications',
    type: 'website',
    images: [{ url: 'https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Verified Publications & Press Index | Richard Ewing',
    description:
      'Browse 143 verified live publications across CIO.com, Built In, Mind the Product, HackerNoon, Beehiiv, and LinkedIn.',
    images: ['https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg'],
  },
};

export default function PublicationsPage() {
  const cioCount = RESEARCH_CORPUS.filter((a) => a.publisher === 'CIO.com').length;
  const builtInCount = RESEARCH_CORPUS.filter((a) => a.publisher === 'Built In').length;
  const beehiivCount = RESEARCH_CORPUS.filter((a) => a.publisher === 'Beehiiv').length;
  const linkedInCount = RESEARCH_CORPUS.filter((a) => a.publisher === 'LinkedIn').length;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Verified Published Works for Builders and Leaders',
    description:
      'Verified external publications by Richard Ewing across CIO.com, Built In, Mind the Product, HackerNoon, Beehiiv, and LinkedIn.',
    url: 'https://www.richardewing.io/research/publications',
    numberOfItems: VERIFIED_PUBLICATION_COUNT,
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
      { '@type': 'ListItem', position: 3, name: 'Publications', item: 'https://www.richardewing.io/research/publications' },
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
            <i /> Verified Press Ledger · {VERIFIED_PUBLICATION_COUNT} Live Works
          </p>
          <h1>Published work for builders and leaders.</h1>
          <p className="inner-lede">
            A verified, deduplicated index of {VERIFIED_PUBLICATION_COUNT} published external works
            across CIO.com ({cioCount}), Built In ({builtInCount}), Beehiiv ({beehiivCount}),
            LinkedIn ({linkedInCount}), Mind the Product, and HackerNoon, paired with on-site
            executive teardowns.
          </p>

          <div className="actions">
            <Link className="button button-gold" href="/reality-check">
              Run the Reality Check ↗
            </Link>
            <Link className="button button-outline" href="/blog">
              Read 125+ On-Site Essays &rarr;
            </Link>
          </div>
        </div>

        <aside className="inner-aside glass">
          <span>CATALOG VERIFICATION</span>
          <strong>{VERIFIED_PUBLICATION_COUNT} Verified External Works</strong>
          <p>
            Every external URL checked live. Direct publisher archives linked below alongside
            on-site diagnostic calculators.
          </p>
        </aside>
      </section>

      {/* Outlet Archive Navigation Strip */}
      <div className="border-b border-[var(--line)] bg-[var(--paper2)] py-5 px-[5vw]">
        <div className="max-w-[var(--max)] mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-700">
          <span className="uppercase tracking-widest text-[10px] text-[var(--gold)] font-bold">
            Publisher Archives
          </span>
          <div className="flex flex-wrap items-center gap-5 font-semibold text-[var(--forest)]">
            <Link href="/articles/recap/cio-com" className="hover:underline">CIO.com ({cioCount}) &rarr;</Link>
            <Link href="/articles/recap/built-in" className="hover:underline">Built In ({builtInCount}) &rarr;</Link>
            <Link href="/articles/recap/hackernoon" className="hover:underline">HackerNoon &amp; MtP &rarr;</Link>
            <Link href="/newsletter" className="hover:underline">Beehiiv ({beehiivCount}) &rarr;</Link>
            <a href="https://www.youtube.com/@RichardEwingAI" target="_blank" rel="noopener noreferrer" className="hover:underline">
              YouTube @RichardEwingAI ↗
            </a>
          </div>
        </div>
      </div>

      {/* Full Publication Explorer */}
      <section className="section">
        <ResearchExplorer
          articles={RESEARCH_CORPUS}
          limit={200}
          showPublisherFilter={true}
        />
      </section>
    </>
  );
}
