import type { Metadata } from 'next';
import VsGartnerClient from './VsGartnerClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+Gartner&category=Advisory+Seat+Comparison&readingTime=Updated+Nov+2026&ml=Direct+Execution&mv=%24450+to+%242%2C500';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. Gartner: Sprints vs. Seat Licenses' },
  description:
    'Compare annual Gartner research seats against Richard Ewing pay-per-decision pricing, roadmap, and QBR working sprints for tech leaders.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-gartner',
  },
  openGraph: {
    title: 'Richard Ewing vs. Gartner: Sprints vs. Seat Licenses',
    description:
      'Compare annual analyst research seats and market reports against direct 14-day repricing, backlog cuts, and board QBR work built on your numbers.',
    url: 'https://www.richardewing.io/compare/advisory-vs-gartner',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Gartner Advisory' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. Gartner: Sprints vs. Seat Licenses',
    description:
      'Compare annual analyst research seats and market reports against direct 14-day repricing, backlog cuts, and board QBR work built on your numbers.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When is a Gartner seat subscription genuinely worth keeping?',
    a: 'Keep Gartner when your CIO or procurement team regularly buys enterprise software and needs year-round access to vendor Magic Quadrants, peer contract price benchmarks, and broad industry trend briefs.',
  },
  {
    q: 'Where do Gartner inquiry calls fall short for CEOs and CFOs under margin pressure?',
    a: 'Analyst inquiry calls typically last thirty minutes and stay at industry altitude because analysts cannot roll up their sleeves inside your customer billing spreadsheet, cut your active backlog, or rewrite your enterprise deal desk floor. That hands-on surgery is what I do directly with you.',
  },
  {
    q: 'How does your pricing compare to renewing annual analyst seats?',
    a: 'There is no annual lock-in. You pay per decision: $450 for a sixty-minute working teardown, $2,500 for a 14-day turnaround or pricing sprint, or $5,000 for a two-hour executive QBR and board workshop.',
  },
  {
    q: 'Can we test one working session before deciding whether to renew our research seats?',
    a: 'Yes. Bring the exact problem you hoped an analyst call would solve to a $450 sixty-minute session and leave with a written 30-day action memo built on your real numbers.',
  },
];

export default function AdvisoryVsGartnerPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'An industry quadrant PDF will not rewrite your losing price sheet before Friday.',
    description:
      'Gartner sells annual executive research seat subscriptions for vendor shortlists and market reports. Richard Ewing delivers fixed-fee hands-on working sessions ($450 to $5,000) built directly on your customer bills, backlog, and board QBR deck.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-gartner',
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
        name: 'Richard Ewing vs. Gartner Advisory',
        item: 'https://www.richardewing.io/compare/advisory-vs-gartner',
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
      <VsGartnerClient faqs={FAQ_ITEMS} />
    </main>
  );
}
