import type { Metadata } from 'next';
import VsHolisticAiClient from './VsHolisticAiClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+Holistic+AI&category=AI+Governance+Comparison&readingTime=Updated+Nov+2026&ml=Scope&mv=Software+vs.+Fix';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. Holistic AI: Cost & Risk Guardrails' },
  description:
    'Honest comparison between Holistic AI compliance software subscriptions and Richard Ewing fixed-scope 14-to-21-day AI contract and cost guardrails.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-holistic-ai',
  },
  openGraph: {
    title: 'Richard Ewing vs. Holistic AI: Cost & Risk Guardrails',
    description:
      'Compare ongoing enterprise AI compliance dashboards against fixed-scope contract, refund, and cost guardrails delivered in 14 to 21 days.',
    url: 'https://www.richardewing.io/compare/advisory-vs-holistic-ai',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Holistic AI Guide' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. Holistic AI: Cost & Risk Guardrails',
    description:
      'Compare ongoing enterprise AI compliance dashboards against fixed-scope contract, refund, and cost guardrails delivered in 14 to 21 days.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should my company buy Holistic AI instead of hiring Richard Ewing?',
    a: 'Buy Holistic AI if you run a large regulated enterprise with dozens of internal AI tools and need an ongoing subscription registry to maintain EU AI Act, ISO 42001, or annual hiring-audit documentation across hundreds of employees.',
  },
  {
    q: 'Why does a compliance dashboard alone fail to stop commercial AI losses?',
    a: 'Governance software logs policies and flags risks on a screen, yet it does not rewrite your enterprise sales agreements, set customer spending caps, or shut down unprofitable features. I work directly with your CFO, General Counsel, and product lead to install those commercial limits inside two to three weeks.',
  },
  {
    q: 'Can we run your 14-day or 21-day guardrail sprint without buying another annual software license?',
    a: 'Yes. My engagements are fixed-fee ($2,500 for a 14-day margin and guardrail sprint or $7,500 for a 21-day build sprint) with zero recurring annual seat licenses or lock-in contracts.',
  },
  {
    q: 'Does your work help if a buyer is about to audit our AI features during an acquisition?',
    a: 'Yes. Before an acquisition audit starts, I stress-test what your AI features can promise customers, where customer data could cross accounts, and where unlimited usage clauses expose your profit, then hand your counsel clean remediation steps.',
  },
];

export default function AdvisoryVsHolisticAiPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'A compliance dashboard flags AI risks on Tuesday. It still cannot fix your losing contracts on Wednesday.',
    description:
      'Holistic AI provides enterprise compliance software for EU AI Act, ISO 42001, and risk inventories. Richard Ewing delivers fixed-fee 14-to-21-day operator sprints ($2,500 to $7,500) installing customer spend caps, refund shields, and M&A dealbreaker fixes with no annual license.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-holistic-ai',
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
        name: 'Richard Ewing vs. Holistic AI Guide',
        item: 'https://www.richardewing.io/compare/advisory-vs-holistic-ai',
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
      <VsHolisticAiClient faqs={FAQ_ITEMS} />
    </main>
  );
}
