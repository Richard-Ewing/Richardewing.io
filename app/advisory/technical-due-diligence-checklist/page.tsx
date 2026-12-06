import type { Metadata } from 'next';
import TechDueDiligenceChecklistClient from './TechDueDiligenceChecklistClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=PE+Technical+Due+Diligence+Checklist&category=PE+Deal+Triage&readingTime=Updated+Dec+2026&ml=Fixed+Audit&mv=%2415%2C000+14-Day';

export const metadata: Metadata = {
  title: 'PE Technical Due Diligence Checklist',
  description:
    'Skip 85-box IT trivia before signing an LOI. Score the 6 software, AI margin, and contract red flags that actually change buyout price.',
  alternates: {
    canonical: 'https://www.richardewing.io/advisory/technical-due-diligence-checklist',
  },
  openGraph: {
    title: 'PE Technical Due Diligence Checklist | Richard Ewing',
    description:
      'Skip 85-box IT trivia before signing an LOI. Score the 6 software, AI margin, and contract red flags that actually change buyout price.',
    url: 'https://www.richardewing.io/advisory/technical-due-diligence-checklist',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'PE Technical Due Diligence Checklist' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PE Technical Due Diligence Checklist | Richard Ewing',
    description:
      'Skip 85-box IT trivia before signing an LOI. Score the 6 software, AI margin, and contract red flags that actually change buyout price.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Why do 85-area technical due diligence checklists miss the biggest buyout risks?',
    a: 'Wide IT questionnaires give office laptop policies and minor ticketing hygiene the exact same visual weight as an uncapped AI feature losing cash on every renewal. Deal Partners end up reading sixty pages of amber checkboxes while missing the two commercial defects that cut post-close earnings.',
  },
  {
    q: 'Which six software checks actually move purchase price before exclusivity locks?',
    a: 'Check uncapped customer AI usage clauses, single-engineer control of billing or core product workflows, custom one-off code branches promised to top five accounts, expiring parent or vendor licenses, engineering payroll trapped on bug fixes above 50%, and unverified customer data rights on automated features.',
  },
  {
    q: 'When should a private equity fund hire RingStone or Crosslake instead of my 14-day audit?',
    a: 'Hire RingStone or Crosslake after exclusivity locks when your lenders or investment committee require a formal 85-area confirmatory binder covering infrastructure, security operations, and compliance boxes. Bring me in pre-LOI for $15,000 flat over 14 days to test whether the underlying product profit justifies your bid.',
  },
  {
    q: 'How do you complete a pre-LOI dealbreaker audit inside a tight 14-day window?',
    a: 'We skip boilerplate interviews and inspect the real artifacts first: top ten customer contracts, monthly cloud and AI vendor invoices by account, sprint allocation logs, and live product walkthroughs with the Head of Engineering and CFO.',
  },
];

export default function TechnicalDueDiligenceChecklistPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'An 85-box IT checklist buries the six software red flags that actually cut buyout value.',
    description:
      'Before signing an exclusivity letter, Private Equity Deal Partners and CFOs do not need an 85-box IT binder. Scoring six specific AI margin, single-engineer, custom-branch, and license red flags exposes valuation haircuts in 14 days for $15,000 flat.',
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
    mainEntityOfPage: 'https://www.richardewing.io/advisory/technical-due-diligence-checklist',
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
        name: 'PE Technical Due Diligence Checklist',
        item: 'https://www.richardewing.io/advisory/technical-due-diligence-checklist',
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
      <TechDueDiligenceChecklistClient faqs={FAQ_ITEMS} />
    </main>
  );
}
