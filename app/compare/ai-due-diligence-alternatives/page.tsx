import type { Metadata } from 'next';
import PeDiligenceAlternativesClient from './PeDiligenceAlternativesClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=PE+%26+AI+Due+Diligence+Alternatives&category=PE+Diligence+Hub&readingTime=Updated+Dec+2026&ml=Turnaround&mv=14+Days+Fixed';

export const metadata: Metadata = {
  title: 'PE & AI Due Diligence Alternatives',
  description:
    'Alternatives to McKinsey, Bain, Big-4, Crosslake, RingStone, and RSM US for PE due diligence vs. a fixed $15K 14-day audit.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/ai-due-diligence-alternatives',
  },
  openGraph: {
    title: 'PE & AI Due Diligence Alternatives | Richard Ewing',
    description:
      'Alternatives to McKinsey, Bain, Big-4, Crosslake, RingStone, and RSM US for PE due diligence vs. a fixed $15K 14-day audit.',
    url: 'https://www.richardewing.io/compare/ai-due-diligence-alternatives',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'PE & AI Due Diligence Alternatives' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PE & AI Due Diligence Alternatives | Richard Ewing',
    description:
      'Alternatives to McKinsey, Bain, Big-4, Crosslake, RingStone, and RSM US for PE due diligence vs. a fixed $15K 14-day audit.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Which diligence firm should a private equity fund pick for a pre-LOI AI margin check?',
    a: 'If you have ten to fourteen days before exclusivity locks and want to test whether heavy AI users or dead software features will eat post-close cash, my $15,000 fixed 14-day audit or a $450 sixty-minute triage gives you a straight answer without waiting for a six-week consulting squad.',
  },
  {
    q: 'When should I still hire Crosslake, RingStone, McKinsey, Bain, Big-4, or RSM US?',
    a: 'Hire Crosslake or RingStone for deep multi-person buyout checklists covering network security and staffing. Hire McKinsey or Bain when your investment committee needs global market sizing. Hire a Big-4 firm or RSM US when your lender requires formal financial audit sign-off and tax work.',
  },
  {
    q: 'Why do so many private equity deals pass standard IT checks and still miss cash targets?',
    a: 'Standard checklists verify uptime, server backups, and license lists. They rarely check whether the top ten percent of customers burn more in monthly AI computing costs than their annual subscription pays, or whether half of the engineering payroll sits on products buyers never renew.',
  },
  {
    q: 'Can a founder run a sell-side check before opening the data room to buyer advisors?',
    a: 'Yes. Founders preparing for a sale sixty to ninety days out bring me in to expose margin leaks, undocumented custom promises, and pricing holes before a buyer diligence team turns those exact defects into a purchase price haircut.',
  },
];

const DILIGENCE_LINKS = [
  { name: 'Richard Ewing vs. RingStone PE Audit', url: 'https://www.richardewing.io/compare/advisory-vs-ringstone' },
  { name: 'Richard Ewing vs. Crosslake PE Tech Audit', url: 'https://www.richardewing.io/compare/advisory-vs-crosslake' },
  { name: 'Richard Ewing vs. McKinsey Diligence', url: 'https://www.richardewing.io/compare/advisory-vs-mckinsey' },
  { name: 'Richard Ewing vs. Bain Tech Advisory', url: 'https://www.richardewing.io/compare/advisory-vs-bain' },
  { name: 'Richard Ewing vs. Big-4 Tech Audits', url: 'https://www.richardewing.io/compare/advisory-vs-big4' },
  { name: 'Richard Ewing vs. RSM AI Advisory', url: 'https://www.richardewing.io/compare/advisory-vs-rsm' },
];

export default function AiDueDiligenceAlternativesPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Six private equity diligence paths compared side by side so you hire the right team before exclusivity locks.',
    description:
      'Private equity deal teams hire McKinsey, Bain, Big-4, Crosslake, RingStone, or RSM US for broad market, audit, or buyout sweeps. Richard Ewing delivers a fixed $15,000 14-day operator audit targeting AI margin leaks, pricing risk, and dead backlog.',
    datePublished: '2026-11-29',
    dateModified: '2026-12-05',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/ai-due-diligence-alternatives',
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
        name: 'PE & AI Due Diligence Alternatives',
        item: 'https://www.richardewing.io/compare/ai-due-diligence-alternatives',
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Private Equity & AI Technical Due Diligence Comparisons',
    itemListElement: DILIGENCE_LINKS.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: item.url,
    })),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PeDiligenceAlternativesClient faqs={FAQ_ITEMS} />
    </main>
  );
}
