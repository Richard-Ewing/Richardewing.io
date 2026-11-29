import type { Metadata } from 'next';
import NewslettersVsSprintClient from './NewslettersVsSprintClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=AI+Pricing+Newsletters+vs.+14-Day+Fix&category=AI+Pricing+Comparison&readingTime=Updated+Nov+2026&ml=Ship+It&mv=%242%2C500+%2F+14+Days';

export const metadata: Metadata = {
  title: 'AI Pricing Newsletters vs. 14-Day Fix',
  description:
    'Credit to Growth Unhinged for benchmarks, plus a live clock showing CFOs when reading stops helping and a $2,500 14-day pricing sprint pays back.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/ai-pricing-newsletters-vs-sprint',
  },
  openGraph: {
    title: 'AI Pricing Newsletters vs. 14-Day Fix | Richard Ewing',
    description:
      'When reading SaaS pricing benchmarks like Growth Unhinged is plenty, and when live heavy-user margin bleed requires shipping a new price sheet in 14 days.',
    url: 'https://www.richardewing.io/compare/ai-pricing-newsletters-vs-sprint',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'AI Pricing Newsletters vs. 14-Day Fix' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Pricing Newsletters vs. 14-Day Fix | Richard Ewing',
    description:
      'When reading SaaS pricing benchmarks like Growth Unhinged is plenty, and when live heavy-user margin bleed requires shipping a new price sheet in 14 days.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Should my leadership team keep reading newsletters like Growth Unhinged?',
    a: 'Absolutely. Kyle Poyar publishes some of the clearest market benchmarks on credit, hybrid, and usage pricing in software. Newsletters are great for tracking broad industry shifts when your current tiers are not losing cash.',
  },
  {
    q: 'Why do executive teams read twenty pricing articles and still ship nothing for six months?',
    a: 'Articles describe what other companies tried, yet they cannot open your actual billing ledger, inspect your ten heaviest customer accounts, or settle the internal tug-of-war between your CFO and VP of Sales. My 14-day sprint ($2,500) turns those debates into a signed price sheet.',
  },
  {
    q: 'What do we actually walk away with at the end of a 14-day pricing sprint?',
    a: 'We audit your live customer margin floor, design clean hybrid or base-plus-cap tiers, draft renewal and deal-desk scripts your sales reps can use on Monday morning, and build a board-ready profit scenario model.',
  },
  {
    q: 'Can I test my pricing math with you in one hour before booking a full 14-day sprint?',
    a: 'Yes. Bring your current pricing page and your top twenty customer cost rows to a $450 sixty-minute session and we will spot every losing tier live on the call.',
  },
];

export default function AiPricingNewslettersVsSprintPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Reading ten great AI pricing newsletters still leaves your losing price sheet live on Friday.',
    description:
      'Newsletters like Growth Unhinged give CEOs and CFOs strong SaaS pricing benchmarks. Richard Ewing runs fixed-fee 14-day pricing sprints ($2,500) when live margin bleed requires auditing your real accounts and shipping a new price sheet this month.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/ai-pricing-newsletters-vs-sprint',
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
        name: 'AI Pricing Newsletters vs. 14-Day Fix',
        item: 'https://www.richardewing.io/compare/ai-pricing-newsletters-vs-sprint',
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
      <NewslettersVsSprintClient faqs={FAQ_ITEMS} />
    </main>
  );
}
