import type { Metadata } from 'next';
import VsRsmClient from './VsRsmClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+RSM+US&category=Mid-Market+Advisory+Comparison&readingTime=Updated+Nov+2026&ml=Turnaround&mv=14+Days+%2F+%242%2C500';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. RSM: Product P&L & AI Cost Sprints' },
  description:
    'Honest comparison between RSM US national accounting and AI consulting engagements and Richard Ewing fixed-fee 14-day product P&L sprints ($2,500).',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-rsm',
  },
  openGraph: {
    title: 'Richard Ewing vs. RSM: Product P&L & AI Cost Sprints',
    description:
      'Compare multi-week middle-market CPA consulting scopes against direct 14-day fixed-fee pricing and backlog surgery.',
    url: 'https://www.richardewing.io/compare/advisory-vs-rsm',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. RSM AI Advisory' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. RSM: Product P&L & AI Cost Sprints',
    description:
      'Compare multi-week middle-market CPA consulting scopes against direct 14-day fixed-fee pricing and backlog surgery.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a middle-market CFO hire RSM US instead of Richard Ewing?',
    a: 'Hire RSM US when your audit committee wants statutory accounting, tax structuring, SOX internal controls, ERP implementation, and broad IT governance handled together under one national CPA and consulting firm.',
  },
  {
    q: 'Why do CFOs bring in Richard Ewing alongside or ahead of a national consulting firm?',
    a: 'National firms staff engagements through partners, managers, and junior associates who spend weeks interviewing your staff to learn software economics. You work directly with me for fourteen days ($2,500 fixed) or one focused board workshop ($5,000) to fix pricing tiers and dead engineering spend right away.',
  },
  {
    q: 'How much internal executive time does a 14-day sprint take from my team?',
    a: 'We keep internal meetings tight: typically two working sessions per week directly with you and your product or finance lead, instead of recurring status calls across a ten-person consulting hierarchy.',
  },
  {
    q: 'Can you present our margin and roadmap readout directly to our board or audit committee?',
    a: 'Yes. My $5,000 Executive Strategy Workshop and $15,000 PE diligence engagements include board-ready financial readouts and direct executive Q&A so your numbers hold up under tough investor questions.',
  },
];

export default function AdvisoryVsRsmPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Your accounting firm knows tax and SOX. Your product margin leak needs a software operator.',
    description:
      'RSM US serves middle-market enterprises across accounting, tax, ERP, and broad IT consulting. Richard Ewing delivers fixed-fee 14-day pricing and backlog sprints ($2,500) directly with your CEO and CFO, eliminating multi-layer consulting overhead.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-rsm',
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
        name: 'Richard Ewing vs. RSM AI Advisory',
        item: 'https://www.richardewing.io/compare/advisory-vs-rsm',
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
      <VsRsmClient faqs={FAQ_ITEMS} />
    </main>
  );
}
