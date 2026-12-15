import type { Metadata } from 'next';
import VsMckinseyClient from './VsMckinseyClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+McKinsey&category=Diligence+Comparison&readingTime=Updated+Nov+2026&ml=Fixed+Scope&mv=%247%2C500+to+%2415%2C000';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. McKinsey: Fixed-Fee PE & AI Audits' },
  description:
    'Compare McKinsey global transformation consulting against Richard Ewing fixed-fee 14-to-21-day software margin and PE diligence sprints.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-mckinsey',
  },
  openGraph: {
    title: 'Richard Ewing vs. McKinsey: Fixed-Fee PE & AI Audits',
    description:
      'Compare global multi-continent consulting programs against fixed-fee 14-to-21-day product profit, AI cost, and backlog audits.',
    url: 'https://www.richardewing.io/compare/advisory-vs-mckinsey',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. McKinsey Diligence' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. McKinsey: Fixed-Fee PE & AI Audits',
    description:
      'Compare global multi-continent consulting programs against fixed-fee 14-to-21-day product profit, AI cost, and backlog audits.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a board hire McKinsey instead of Richard Ewing?',
    a: 'Hire McKinsey when a public-company board is reorganizing ten thousand employees across multiple continents after a mega-merger and needs dozens of global consultants coordinating every business unit at once.',
  },
  {
    q: 'What changes when you work directly with Richard Ewing instead of a giant firm?',
    a: 'You never sit through a senior partner pitch only to watch recent graduates interview your engineers for six weeks. You and I look straight at your customer bills, engineering payroll, and pricing tiers so you receive concrete cash decisions in two to three weeks.',
  },
  {
    q: 'How are your fees structured for mid-market diligence and turnaround work?',
    a: 'Every engagement carries a published fixed fee: $450 for a sixty-minute working teardown, $2,500 for a 14-day margin and backlog sprint, $7,500 for a 21-day build and audit sprint, or $15,000 for a standalone 14-day PE diligence audit.',
  },
  {
    q: 'Will your written findings hold up in front of institutional investors or lenders?',
    a: 'Yes. Everything we deliver is tied directly to real customer billing rows, payroll allocation, and contract terms rather than subjective maturity scores, so CFOs and deal partners can defend every line in committee.',
  },
];

export default function AdvisoryVsMcKinseyPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'A board deck built by recent graduates will not catch a failing software margin.',
    description:
      'McKinsey leads massive multi-continent reorganizations for Fortune 500 boards. Richard Ewing delivers fixed-fee 14-to-21-day product P&L, AI cost, and PE diligence audits ($7,500 to $15,000) directly with your CEO and CFO.',
    datePublished: '2026-07-15',
    dateModified: '2026-11-29',
    image: OG_IMAGE,
    author: {
      '@type': 'Person',
      name: 'Richard Ewing',
      url: 'https://www.richardewing.io/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Richard Ewing Advisory',
      url: 'https://www.richardewing.io',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.richardewing.io/assets/images/richard-ewing-headshot.jpg',
      },
    },
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-mckinsey',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
      { '@type': 'ListItem', position: 2, name: 'Compare', item: 'https://www.richardewing.io/compare' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Richard Ewing vs. McKinsey Diligence',
        item: 'https://www.richardewing.io/compare/advisory-vs-mckinsey',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[var(--paper)] text-[var(--ink)] pt-24 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <VsMckinseyClient faqs={FAQ_ITEMS} />
    </main>
  );
}
