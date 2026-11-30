import { Metadata } from 'next';
import CalculatorIntentProposal from '@/app/components/calculators/CalculatorIntentProposal';
import ToolServerHeader from '@/app/components/calculators/ToolServerHeader';
import CPOProductPortfolioTool from './content';

export const metadata: Metadata = {
    title: 'CPO AI Feature Margin Matrix',
    description: 'Model feature gross margins, identify negative-carry features, and eliminate margin-bleeding AI experiments. Align product roadmaps with EBITDA yield.',
    keywords: [
        'CPO AI product strategy',
        'VP Product feature margin',
        'Product portfolio pruning matrix',
        'Seat based pricing compression',
        'Outcome based pricing calculator',
        'Product director AI roadmap'
    ],
    alternates: {
        canonical: 'https://www.richardewing.io/tools/cpo-product-portfolio-matrix',
    },
    openGraph: {
        title: 'CPO AI Feature Margin Matrix | Richard Ewing',
        description: 'Audit AI feature unit economics and transition to outcome-based monetization.',
        url: 'https://www.richardewing.io/tools/cpo-product-portfolio-matrix',
        type: 'website',
    },
};

export default function Page() {
    return (
        <div className="space-y-8">
            <ToolServerHeader
                slug="cpo-product-portfolio-matrix"
                eyebrow="Product Economics · Portfolio Margin Pruning"
                h1="CPO AI Feature Margin & Portfolio Matrix"
                executiveAnswer="Shipping unmonetized AI features inside flat-rate SaaS plans quietly erodes gross margin by 15 to 35 points. Built for CPOs, VPs of Product, and Product Ops Leads to rank every roadmap feature by net contribution margin, adoption elasticity, and credit-pack monetization fit."
                appName="CPO AI Feature Margin Matrix"
                appDescription="Portfolio pruning diagnostic for CPOs and VPs of Product evaluating feature-level AI inference costs against retention and expansion revenue."
                howToName="How to Audit Product Portfolio AI Gross Margins"
                howToDescription="Score feature adoption, monthly inference burn, and willingness-to-pay to isolate negative-carry roadmap items."
                steps={[
                    { name: 'Map Active AI Features & Usage', text: 'Input monthly active users, prompt frequency, and inference cost per feature.' },
                    { name: 'Compare Retention Lift vs Token Burn', text: 'Evaluate whether each feature drives net expansion or subsidizes power users at a loss.' },
                    { name: 'Assign Kill, Gate, or Meter Actions', text: 'Classify features into usage-gated tiers, outcome add-ons, or immediate sunset candidates.' },
                ]}
            />
            <CPOProductPortfolioTool />
            <div className="page-container max-w-4xl mx-auto px-6 mb-16">
                <CalculatorIntentProposal
                    toolName="CPO AI Feature Margin &amp; Portfolio Pruning Matrix"
                    problemDomain="Seat-Based SaaS Cannibalization &amp; Negative-Carry Features"
                    calculatedMetricLabel="Typical Portfolio Margin Drag"
                    calculatedMetricValue="28% to 45% Gross Margin Compression from Variable Token Burn"
                    severityLevel="ELEVATED"
                    primaryPathway={{
                        destination: 'RICHARD_EWING_ADVISORY',
                        relationshipType: 'ADVISES_ON',
                        channel: 'EXECUTIVE_ADVISORY',
                        headline: 'CPO Product Strategy &amp; Pricing Modernization Briefing',
                        subtext: 'Retain Richard Ewing to audit your product portfolio, kill negative-carry AI features, and structure defensible consumption and outcome-based pricing models.',
                        actionUrl: '/schedule?source=cpo-product-portfolio-matrix',
                        actionLabel: 'Book CPO Advisory Session ↗',
                        targetRole: 'Chief Product Officers, VPs of Product & Product Directors'
                    }}
                    secondaryPathway={{
                        destination: 'EXOGRAM_SOFTWARE',
                        relationshipType: 'OPERATIONALIZES',
                        channel: 'ENGINEERING_RUNTIME',
                        headline: 'Automate Feature-Level Token Billing &amp; Margin Floors',
                        subtext: 'Exogram intercepts user requests and enforces per-customer token quotas, preventing power-user queries from turning accounts gross-margin negative.',
                        actionUrl: '/exogram',
                        actionLabel: 'Explore Exogram Quota Engine ↗',
                        targetRole: 'Directors of Product Operations & Principal PMs'
                    }}
                />
            </div>
        </div>
    );
}
