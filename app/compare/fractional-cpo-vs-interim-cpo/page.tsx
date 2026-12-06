import type { Metadata } from 'next';
import FractionalVsInterimCpoClient from './FractionalVsInterimCpoClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Fractional+CPO+vs.+Interim+CPO&category=Executive+Hiring+Fit&readingTime=Updated+Dec+2026&ml=Fixed+Reset&mv=%242%2C500+14-Day';

export const metadata: Metadata = {
  title: 'Fractional CPO vs. Interim CPO (2026)',
  description:
    'Compare part-time fractional CPO retainers, full-time interim CPO bridges, and a fixed $2,500 14-day sprint with a live cash check.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/fractional-cpo-vs-interim-cpo',
  },
  openGraph: {
    title: 'Fractional CPO vs. Interim CPO (2026) | Richard Ewing',
    description:
      'Compare part-time fractional CPO retainers, full-time interim CPO bridges, and a fixed $2,500 14-day sprint with a live cash check.',
    url: 'https://www.richardewing.io/compare/fractional-cpo-vs-interim-cpo',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Fractional CPO vs. Interim CPO (2026)' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fractional CPO vs. Interim CPO (2026) | Richard Ewing',
    description:
      'Compare part-time fractional CPO retainers, full-time interim CPO bridges, and a fixed $2,500 14-day sprint with a live cash check.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'What is the plain-English difference between a fractional CPO and an interim CPO?',
    a: 'A fractional CPO works part-time (usually one to two days a week) alongside your existing team for six months or longer to guide strategy and mentor managers. An interim CPO works full-time (40 hours a week) for three to nine months to sit directly in an empty executive seat during a sudden departure, restructuring, or search.',
  },
  {
    q: 'When should a CEO hire a full-time interim CPO instead of a fractional retainer or sprint?',
    a: 'Hire a full-time interim CPO when your VP of Product walked out last Friday, twenty product managers have zero daily manager, and a major enterprise release or merger integration is happening right now. Part-time advice cannot run forty hours of daily staff management.',
  },
  {
    q: 'Why do companies often overpay for either seat before fixing their pricing and backlog?',
    a: 'If your gross margin is upside down on heavy AI customers or half of engineering payroll sits on dead projects, dropping a $20,000 per month interim leader into the chair just pays executive rates while they spend six weeks discovering the exact leaks I hand you in 14 days for $2,500.',
  },
  {
    q: 'Can you stay on after a 14-day sprint if we still need ongoing executive oversight?',
    a: 'Yes. Many CEOs start with the $2,500 14-day reset to clean up pricing, board reporting, and roadmap waste, then either keep the work in-house or retain me at $10,000 per month capped while hiring a permanent VP of Product.',
  },
];

export default function FractionalCpoVsInterimCpoPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Hiring a full-time interim CPO for a part-time strategy problem drains six figures before Q2.',
    description:
      'A fractional CPO provides part-time strategic guidance (10 to 20 hours weekly), while an interim CPO fills an empty full-time executive chair during crises or searches. Compare both against a fixed $2,500 14-day backlog and pricing reset.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/fractional-cpo-vs-interim-cpo',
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
        name: 'Fractional CPO vs. Interim CPO (2026)',
        item: 'https://www.richardewing.io/compare/fractional-cpo-vs-interim-cpo',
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
      <FractionalVsInterimCpoClient faqs={FAQ_ITEMS} />
    </main>
  );
}
