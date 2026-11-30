import type { Metadata } from 'next';
import AiPricingAlternativesClient from './AiPricingAlternativesClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=AI+Pricing+Consulting+Alternatives&category=Pricing+Advisory+Hub&readingTime=Updated+Nov+2026&ml=Fixed+Sprint&mv=%242%2C500+to+%247%2C500';

export const metadata: Metadata = {
  title: 'AI Pricing Consulting Alternatives',
  description:
    'Compare Simon-Kucher, Monetizely, Pricing I/O, Gartner, and pricing newsletters against a fixed $2,500 14-day AI pricing sprint.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/ai-pricing-consulting-alternatives',
  },
  openGraph: {
    title: 'AI Pricing Consulting Alternatives | Richard Ewing',
    description:
      'Compare consulting fees plus waiting-week margin leaks across Simon-Kucher, Monetizely, Pricing I/O, Gartner, and fixed operator sprints.',
    url: 'https://www.richardewing.io/compare/ai-pricing-consulting-alternatives',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'AI Pricing Consulting Alternatives' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Pricing Consulting Alternatives | Richard Ewing',
    description:
      'Compare consulting fees plus waiting-week margin leaks across Simon-Kucher, Monetizely, Pricing I/O, Gartner, and fixed operator sprints.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a CFO hire Simon-Kucher instead of a 14-day pricing sprint?',
    a: 'Hire Simon-Kucher when you run a global multi-region company above $250 million in revenue and need six months of multilingual buyer willingness-to-pay surveys across dozens of country managers. For mid-market SaaS teams bleeding gross margin this quarter, a fixed 14-day sprint ships faster.',
  },
  {
    q: 'How is Richard Ewing different from Monetizely or Pricing I/O?',
    a: 'Monetizely and Pricing I/O are sharp specialists for software packaging and tier design. My sprint pairs tier redesign directly with heavy-user cost ceilings, sales discount guardrails, and product scope cuts so your new price sheet survives contact with real customer usage.',
  },
  {
    q: 'Why count waiting weeks inside the pricing consulting calculator?',
    a: 'If broken AI pricing costs your company $15,000 a month in unrecovered usage bills, waiting sixteen weeks for a slide deck adds $60,000 in quiet cash drain on top of the consulting invoice.',
  },
  {
    q: 'Can I just read AI pricing newsletters and fix our price sheet internally?',
    a: 'Yes, if you have fewer than twenty customers and a Finance Director who can review usage bills this Friday. Read Growth Unhinged for market context, then call me only when internal debates stall past two quarters.',
  },
];

const PRICING_LINKS = [
  { name: 'Richard Ewing vs. Simon-Kucher', url: 'https://www.richardewing.io/compare/advisory-vs-simon-kucher' },
  { name: 'Richard Ewing vs. Monetizely & Pricing I/O', url: 'https://www.richardewing.io/compare/advisory-vs-monetizely-pricingio' },
  { name: 'Richard Ewing vs. Gartner Advisory', url: 'https://www.richardewing.io/compare/advisory-vs-gartner' },
  { name: 'AI Pricing Newsletters vs. 14-Day Fix', url: 'https://www.richardewing.io/compare/ai-pricing-newsletters-vs-sprint' },
];

export default function AiPricingConsultingAlternativesPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'A slow pricing study costs twice: once on the invoice and again every week broken AI tiers stay live.',
    description:
      'Compare Simon-Kucher, Monetizely, Pricing I/O, Gartner, and DIY pricing newsletters against Richard Ewing fixed $2,500 14-day and $7,500 21-day pricing sprints using your own monthly revenue and quote.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/ai-pricing-consulting-alternatives',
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
        name: 'AI Pricing Consulting Alternatives',
        item: 'https://www.richardewing.io/compare/ai-pricing-consulting-alternatives',
      },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AI Pricing & Packaging Consulting Comparisons',
    itemListElement: PRICING_LINKS.map((item, idx) => ({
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
      <AiPricingAlternativesClient faqs={FAQ_ITEMS} />
    </main>
  );
}
