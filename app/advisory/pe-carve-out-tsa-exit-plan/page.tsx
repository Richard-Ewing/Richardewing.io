import type { Metadata } from 'next';
import PeCarveOutTsaClient from './PeCarveOutTsaClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=PE+Carve-Out+%26+IT+TSA+Exit+Plan&category=PE+Value+Creation&readingTime=Updated+Dec+2026&ml=Fixed+Audit&mv=%2415%2C000+14-Day';

export const metadata: Metadata = {
  title: 'PE Carve-Out & IT TSA Exit Plan',
  description:
    'Stop seller TSA extension markups from draining carve-out cash. Live TSA exit timeline and penalty step-up calculator for PE deals.',
  alternates: {
    canonical: 'https://www.richardewing.io/advisory/pe-carve-out-tsa-exit-plan',
  },
  openGraph: {
    title: 'PE Carve-Out & IT TSA Exit Plan | Richard Ewing',
    description:
      'Stop seller TSA extension markups from draining carve-out cash. Live TSA exit timeline and penalty step-up calculator for PE deals.',
    url: 'https://www.richardewing.io/advisory/pe-carve-out-tsa-exit-plan',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'PE Carve-Out & IT TSA Exit Plan' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PE Carve-Out & IT TSA Exit Plan | Richard Ewing',
    description:
      'Stop seller TSA extension markups from draining carve-out cash. Live TSA exit timeline and penalty step-up calculator for PE deals.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Why do corporate carve-outs miss their Transition Services Agreement exit date?',
    a: 'Because Finance, HR, and Sales all sit on top of shared seller login directories, billing platforms, and parent software contracts. When the buyer signs legal closing papers before mapping those shared technical dependencies, one forgotten billing feed or AI vendor account triggers six months of seller extension penalties.',
  },
  {
    q: 'How expensive do seller TSA extensions actually get after the baseline window ends?',
    a: 'Sellers hate running IT for a divested business unit, so standard carve-out agreements write a 10% to 35% monthly step-up penalty into extension periods. Even a three-month delay on a $90,000 monthly transition bill adds hundreds of thousands in pure post-close cash drag.',
  },
  {
    q: 'When should a PE Operating Partner hire Fortium Partners instead of running my 14-day audit?',
    a: 'Hire an interim CIO firm like Fortium Partners when the carved-out company starts Day One with zero permanent IT leader and needs someone sitting in daily vendor standups for nine months. Bring me in first for $15,000 flat over 14 days to expose hidden software ties, shared AI accounts, and the real cutover sequence before you sign the TSA.',
  },
  {
    q: 'Can we run this carve-out separation check before signing the final purchase agreement?',
    a: 'Yes. Running the 14-day scope audit before closing lets your Deal Partner price realistic separation time into the TSA baseline instead of signing an impossible six-month exit clock that guarantees penalty fees.',
  },
];

export default function PeCarveOutTsaExitPlanPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'A smooth Day One carve-out still bleeds six figures when seller IT locks trap your TSA exit.',
    description:
      'Private equity carve-outs stay trapped on expensive parent Transition Services Agreements whenever shared login directories, billing tools, and parent AI vendor licenses are missed during diligence. Sequencing separation in 14 days protects post-close cash.',
    datePublished: '2026-12-06',
    dateModified: '2026-12-06',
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
    mainEntityOfPage: 'https://www.richardewing.io/advisory/pe-carve-out-tsa-exit-plan',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
      { '@type': 'ListItem', position: 2, name: 'Advisory', item: 'https://www.richardewing.io/advisory' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'PE Carve-Out & IT TSA Exit Plan',
        item: 'https://www.richardewing.io/advisory/pe-carve-out-tsa-exit-plan',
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
      <PeCarveOutTsaClient faqs={FAQ_ITEMS} />
    </main>
  );
}
