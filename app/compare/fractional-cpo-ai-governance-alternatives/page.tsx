import type { Metadata } from 'next';
import FractionalGovernanceAlternativesClient from './FractionalGovernanceAlternativesClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Fractional+CPO+%26+AI+Audit+Options&category=Leadership+%26+Governance+Hub&readingTime=Updated+Nov+2026&ml=Fixed+Cap&mv=%242%2C500+to+%248%2C000';

export const metadata: Metadata = {
  title: 'Fractional CPO & AI Audit Options',
  description:
    'Compare SVPG, Product Institute, Chameleon, Fortium, fractional CTOs, fractional PMs, Holistic AI, and BABL AI against fixed sprints.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/fractional-cpo-ai-governance-alternatives',
  },
  openGraph: {
    title: 'Fractional CPO & AI Audit Options | Richard Ewing',
    description:
      'Compare eight interim leadership, team training, and AI compliance options against fixed-scope operator sprints and executive workshops.',
    url: 'https://www.richardewing.io/compare/fractional-cpo-ai-governance-alternatives',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Fractional CPO & AI Audit Options' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fractional CPO & AI Audit Options | Richard Ewing',
    description:
      'Compare eight interim leadership, team training, and AI compliance options against fixed-scope operator sprints and executive workshops.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a CEO sign a multi-month fractional executive retainer instead of a fixed sprint?',
    a: 'Sign a monthly retainer with Fortium Partners, Chameleon Collective, a traditional fractional CTO, or a fractional PM when you genuinely need a seat filled for six to twelve months running weekly staff meetings, vendor contracts, or hiring panels while searching for a permanent hire.',
  },
  {
    q: 'How do product training firms like SVPG and Product Institute differ from an operator sprint?',
    a: 'SVPG and Product Institute train product managers on better discovery habits over several quarters. When a board demands margin recovery or backlog cuts inside the next thirty days, my $2,500 14-day sprint or $8,000 half-day executive workshop makes those hard cuts directly with you.',
  },
  {
    q: 'When should our General Counsel hire Holistic AI or BABL AI instead of Richard Ewing?',
    a: 'Hire BABL AI when you need an independent statutory bias audit under laws like NYC Local Law 144. Buy Holistic AI when a global compliance office needs an always-on model registry platform. Call me when the urgent leak is customer usage spend caps, refund exposure, and commercial contract limits.',
  },
  {
    q: 'What if I am still unsure whether we need a fractional leader or a full-time VP of Product?',
    a: 'Start with a $450 sixty-minute working session or read my head-to-head guides on Fractional CPO vs. 14-Day Sprint and Fractional CPO vs. VP of Product. Many companies waste six figures hiring an executive before fixing the pricing math that seat will inherit.',
  },
];

const LEADERSHIP_LINKS = [
  { name: 'Richard Ewing vs. SVPG Product Coaching', url: 'https://www.richardewing.io/compare/advisory-vs-svpg' },
  { name: 'Richard Ewing vs. Product Institute', url: 'https://www.richardewing.io/compare/advisory-vs-product-institute' },
  { name: 'Richard Ewing vs. Chameleon Collective', url: 'https://www.richardewing.io/compare/advisory-vs-chameleon-collective' },
  { name: 'Richard Ewing vs. Fortium Partners', url: 'https://www.richardewing.io/compare/advisory-vs-fortium-partners' },
  { name: 'Richard Ewing vs. Fractional CTOs', url: 'https://www.richardewing.io/compare/advisory-vs-traditional-fractional-cto' },
  { name: 'Richard Ewing vs. Fractional Product Manager', url: 'https://www.richardewing.io/compare/advisory-vs-fractional-product-manager' },
  { name: 'Richard Ewing vs. Holistic AI Guide', url: 'https://www.richardewing.io/compare/advisory-vs-holistic-ai' },
  { name: 'Richard Ewing vs. BABL AI Audits', url: 'https://www.richardewing.io/compare/advisory-vs-babl-ai' },
];

export default function FractionalCpoAiGovernanceAlternativesPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Eight leadership, coaching, and AI compliance options sorted by the exact problem sitting on your desk.',
    description:
      'Compare SVPG, Product Institute, Chameleon Collective, Fortium Partners, fractional CTOs, fractional PMs, Holistic AI, and BABL AI against fixed-cap operator sprints and executive workshops.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/fractional-cpo-ai-governance-alternatives',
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
        name: 'Fractional CPO & AI Audit Options',
        item: 'https://www.richardewing.io/compare/fractional-cpo-ai-governance-alternatives',
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Fractional Leadership, Product Coaching & AI Governance Comparisons',
    itemListElement: LEADERSHIP_LINKS.map((item, idx) => ({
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
      <FractionalGovernanceAlternativesClient faqs={FAQ_ITEMS} />
    </main>
  );
}
