import type { Metadata } from 'next';
import VsBainClient from './VsBainClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+Bain+Advisory&category=PE+Diligence+Comparison&readingTime=Updated+Nov+2026&ml=Margin+Proof&mv=%2415%2C000+in+14+Days';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. Bain: Fixed-Fee AI & PE Diligence' },
  description:
    'Compare Bain commercial market diligence against Richard Ewing fixed-fee 14-day software margin and AI cost audits ($15,000 flat fee).',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-bain',
  },
  openGraph: {
    title: 'Richard Ewing vs. Bain: Fixed-Fee AI & PE Diligence',
    description:
      'Compare commercial market-sizing studies against hands-on 14-day checks of gross margin, engineering payroll drag, and AI delivery costs.',
    url: 'https://www.richardewing.io/compare/advisory-vs-bain',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Bain Tech Advisory' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. Bain: Fixed-Fee AI & PE Diligence',
    description:
      'Compare commercial market-sizing studies against hands-on 14-day checks of gross margin, engineering payroll drag, and AI delivery costs.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a private equity fund hire Bain & Company instead of Richard Ewing?',
    a: 'Hire Bain & Company when your fund is underwriting a large buyout and needs extensive buyer survey panels, total addressable market sizing, and competitive share research across an entire industry category.',
  },
  {
    q: 'Why can a software target pass commercial market diligence and still miss EBITDA after close?',
    a: 'Market interviews confirm whether customers like the product, not whether the company makes money serving them. Uncapped AI usage bills, unpaid enterprise custom builds, and engineering payroll trapped on aging code regularly erase projected EBITDA once the deal closes.',
  },
  {
    q: 'Can you run your 14-day margin audit right alongside Bain commercial diligence?',
    a: 'Yes. Deal teams often pair commercial market research with my $15,000 fixed 14-day audit so the investment committee sees both customer demand and real unit economics before final wire approval.',
  },
  {
    q: 'What if we just need a fast board alignment workshop for an existing portfolio company?',
    a: 'My two-hour Executive Strategy Workshop ($5,000 fixed) puts your CEO, CFO, and product leaders on one shared profit and roadmap model without launching a multi-month consulting engagement.',
  },
];

export default function AdvisoryVsBainPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Customers can love a software product while every heavy account quietly drains EBITDA.',
    description:
      'Bain & Company leads commercial market sizing and buyer survey diligence for large buyouts. Richard Ewing delivers fixed-fee 14-day software unit-economics and backlog audits ($15,000) verifying whether product margins actually scale after close.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-bain',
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
        name: 'Richard Ewing vs. Bain Tech Advisory',
        item: 'https://www.richardewing.io/compare/advisory-vs-bain',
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
      <VsBainClient faqs={FAQ_ITEMS} />
    </main>
  );
}
