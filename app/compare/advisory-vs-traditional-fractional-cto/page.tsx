import type { Metadata } from 'next';
import VsFractionalCtoClient from './VsFractionalCtoClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+Fractional+CTOs&category=Executive+Leadership+Comparison&readingTime=Updated+Nov+2026&ml=Capped+Outcome&mv=%242%2C500+to+%2410K%2Fmo';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. Fractional CTOs: Fixed-Fee Sprints' },
  description:
    'Compare hourly fractional CTO billing against Richard Ewing $2,500 14-day margin sprints and $10K/mo capped executive advisory.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-traditional-fractional-cto',
  },
  openGraph: {
    title: 'Richard Ewing vs. Fractional CTOs: Fixed-Fee Sprints',
    description:
      'Compare metered hourly fractional CTO billing against fixed-fee AI pricing, backlog surgery, and board-level P&L counsel.',
    url: 'https://www.richardewing.io/compare/advisory-vs-traditional-fractional-cto',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Fractional CTOs' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. Fractional CTOs: Fixed-Fee Sprints',
    description:
      'Compare metered hourly fractional CTO billing against fixed-fee AI pricing, backlog surgery, and board-level P&L counsel.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a founder hire a traditional hourly Fractional CTO instead of Richard Ewing?',
    a: 'Hire a traditional hourly fractional CTO when you are an early-stage startup with zero engineering manager and need someone reviewing developer pull requests, interviewing junior programmers, and setting up basic hosting ten hours every week.',
  },
  {
    q: 'Why do funded CEOs with existing engineering leaders still hire Richard Ewing?',
    a: 'Your current engineering team can write code every day while profits still slide because nobody owns the intersection of product pricing, customer AI bills, and roadmap cuts. I sit beside your CEO and CFO to align technology spend with cash outcomes rather than bill hours attending daily standups.',
  },
  {
    q: 'What is the billing difference between hourly fractional CTOs and your advisory model?',
    a: 'Hourly billing rises whenever a problem gets messy. My engagements have hard price ceilings: $450 for a sixty-minute teardown, $2,500 for a 14-day turnaround sprint, or $10,000 per month flat for ongoing executive counsel.',
  },
  {
    q: 'Will you work collaboratively with our existing VP of Engineering or CTO?',
    a: 'Yes. I am not here to replace your engineering leader. Most CTOs welcome an independent product and finance operator who gives them air cover with sales and the board to cancel dead work and cap runaway customer usage.',
  },
];

export default function AdvisoryVsTraditionalFractionalCTOPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Hiring an hourly CTO to review code will not answer why your margins keep dropping.',
    description:
      'Traditional hourly fractional CTOs help early startups hire engineers and manage day-to-day code reviews. Richard Ewing delivers fixed-fee 14-day sprints ($2,500) and capped $10,000 monthly advisory tying product roadmaps and AI pricing directly to profit.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-traditional-fractional-cto',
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
        name: 'Richard Ewing vs. Fractional CTOs',
        item: 'https://www.richardewing.io/compare/advisory-vs-traditional-fractional-cto',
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
      <VsFractionalCtoClient faqs={FAQ_ITEMS} />
    </main>
  );
}
