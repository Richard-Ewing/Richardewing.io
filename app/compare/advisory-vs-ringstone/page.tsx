import type { Metadata } from 'next';
import VsRingstoneClient from './VsRingstoneClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+RingStone&category=PE+Diligence+Comparison&readingTime=Updated+Nov+2026&ml=Turnaround&mv=14+Days+Fixed';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. RingStone: PE Margin & Tech Audits' },
  description:
    'Honest comparison between Richard Ewing 14-day PE margin audits ($15,000) and RingStone 85-area private equity technical due diligence teams.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-ringstone',
  },
  openGraph: {
    title: 'Richard Ewing vs. RingStone: PE Margin & Tech Audits',
    description:
      'Compare fast 14-day operator margin and AI cost audits ($15,000) against multi-person 85-area PE technical due diligence sweeps.',
    url: 'https://www.richardewing.io/compare/advisory-vs-ringstone',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. RingStone PE Audit' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. RingStone: PE Margin & Tech Audits',
    description:
      'Compare fast 14-day operator margin and AI cost audits ($15,000) against multi-person 85-area PE technical due diligence sweeps.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a private equity fund hire RingStone instead of Richard Ewing?',
    a: 'Call RingStone when your investment committee is closing a large multi-entity buyout and needs a multi-person specialist team to score 85 separate areas across network security, cloud infrastructure, staffing structure, and compliance records before signing.',
  },
  {
    q: 'What do deal partners hire Richard Ewing to inspect before RingStone starts?',
    a: 'Deal partners bring me in before exclusivity locks to inspect the three profit leaks standard checklists often treat lightly: heavy AI users who cost more than their subscription, dead products eating engineering payroll, and pricing tiers that cannot absorb growth.',
  },
  {
    q: 'Can a founder run a sell-side check with you before opening a buyer data room?',
    a: 'Yes. Founders preparing for a sale sixty to ninety days out use my $15,000 fixed 14-day audit or a $450 sixty-minute review to catch gross margin holes and customer concentration risks before a buyer diligence team uses them to lower the purchase price.',
  },
  {
    q: 'How is the fee structured compared to traditional private equity diligence firms?',
    a: 'My PE technical and AI economics audit is $15,000 fixed for fourteen calendar days with a clear red-flag memo and a 100-day cash plan. Larger specialist diligence firms typically scope custom multi-week retainers based on squad size and deal complexity.',
  },
];

export default function AdvisoryVsRingstonePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'An 85-point IT checklist can pass a deal that still bleeds cash on heavy AI users.',
    description:
      'RingStone runs comprehensive 85-area buy-side and sell-side technical due diligence for private equity deals. Richard Ewing delivers fixed-fee 14-day operator audits ($15,000) focused on AI gross margins, pricing leaks, and dead roadmap payroll before exclusivity locks.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-ringstone',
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
        name: 'Richard Ewing vs. RingStone PE Audit',
        item: 'https://www.richardewing.io/compare/advisory-vs-ringstone',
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
      <VsRingstoneClient faqs={FAQ_ITEMS} />
    </main>
  );
}
