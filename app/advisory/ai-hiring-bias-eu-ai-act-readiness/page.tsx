import type { Metadata } from 'next';
import AiHiringEuActClient from './AiHiringEuActClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=AI+Hiring+%26+EU+AI+Act+Readiness&category=AI+Risk+%26+Governance&readingTime=Updated+Dec+2026&ml=Fixed+Sprint&mv=%247%2C500+21-Day';

export const metadata: Metadata = {
  title: 'AI Hiring & EU AI Act Readiness Check',
  description:
    'Separate legal audit certificates from operational human sign-off gates before high-risk AI rules bite. Live compliance scope check.',
  alternates: {
    canonical: 'https://www.richardewing.io/advisory/ai-hiring-bias-eu-ai-act-readiness',
  },
  openGraph: {
    title: 'AI Hiring & EU AI Act Readiness Check | Richard Ewing',
    description:
      'Separate legal audit certificates from operational human sign-off gates before high-risk AI rules bite. Live compliance scope check.',
    url: 'https://www.richardewing.io/advisory/ai-hiring-bias-eu-ai-act-readiness',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'AI Hiring & EU AI Act Readiness Check' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Hiring & EU AI Act Readiness Check | Richard Ewing',
    description:
      'Separate legal audit certificates from operational human sign-off gates before high-risk AI rules bite. Live compliance scope check.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'Does buying an AI compliance portal automatically make our hiring or EU workflows compliant?',
    a: 'No. An inventory dashboard only lists which tools your departments admitted to buying. If recruiters, Customer Support Managers, or sales ops teams still run automated rejections or customer pricing adjustments without a mandatory human override and spend ceiling, the underlying risk remains live.',
  },
  {
    q: 'Are you a law firm or statutory bias certifier for NYC Local Law 144 and EU AI Act filings?',
    a: 'No, and I tell General Counsel that upfront on minute one. I am an operating advisor, not legal counsel or a statutory certifier. Hire outside legal counsel and certifiers like BABL AI for formal bias filings, Holistic AI for large model registries, or RSM US for external assurance after we clean up your live floor workflows.',
  },
  {
    q: 'Why should we clean up shadow AI workflows before paying outside auditors?',
    a: 'Outside auditors bill by workflow scope and remediation cycles. Walking into an audit with seven ungated department tools doubles both consulting invoices and legal exposure. Cutting dead tools and installing human sign-off gates first in 21 days shrinks the audit footprint dramatically.',
  },
  {
    q: 'What does your 21-day build sprint actually install on the operational side?',
    a: 'We shut down unapproved shadow tools, write clear human-override checkpoints for hiring and customer-facing decisions, cap automated spending and refund limits, and hand your General Counsel and Chief People Officer a clean operational map ready for formal legal review.',
  },
];

export default function AiHiringBiasEuAiActReadinessPage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Buying an AI policy portal will not save you when automated workflows lack a human stop-button.',
    description:
      'Before paying for annual AI compliance dashboards or statutory bias audits under NYC Local Law 144 and EU high-risk workplace rules, General Counsel and Chief People Officers must cut shadow tools and install real human sign-off gates across active workflows.',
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
    mainEntityOfPage: 'https://www.richardewing.io/advisory/ai-hiring-bias-eu-ai-act-readiness',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.richardewing.io' },
      { '@type': 'ListItem', position: 2, name: 'Advisory', item: 'https://www.richardewing.io/advisory' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'AI Hiring & EU AI Act Readiness Check',
        item: 'https://www.richardewing.io/advisory/ai-hiring-bias-eu-ai-act-readiness',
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
      <AiHiringEuActClient faqs={FAQ_ITEMS} />
    </main>
  );
}
