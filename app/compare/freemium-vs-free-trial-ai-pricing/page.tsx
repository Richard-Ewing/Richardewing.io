import type { Metadata } from 'next';
import FreemiumVsTrialAiClient from './FreemiumVsTrialAiClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Freemium+vs.+Free+Trial+AI+Pricing&category=AI+Pricing+Check&readingTime=Updated+Dec+2026&ml=Fixed+Sprint&mv=%242%2C500+14-Day';

export const metadata: Metadata = {
  title: 'Freemium vs. Free Trial AI Pricing',
  description:
    'Stop free AI users and rogue sales discounts from wiping out paid gross margin. Live free-to-paid conversion and discount bleed check.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/freemium-vs-free-trial-ai-pricing',
  },
  openGraph: {
    title: 'Freemium vs. Free Trial AI Pricing | Richard Ewing',
    description:
      'Stop free AI users and rogue sales discounts from wiping out paid gross margin. Live free-to-paid conversion and discount bleed check.',
    url: 'https://www.richardewing.io/compare/freemium-vs-free-trial-ai-pricing',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Freemium vs. Free Trial AI Pricing' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Freemium vs. Free Trial AI Pricing | Richard Ewing',
    description:
      'Stop free AI users and rogue sales discounts from wiping out paid gross margin. Live free-to-paid conversion and discount bleed check.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Why does traditional open freemium break on AI software products?',
    a: 'Traditional software costs pennies to host an extra free user, so letting twenty thousand people stay on a free plan forever barely moves your cloud bill. When every free user runs expensive AI workflows every week, a 2% conversion rate leaves ninety-eight unpaid accounts quietly draining the profit from the two accounts that pay.',
  },
  {
    q: 'How do rogue sales discounts make free-tier AI bleed even worse?',
    a: 'When sales reps hand out 25% to 40% ad-hoc discounts just to hit end-of-quarter logo targets, every discounted customer brings in less cash while your free-tier bills and heavy-user computing costs stay identical. Profit gets squeezed from both ends of the funnel at once.',
  },
  {
    q: 'When should a software company still keep a free plan or open trial?',
    a: 'Keep a free tier when your monthly delivery cost per free user sits well under fifty cents and every free user directly invites paying teammates inside the same week. If heavy free users never invite buyers and cost dollars each month, switch to a capped 7-day or 14-day trial with hard usage ceilings.',
  },
  {
    q: 'How fast can you tighten our free trial limits and sales discount guardrails?',
    a: 'In my $2,500 14-day pricing sprint, your CFO, Head of Sales, and I set exact free-trial caps, clean upgrade triggers, and a one-page sales discount approval table you can roll out before next month starts.',
  },
];

export default function FreemiumVsFreeTrialAiPricingPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Open freemium plus rogue sales discounts can put a growing AI product underwater in sixty days.',
    description:
      'Open freemium works when hosting free users costs nearly zero, yet breaks when unpaid accounts generate real monthly AI bills while discretionary sales discounts shrink paid revenue. Test your conversion rate, free-user bill, and discount leak live.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/freemium-vs-free-trial-ai-pricing',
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
        name: 'Freemium vs. Free Trial AI Pricing',
        item: 'https://www.richardewing.io/compare/freemium-vs-free-trial-ai-pricing',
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
      <FreemiumVsTrialAiClient faqs={FAQ_ITEMS} />
    </main>
  );
}
