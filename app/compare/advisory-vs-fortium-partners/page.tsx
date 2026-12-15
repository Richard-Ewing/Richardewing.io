import type { Metadata } from 'next';
import VsFortiumClient from './VsFortiumClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+Fortium+Partners&category=PE+Leadership+Comparison&readingTime=Updated+Nov+2026&ml=Fixed+Audit&mv=%2415%2C000+in+14+Days';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. Fortium Partners: Interim vs. Sprint' },
  description:
    'Honest comparison between Fortium Partners interim IT executives and Richard Ewing fixed-scope 14-day PE margin audits ($15,000) and strategic retainers.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-fortium-partners',
  },
  openGraph: {
    title: 'Richard Ewing vs. Fortium Partners: Interim vs. Sprint',
    description:
      'Compare interim CIO and CISO executive placements against fixed-fee 14-day AI margin, pricing, and First 100 Days cash plans.',
    url: 'https://www.richardewing.io/compare/advisory-vs-fortium-partners',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Fortium Partners' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. Fortium Partners: Interim vs. Sprint',
    description:
      'Compare interim CIO and CISO executive placements against fixed-fee 14-day AI margin, pricing, and First 100 Days cash plans.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a portfolio company call Fortium Partners instead of Richard Ewing?',
    a: 'Call Fortium Partners when a portfolio company suddenly loses its Chief Information Officer or Chief Information Security Officer and needs an interim executive managing daily IT operations, helpdesk vendors, and security compliance staff for six to twelve months.',
  },
  {
    q: 'Where does Richard Ewing deliver faster financial return than an interim CIO seat?',
    a: 'Interim IT leaders keep servers running and steady an open chair. I sit down directly with your CEO, CFO, and Operating Partner for fourteen days ($15,000 fixed) to locate money-losing AI features, reprice heavy customer accounts, and write a First 100 Days cash recovery plan.',
  },
  {
    q: 'Can we run your 14-day audit while deciding whether to place an interim executive?',
    a: 'Yes. Many operating partners bring me in first so we know whether the real problem is an empty IT leadership seat or a broken product pricing and backlog model before committing to a multi-quarter interim executive contract.',
  },
  {
    q: 'How do your monthly fees work if we do need ongoing support after the first 14 days?',
    a: 'My ongoing executive advisory retainer is $10,000 per month with no hidden hourly surcharges, focused strictly on biweekly pricing, QBR, and roadmap cash decisions rather than daily IT tickets.',
  },
];

export default function AdvisoryVsFortiumPartnersPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Filling an empty CIO chair keeps IT running. It will not fix upside-down AI margins.',
    description:
      'Fortium Partners places fractional and interim CIOs, CTOs, and CISOs inside mid-market and private equity companies. Richard Ewing delivers fixed-fee 14-day PE margin audits ($15,000) and $10,000 monthly strategic retainers focused on product profit and First 100 Days cash plans.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-fortium-partners',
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
        name: 'Richard Ewing vs. Fortium Partners',
        item: 'https://www.richardewing.io/compare/advisory-vs-fortium-partners',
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
      <VsFortiumClient faqs={FAQ_ITEMS} />
    </main>
  );
}
