import type { Metadata } from 'next';
import VsChameleonClient from './VsChameleonClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=vs.+Chameleon+Collective&category=Agency+vs.+Operator&readingTime=Updated+Nov+2026&ml=Fixed+Sprint&mv=%242%2C500+to+%247%2C500';

export const metadata: Metadata = {
  title: 'vs. Chameleon Collective Advisory',
  description:
    'Honest comparison between Chameleon Collective multi-person agency squads and Richard Ewing fixed-fee 14-day product P&L and pricing sprints ($2,500).',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-chameleon-collective',
  },
  openGraph: {
    title: 'vs. Chameleon Collective Advisory | Richard Ewing',
    description:
      'Compare interim marketing and brand agency collectives against direct fixed-fee product margin and backlog surgery.',
    url: 'https://www.richardewing.io/compare/advisory-vs-chameleon-collective',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Chameleon Collective' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'vs. Chameleon Collective Advisory | Richard Ewing',
    description:
      'Compare interim marketing and brand agency collectives against direct fixed-fee product margin and backlog surgery.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a CEO hire Chameleon Collective instead of Richard Ewing?',
    a: 'Hire Chameleon Collective when your product unit profit is already healthy and you want a multi-person interim squad rebuilding your brand identity, running paid acquisition campaigns, and staffing marketing or customer experience leadership simultaneously.',
  },
  {
    q: 'Why can marketing campaigns actually make profit worse when product margins leak?',
    a: 'If your AI plan or core tier loses money on heavy customers, pouring fresh leads into the top of the funnel simply scales the monthly loss faster. We fix your price floor and cancel dead roadmap spend first so every new customer you win actually adds cash.',
  },
  {
    q: 'How do your engagement fees differ from multi-person collective retainers?',
    a: 'Instead of paying monthly retainers for a squad of interim specialists across several months, you work directly with me for $2,500 fixed in fourteen days (or $7,500 in twenty-one days to ship a governed build) with zero ongoing agency minimums.',
  },
  {
    q: 'Can we run your 14-day pricing sprint right before launching a new marketing push?',
    a: 'Yes. Fixing your tiers, usage ceilings, and packaging in fourteen days gives your marketing team a much sharper story to sell and protects your CFO when traffic rises.',
  },
];

export default function AdvisoryVsChameleonCollectivePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Buying more leads for a leaking price tier only helps you lose money faster.',
    description:
      'Chameleon Collective supplies interim executives and agency squads across brand, marketing, customer experience, and commerce. Richard Ewing delivers fixed-fee 14-day product P&L and pricing sprints ($2,500) so you stop margin leaks before scaling demand spend.',
    datePublished: '2026-11-29',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-chameleon-collective',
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
        name: 'vs. Chameleon Collective Advisory',
        item: 'https://www.richardewing.io/compare/advisory-vs-chameleon-collective',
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
      <VsChameleonClient faqs={FAQ_ITEMS} />
    </main>
  );
}
