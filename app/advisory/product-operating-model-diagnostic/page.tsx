import type { Metadata } from 'next';
import ProductOperatingModelClient from './ProductOperatingModelClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Product+Operating+Model+Diagnostic&category=Product+Operations&readingTime=Updated+Dec+2026&ml=Fixed+Sprint&mv=%242%2C500+14-Day';

export const metadata: Metadata = {
  title: 'Product Operating Model Diagnostic',
  description:
    'Fast AI prototypes stall in engineering and bleed gross margin in production. Run the live R&D payroll waste diagnostic for CEOs, CPOs, and CFOs.',
  alternates: {
    canonical: 'https://www.richardewing.io/advisory/product-operating-model-diagnostic',
  },
  openGraph: {
    title: 'Product Operating Model Diagnostic | Richard Ewing',
    description:
      'Find out why fast AI prototypes still stall in engineering and lose money in production. Live R&D payroll waste check for CEOs and CPOs.',
    url: 'https://www.richardewing.io/advisory/product-operating-model-diagnostic',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Product Operating Model Diagnostic' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Product Operating Model Diagnostic | Richard Ewing',
    description:
      'Find out why fast AI prototypes still stall in engineering and lose money in production. Live R&D payroll waste check for CEOs and CPOs.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Why do fast AI prototypes make our product operating model feel even slower?',
    a: 'Anyone on the product team can click together an impressive Friday AI demo in three hours. When leadership mistakes a glossy prototype for a commercial decision, engineers get buried turning ten unpriced demos into supported production code while maintenance work quietly crowds out revenue features.',
  },
  {
    q: 'What breaks first when a software company copies a textbook product operating model?',
    a: 'Most book frameworks assume engineering teams have spare capacity and near-zero variable hosting cost. In real mid-market companies, half the payroll is already locked in maintenance and sales favors, and every new AI workflow adds real monthly computing bills that Finance never approved.',
  },
  {
    q: 'When should we hire SVPG or Product Institute instead of booking your 14-day reset?',
    a: 'Hire SVPG for multi-quarter product craft coaching or enroll managers in Product Institute courses once your roadmap is already profitable and you want stronger discovery habits across teams. Bring me in first for $2,500 over 14 days when your CEO, CFO, and Engineering Manager need dead projects killed and unit profit gates installed this month.',
  },
  {
    q: 'What concrete deliverables do we get at the end of a 14-day operating model reset?',
    a: 'You receive a written stop-doing list naming every backlog project to cancel or reprice, a quarterly R&D payroll split by product line, and a one-page commercial release gate requiring gross margin sign-off before any AI prototype enters engineering sprints.',
  },
];

export default function ProductOperatingModelDiagnosticPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Fast AI prototypes do not fix a product operating model that burns half its payroll on rework.',
    description:
      'Software teams can pass every textbook product operating model quiz and still waste half their quarterly engineering payroll on bug fixes, unpriced AI demos, and one-off sales favors. Measure your real quarterly payroll split and fix backlog gates in 14 days.',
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
    mainEntityOfPage: 'https://www.richardewing.io/advisory/product-operating-model-diagnostic',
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
        name: 'Product Operating Model Diagnostic',
        item: 'https://www.richardewing.io/advisory/product-operating-model-diagnostic',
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
      <ProductOperatingModelClient faqs={FAQ_ITEMS} />
    </main>
  );
}
