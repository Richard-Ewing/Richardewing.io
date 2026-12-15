import type { Metadata } from 'next';
import VsProductInstituteClient from './VsProductInstituteClient';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+Product+Institute&category=Operating+Model+Comparison&readingTime=Updated+Nov+2026&ml=Speed&mv=14-Day+Surgery';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. Product Institute: Backlog Sprints' },
  description:
    'Honest comparison between Product Institute training courses and Richard Ewing 14-day backlog surgery ($2,500) for CEOs and VPs of Product.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-product-institute',
  },
  openGraph: {
    title: 'Richard Ewing vs. Product Institute: Backlog Sprints',
    description:
      'Compare multi-month product management training academies against 14-day operator backlog cuts and margin fixes ($2,500).',
    url: 'https://www.richardewing.io/compare/advisory-vs-product-institute',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Product Institute' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. Product Institute: Backlog Sprints',
    description:
      'Compare multi-month product management training academies against 14-day operator backlog cuts and margin fixes ($2,500).',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When is Product Institute a better investment than hiring Richard Ewing?',
    a: 'Choose Product Institute when your gross margins and runway are healthy and you want structured online courses and multi-month training cohorts to build stronger discovery skills across ten to fifty product managers.',
  },
  {
    q: 'Why do CEOs call Richard Ewing when team training is not moving the numbers fast enough?',
    a: 'Courses teach individual product managers better habits over two quarters, yet they rarely walk into Tuesday morning leadership meetings to cancel pet projects, reject unpaid enterprise custom requests, or reprice losing tiers. My 14-day sprint ($2,500) makes those hard commercial calls directly with your leadership team.',
  },
  {
    q: 'Can we run backlog surgery first and put our managers through training afterward?',
    a: 'Yes, and that sequence works far better. Cut the dead projects and align engineering around profitable work in fourteen days first, so when your team takes training later they actually have room on the calendar to apply it.',
  },
  {
    q: 'What does a CEO receive at the end of your 14-day operating model sprint?',
    a: 'You get a ranked kill-or-keep ledger for every active project tied to real payroll dollars, a cleaner quarterly prioritization rule for sales and engineering, and a board-ready executive readout delivered inside two weeks for $2,500 fixed.',
  },
];

export default function AdvisoryVsProductInstitutePage() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Training twenty product managers will not save cash if nobody cancels the six dead projects.',
    description:
      'Product Institute offers respected product management training courses and operating model academies. Richard Ewing runs fixed-fee 14-day backlog surgery ($2,500) for CEOs and VPs of Product who need payroll freed and margins protected this quarter.',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-product-institute',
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
        name: 'Richard Ewing vs. Product Institute',
        item: 'https://www.richardewing.io/compare/advisory-vs-product-institute',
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
      <VsProductInstituteClient faqs={FAQ_ITEMS} />
    </main>
  );
}
