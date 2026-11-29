import type { Metadata } from 'next';
import VsFractionalPmClient from './VsFractionalPmClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=vs.+Fractional+Product+Manager&category=Product+Leadership+Comparison&readingTime=Updated+Nov+2026&ml=Cut+First&mv=%242%2C500+%2F+14+Days';

export const metadata: Metadata = {
  title: 'vs. Fractional Product Manager',
  description:
    'Honest comparison between hiring a monthly Fractional Product Manager and running Richard Ewing $2,500 14-day backlog surgery first.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-fractional-product-manager',
  },
  openGraph: {
    title: 'vs. Fractional Product Manager | Richard Ewing',
    description:
      'Compare ongoing monthly fractional PM retainers against fixed-fee 14-day project cuts and unit margin resets.',
    url: 'https://www.richardewing.io/compare/advisory-vs-fractional-product-manager',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Fractional Product Manager' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'vs. Fractional Product Manager | Richard Ewing',
    description:
      'Compare ongoing monthly fractional PM retainers against fixed-fee 14-day project cuts and unit margin resets.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a founder hire a Fractional Product Manager instead of Richard Ewing?',
    a: 'Hire a fractional product manager when your pricing tiers and gross margins already work well, your active projects are genuinely profitable, and you simply need weekly hands-on help writing specifications and guiding engineering standups.',
  },
  {
    q: 'Why is hiring a monthly fractional PM dangerous before cutting dead projects?',
    a: 'A part-time manager hired to organize your current backlog will politely organize everything already on the list. If a third of your roadmap is unpaid favors or losing features, you end up paying a monthly fee to manage work we should have canceled on Day 1.',
  },
  {
    q: 'Can we run your $2,500 backlog reset first and hand the clean list to a fractional PM?',
    a: 'Yes. Cutting dead projects and locking down margin rules in fourteen days gives any fractional or full-time PM you hire afterward a crisp, profitable roadmap instead of a political swamp.',
  },
  {
    q: 'What if I only want a fast second opinion on my current product roadmap?',
    a: 'Book a single $450 sixty-minute teardown session. Bring your active project list and engineering headcount, and we will separate what makes money from what drains payroll inside one hour.',
  },
];

export default function AdvisoryVsFractionalProductManagerPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Do not pay a monthly retainer to neatly manage six projects you should cancel today.',
    description:
      'The Fractional Product Manager provides part-time product leaders to run ongoing discovery, tickets, and sprint rituals. Richard Ewing runs fixed-fee 14-day backlog surgery ($2,500) so founders cut unprofitable work before adding recurring management overhead.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-fractional-product-manager',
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
        name: 'vs. Fractional Product Manager',
        item: 'https://www.richardewing.io/compare/advisory-vs-fractional-product-manager',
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
      <VsFractionalPmClient faqs={FAQ_ITEMS} />
    </main>
  );
}
