import type { Metadata } from 'next';
import SeatVsUsageExpansionClient from './SeatVsUsageExpansionClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Seat+vs.+Usage+Tier+Expansion&category=AI+Pricing+Compare&readingTime=Updated+Dec+2026&ml=Fixed+Sprint&mv=%242%2C500+14-Day';

export const metadata: Metadata = {
  title: 'Seat vs. Usage Tier Expansion (2026)',
  description:
    'Why per-seat net retention stalls when customers automate work with AI, and how hybrid usage tiers protect renewal growth for CFOs.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/seat-expansion-vs-usage-tier-expansion',
  },
  openGraph: {
    title: 'Seat vs. Usage Tier Expansion (2026) | Richard Ewing',
    description:
      'Why per-seat net retention stalls when customers automate work with AI, and how hybrid usage tiers protect renewal growth for CFOs.',
    url: 'https://www.richardewing.io/compare/seat-expansion-vs-usage-tier-expansion',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Seat vs. Usage Tier Expansion (2026)' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seat vs. Usage Tier Expansion (2026) | Richard Ewing',
    description:
      'Why per-seat net retention stalls when customers automate work with AI, and how hybrid usage tiers protect renewal growth for CFOs.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Why does pure per-seat expansion shrink when our own AI features work well?',
    a: 'When your software automates work that used to require twenty operations staff, the customer CFO trims five seats at renewal while running eighty percent more automated tasks through your platform. Pure seat billing punishes you with lower revenue at the exact moment your monthly AI delivery bill rises.',
  },
  {
    q: 'Should we delete seat pricing completely and switch to pure metered usage billing?',
    a: 'Usually no. Pure metered billing makes enterprise CFOs nervous about unpredictable monthly invoices and slows procurement approvals. A hybrid platform base fee paired with clear annual usage bands protects predictable base revenue while capturing automatic step-ups as customer workload grows.',
  },
  {
    q: 'When should we hire Pricing I/O or Simon-Kucher instead of running your 14-day pricing sprint?',
    a: 'Hire Pricing I/O or Simon-Kucher when you have a multi-month runway and want formal buyer willingness-to-pay survey panels across hundreds of prospects. Bring me in for $2,500 over 14 days when renewal downsizing is hitting your net retention right now and Finance needs clean usage bands ready before next quarter.',
  },
  {
    q: 'How do we transition existing enterprise seat contracts onto hybrid usage tiers without triggering churn?',
    a: 'Never surprise a customer with a sudden price hike. Match their current annual spend as the new platform floor with a generous included usage tier, then tie future renewal expansion to real automated volume steps instead of headcount growth.',
  },
];

export default function SeatExpansionVsUsageTierExpansionPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Pure per-seat expansion breaks the moment your AI helps customers shrink headcount.',
    description:
      'When customer teams use AI features to process twice the volume with twenty percent fewer staff, pure seat pricing shrinks renewal invoices while monthly AI bills climb. Compare Year-2 gross profit under pure seat renewal versus hybrid usage bands.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/seat-expansion-vs-usage-tier-expansion',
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
        name: 'Seat vs. Usage Tier Expansion (2026)',
        item: 'https://www.richardewing.io/compare/seat-expansion-vs-usage-tier-expansion',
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
      <SeatVsUsageExpansionClient faqs={FAQ_ITEMS} />
    </main>
  );
}
