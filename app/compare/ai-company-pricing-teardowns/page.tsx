import type { Metadata } from 'next';
import AiCompanyPricingTeardownsClient from './AiCompanyPricingTeardownsClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=AI+Company+Pricing+Teardowns&category=Pricing+Model+Audit&readingTime=Updated+Dec+2026&ml=Fixed+Sprint&mv=%242%2C500+14-Day';

export const metadata: Metadata = {
  title: 'AI Company Pricing Teardowns (2026)',
  description:
    'Why copying public AI pricing pages wrecks software gross margin, plus a live stress test across all 4 public AI pricing models.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/ai-company-pricing-teardowns',
  },
  openGraph: {
    title: 'AI Company Pricing Teardowns (2026) | Richard Ewing',
    description:
      'Why copying public AI pricing pages wrecks software gross margin, plus a live stress test across all 4 public AI pricing models.',
    url: 'https://www.richardewing.io/compare/ai-company-pricing-teardowns',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'AI Company Pricing Teardowns (2026)' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Company Pricing Teardowns (2026) | Richard Ewing',
    description:
      'Why copying public AI pricing pages wrecks software gross margin, plus a live stress test across all 4 public AI pricing models.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Why is copying a famous AI company pricing teardown dangerous for my P&L?',
    a: 'Public pricing pages only show the storefront sticker. They never show the private cloud discounts a mega-vendor negotiated, the strict fair-use caps hidden inside enterprise order forms, or the venture capital subsidizing negative gross margins to chase market share.',
  },
  {
    q: 'Why do you test median customers separately from the top ten percent of heavy users?',
    a: 'In AI software, the heaviest ten percent of accounts routinely generate five to fifteen times the monthly computing bill of a normal user. A flat add-on that looks healthy on an average spreadsheet can lose thousands of dollars per month the moment power users pile on.',
  },
  {
    q: 'When are public pricing directories like Monetizely and Growth Unhinged actually helpful?',
    a: 'Use Monetizely company pages and Growth Unhinged teardowns to study plain-English tier naming, upgrade messaging, and buyer packaging conventions across your category. Just never copy another vendor price tag onto your own product without stress-testing your real heavy-user delivery bills first.',
  },
  {
    q: 'What happens during your $2,500 14-day AI pricing sprint?',
    a: 'Your CFO, VP of Product, and I pull your real customer usage distribution, pick the right storefront model among the four proven archetypes, set hard heavy-user ceilings, and finalize a ready-to-publish price sheet with sales talk tracks inside two weeks.',
  },
];

export default function AiCompanyPricingTeardownsPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Copying another AI company pricing page copies the sticker without the hidden unit math.',
    description:
      'Public AI company pricing teardowns reveal storefront packaging, not private cloud discounts or heavy-user contract caps. Stress-test all four public AI pricing archetypes using your own median and top-10% customer usage costs before launching a new price card.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/ai-company-pricing-teardowns',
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
        name: 'AI Company Pricing Teardowns (2026)',
        item: 'https://www.richardewing.io/compare/ai-company-pricing-teardowns',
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
      <AiCompanyPricingTeardownsClient faqs={FAQ_ITEMS} />
    </main>
  );
}
