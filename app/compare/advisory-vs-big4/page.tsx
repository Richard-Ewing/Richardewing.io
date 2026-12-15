import type { Metadata } from 'next';
import VsBig4Client from './VsBig4Client';

const OG_IMAGE =
  'https://www.richardewing.io/api/og?title=Richard+Ewing+vs.+Big-4+Audits&category=Audit+Scope+Comparison&readingTime=Updated+Dec+2026&ml=Price+Ceiling&mv=%240+Hourly+Overrun';

export const metadata: Metadata = {
  title: { absolute: 'Richard Ewing vs. Big-4: Fixed-Fee Tech & PE Audits' },
  description:
    'Compare open-ended hourly Big-4 IT and PE diligence audits against a capped $15,000 14-day operator audit. Live overrun check.',
  alternates: {
    canonical: 'https://www.richardewing.io/compare/advisory-vs-big4',
  },
  openGraph: {
    title: 'Richard Ewing vs. Big-4: Fixed-Fee Tech & PE Audits',
    description:
      'Compare Big-4 hourly consulting scopes against zero-overrun fixed-fee software margin and backlog audits.',
    url: 'https://www.richardewing.io/compare/advisory-vs-big4',
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Richard Ewing vs. Big-4 Tech Audits' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Richard Ewing vs. Big-4: Fixed-Fee Tech & PE Audits',
    description:
      'Compare Big-4 hourly consulting scopes against zero-overrun fixed-fee software margin and backlog audits.',
    images: [OG_IMAGE],
  },
};

const FAQ_ITEMS = [
  {
    q: 'When should a CFO hire Deloitte, PwC, EY, or KPMG instead of Richard Ewing?',
    a: 'Hire a Big-4 firm whenever your deal or board requires statutory financial audits, tax opinions, SOC 2 or ISO attestation letters, or a fifty-person team running a global ERP system cutover.',
  },
  {
    q: 'Why do time-and-materials Big-4 tech scopes regularly go over budget?',
    a: 'When an audit bills by the hour across partners, senior managers, and associates, every extra document request or follow-up interview expands the invoice. My $7,500 and $15,000 fixed-fee scopes never bill overtime or change orders.',
  },
  {
    q: 'What does a software product operator notice that a Big-4 questionnaire misses?',
    a: 'Questionnaires collect what management tells an interviewer. I inspect your live customer price sheet, heavy-user delivery bills, and active engineering roadmap to show you which projects drain cash and how to recover margin inside ninety days.',
  },
  {
    q: 'Can we start with one 60-minute call before committing to a full audit?',
    a: 'Yes. Bring your open diligence questions or a live Big-4 proposal to a $450 sixty-minute teardown and I will tell you plainly which pieces belong with a CPA firm and which pieces we can solve directly in two weeks.',
  },
];

export default function AdvisoryVsBig4Page() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Hourly consulting meters reward extra interviews. Fixed-fee audits reward hard answers.',
    description:
      'Big-4 firms handle statutory audits, tax opinions, SOC 2 attestation, and global ERP rollouts. Richard Ewing delivers zero-overrun fixed-fee 14-to-21-day product margin and backlog audits ($7,500 to $15,000).',
    datePublished: '2026-07-15',
    dateModified: '2026-12-05',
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
    mainEntityOfPage: 'https://www.richardewing.io/compare/advisory-vs-big4',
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
        name: 'Richard Ewing vs. Big-4 Tech Audits',
        item: 'https://www.richardewing.io/compare/advisory-vs-big4',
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
      <VsBig4Client faqs={FAQ_ITEMS} />
    </main>
  );
}
