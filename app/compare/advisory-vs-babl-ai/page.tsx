import type { Metadata } from 'next';
import VsBablAiClient from './VsBablAiClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+BABL+AI&category=AI+Audit+Comparison&readingTime=Updated+Nov+2026&ml=Commercial+Fix&mv=%242%2C500+to+%247%2C500';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. BABL AI: Bias Audits vs. Spend Caps' },
  description:
    'Honest comparison between BABL AI independent algorithmic bias audits and Richard Ewing fixed-fee commercial AI spend caps and refund guardrails.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-babl-ai',
  },
  openGraph: {
    title: 'Richard Ewing vs. BABL AI: Bias Audits vs. Spend Caps',
    description:
      'Compare third-party regulatory bias certifications against 14-to-21-day customer spend caps, account isolation, and margin guardrails.',
    url: 'https://www.richardewing.io/compare/advisory-vs-babl-ai',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. BABL AI Audits' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. BABL AI: Bias Audits vs. Spend Caps',
    description:
      'Compare third-party regulatory bias certifications against 14-to-21-day customer spend caps, account isolation, and margin guardrails.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When does my company legally need BABL AI instead of Richard Ewing?',
    a: 'Hire BABL AI when you deploy automated hiring or candidate-screening tools subject to NYC Local Law 144, or when a regulator demands an accredited independent third-party algorithmic bias certificate signed by an outside compliance auditor.',
  },
  {
    q: 'What financial risks remain even after you pass a formal bias audit?',
    a: 'A bias certificate checks fairness metrics, not your profit statement. Your customer-facing AI can still promise unauthorized refunds, leak records between tenants, or burn double its subscription price on heavy accounts unless we put hard product and contract limits in place.',
  },
  {
    q: 'How fast can we install commercial guardrails before a board or buyer review?',
    a: 'My pricing and margin guardrail sprint finishes in 14 calendar days for $2,500 fixed, and my full 21-day build sprint installs approval limits, account walls, and usage caps for $7,500 fixed.',
  },
  {
    q: 'Can we talk through whether we need a compliance certificate first?',
    a: 'Yes. Bring your live customer workflows and regulatory questions to a $450 sixty-minute session and I will tell you plainly whether you should call BABL AI first, fix your commercial guardrails first, or both.',
  },
];

export default function AdvisoryVsBablAiPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Passing a bias audit will not stop an AI feature from giving away unauthorized refunds.',
    description:
      'BABL AI conducts independent third-party algorithmic bias audits, NYC Local Law 144 certifications, and governance training. Richard Ewing installs fixed-fee 14-to-21-day commercial guardrails ($2,500 to $7,500) stopping uncapped AI bills, refund promises, and margin erosion.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-babl-ai',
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
        name: 'Richard Ewing vs. BABL AI Audits',
        item: 'https://www.richardewing.io/compare/advisory-vs-babl-ai',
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
      <VsBablAiClient faqs={FAQ_ITEMS} />
    </main>
  );
}
