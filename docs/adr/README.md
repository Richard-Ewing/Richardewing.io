# Architecture Decision Records (ADRs)

This directory contains the Architecture Decision Records (ADRs) for `richardewing.io`. We adhere to the **AI-Generated Architecture Decision Record (ADR)** standard formalized by Chris Nevin, integrated into our Sovereign Master Operating Directive (MOD v4.0).

---

## The ADR Schema (Chris Nevin Standard)

Each ADR is recorded with the following exact heading structure:

```markdown
# ADR-<4 Digit Number>: <Name>

## Context
Background, motivation, problem statement, and forces at play.

## Decision
The explicit technical or architectural decision, restructuring, or boundary change.

## Deciders
List of decision makers, authors, and reviewers (e.g. @richardewing, War Room officers).

## Status
Valid statuses: Proposed, Accepted, Deprecated, or Superseded by ADR-<4 Digit Number>

## Consequences
Positive:
- ...
Negative/Considerations:
- ...
```

---

## Status Definitions

* **Proposed**: Under review by the War Room and Board Room; not yet executed.
* **Accepted**: Formally approved and implemented in production.
* **Deprecated**: No longer relevant or active, but preserved for historical context.
* **Superseded by ADR-XXXX**: Replaced by a subsequent architectural decision.

---

## Registry of Records

| ADR | Title | Status | Deciders | Date |
| :--- | :--- | :--- | :--- | :--- |
| [ADR-0001](ADR-0001-cloudflare-edge-hosting.md) | Cloudflare Edge Hosting & OpenNext Architecture | Accepted | @richardewing, War Room General Staff | 2026-10-07 |
| [ADR-0002](ADR-0002-sovereign-dual-chamber-governance-mod-v4.md) | Sovereign Dual-Chamber Governance (Board & War Room) | Accepted | @richardewing, Council of Titans | 2026-10-07 |
| [ADR-0003](ADR-0003-five-step-asset-engine-academy-moat.md) | Five-Step Asset Engine Academy Moat Protocol | Accepted | @richardewing, Brian Balfour, Keith Rabois | 2026-10-07 |
| [ADR-0004](ADR-0004-zero-em-dash-and-secret-pre-push-gate.md) | Zero Em-Dash & Secret Key Pre-Push Deterministic Gate | Accepted | @richardewing, Dan Guido, Simon Willison | 2026-10-07 |
| [ADR-0005](ADR-0005-ai-generated-architecture-decision-records.md) | AI-Generated Architecture Decision Records (ADRs) Integration | Accepted | @richardewing, @cjnevin, Code Architect | 2026-10-07 |
| [ADR-0006](ADR-0006-gsc-indexing-and-sitemap-remediation.md) | Google Search Console Indexing, Sitemap Invariants, and Crawl Barrier Remediation | Accepted | @richardewing, Aravind Srinivas, SEO Architect | 2026-10-07 |
| [ADR-0007](ADR-0007-antigravity-v2-21-hybrid-architecture.md) | Google Antigravity v2.21.0 Upgrade, Planning Mode, and Hybrid Architecture | Accepted | @richardewing, Jensen Huang, Code Architect | 2026-10-07 |
| [ADR-0008](ADR-0008-bing-webmaster-seo-title-and-description-remediation.md) | Bing Webmaster SEO Title Length and Short Meta Description Remediation | Accepted | @richardewing, Aravind Srinivas, SEO Architect | 2026-10-09 |
| [ADR-0009](ADR-0009-product-economist-umbrella-and-three-path-commercial-architecture.md) | Product Economist Master Identity and Three-Path Commercial Architecture | Accepted | @richardewing, Keith Rabois, Brian Balfour, Code Architect | 2026-10-13 |
| [ADR-0010](ADR-0010-edge-host-canonicalization-and-full-keyword-title-preservation.md) | Edge Host Canonicalization, Full Keyword Title Preservation, and GSC Crawl Recovery | Accepted | @richardewing, Aravind Srinivas, Steve Jobs, SEO Architect | 2026-10-13 |
| [ADR-0011](ADR-0011-gsc-page-with-redirect-validation-and-internal-link-remediation.md) | Google Search Console Page With Redirect Remediation and Internal Link Consolidation | Accepted | @richardewing, Aravind Srinivas, Lily Ray, Dan Guido, SEO Architect | 2026-10-14 |
| [ADR-0012](ADR-0012-concept-b-full-system-redesign.md) | Concept B Full Website System Redesign & Advisory Route Decoupling | Accepted | @richardewing, Steve Jobs, Paul Graham, Karri Saarinen, Code Architect, QA Auditor | 2026-10-14 |
| [ADR-0013](ADR-0013-october-2026-aeo-geo-traffic-and-conversion-architecture.md) | October 2026 AEO/GEO Answer Graph & Edge Conversion Hardening | Accepted | @richardewing, Aravind Srinivas, Lily Ray, Keith Rabois, Code Architect | 2026-10-24 |
| [ADR-0014](ADR-0014-option-c-post-economics-aeo-and-in-scorecard-conversion-engine.md) | Option C Post-Economics AEO & In-Scorecard Conversion Engine | Accepted | @richardewing, Paul Graham, Aravind Srinivas, Lily Ray, Keith Rabois, Code Architect | 2026-10-24 |
| [ADR-0015](ADR-0015-holistic-ecosystem-flywheel-and-exogram-conversion-architecture.md) | Holistic Ecosystem Interconnectivity & Exogram Conversion Architecture | Accepted | @richardewing, Steve Jobs, Brian Balfour, Keith Rabois, Aravind Srinivas, Code Architect | 2026-10-24 |
| [ADR-0016](ADR-0016-search-opportunity-elevation-and-cross-engine-snippet-governance.md) | Search Opportunity Elevation and Cross-Engine Snippet Governance | Accepted | @richardewing, Aravind Srinivas, Steve Jobs, Brian Balfour, Code Architect | 2026-10-26 |
| [ADR-0017](ADR-0017-edge-cache-ai-citation-and-search-consolidation.md) | Edge Cache Remediation, AI Citation Split, Snippet Governance, and Viral Diagnostic Chains | Accepted | @richardewing, Steve Jobs, Paul Graham, Aravind Srinivas, Lily Ray, Brian Balfour, Keith Rabois, Code Architect | 2026-10-28 |
| [ADR-0018](ADR-0018-sovereign-github-skill-assimilation-and-live-demand-engine.md) | Sovereign GitHub Skill Assimilation, Stateful Security Ledgers, and Live Demand Telemetry Engine | Accepted | @richardewing, Steve Jobs, Paul Graham, Dan Guido, Aravind Srinivas, Keith Rabois, Code Architect, QA Auditor | 2026-10-30 |
| [ADR-0019](ADR-0019-worker-cpu-budget-governance-and-rsc-prefetch-containment.md) | Worker CPU Budget Governance and RSC Prefetch Containment | Accepted | @richardewing, Steve Jobs, Jensen Huang, Keith Rabois, Aravind Srinivas, Dan Guido, Code Architect, QA Auditor | 2026-10-31 |
| [ADR-0020](ADR-0020-clean-room-9system-assimilation-streaming-ui-and-provenance-ledger.md) | Clean-Room 9-System Assimilation, Streaming Generative UI, and Provenance Ledger | Accepted | @richardewing, Steve Jobs, Elon Musk, Jeff Bezos, Jensen Huang, Dan Guido, Brad Smith, Code Architect, QA Auditor | 2026-11-01 |
| [ADR-0021](ADR-0021-standalone-pay-to-reveal-products-and-sealed-envelope-checkout.md) | Standalone Zero-Gate Pay-to-Reveal Products and Sealed-Envelope Checkout | Accepted | @richardewing, Steve Jobs, Paul Graham, Keith Rabois, Dan Guido, Brad Smith, Aravind Srinivas, Karri Saarinen, Code Architect, QA Auditor | 2026-11-02 |
| [ADR-0022](ADR-0022-gsc-redirect-404-recovery-and-edge-cache-host-isolation.md) | GSC Redirect 404 Recovery, Single-Hop 301 Manifest, and Edge Host Cache Isolation | Accepted | @richardewing, Steve Jobs, Jensen Huang, Aravind Srinivas, Lily Ray, Dan Guido, Code Architect, QA Auditor | 2026-11-06 |
| [ADR-0023](ADR-0023-cross-domain-cpu-budget-mcp-hub-and-ctr-surgery.md) | Cross-Domain 1.00M CPU Budget Governance, Exogram MCP Hub, and ROAI/AUEB CTR Surgery | Accepted | @richardewing, Steve Jobs, Paul Graham, Jensen Huang, Aravind Srinivas, Keith Rabois, Code Architect, QA Auditor | 2026-11-13 |
| [ADR-0024](ADR-0024-scoped-adsense-and-direct-sponsorship-engine.md) | Scoped Google AdSense and Direct B2B Sponsorship Engine | Accepted | @richardewing, Steve Jobs, Paul Graham, Aravind Srinivas, Keith Rabois, Dan Guido, Brad Smith, Karri Saarinen, Code Architect, QA Auditor | 2026-11-13 |
| [ADR-0025](ADR-0025-antigravity-customization-budget-and-hook-hardening.md) | Antigravity 2.0 Rule Budget Consolidation & Hook CWD Hardening | Accepted | @richardewing, Code Architect, QA Auditor, Dan Guido | 2026-11-13 |
| [ADR-0026](ADR-0026-cross-domain-snippet-calibration-bing-recovery-and-chatgpt-skus.md) | Cross-Domain Snippet Calibration, Bing Webmaster Recovery & ChatGPT Business SKUs | Accepted | @richardewing, Code Architect, SEO Architect, Lived Experience Writer, QA Auditor | 2026-11-13 |
| [ADR-0027](ADR-0027-first-person-educational-advice-and-anti-slop-gate.md) | First-Person Educational Advice & Cross-Domain Anti-Slop Gate | Accepted | @richardewing, Code Architect, Lived Experience Writer, SEO Architect, QA Auditor | 2026-11-15 |
| [ADR-0028](ADR-0028-versioned-pop-cache-ttl-and-checkout-bot-shield.md) | Versioned 30-Day POP Cache TTL, Checkout Bot Shield, and Commercial Funnel Alignment | Accepted | @richardewing, Code Architect, SEO Architect, Lived Experience Writer, QA Auditor | 2026-11-15 |
| [ADR-0029](ADR-0029-zero-boot-static-assets-edge-html-and-buy-shield.md) | Zero-Boot Static Assets Edge HTML, Directives Serving, and Human-Gated Buy Shield | Accepted | @richardewing, Code Architect, Security Auditor, QA Auditor | 2026-11-24 |
| [ADR-0030](ADR-0030-gemini-4-hybrid-hydrogen-neon-and-llm-perimeter-caps.md) | Hybrid Gemini 4 Hydrogen and Neon Routing, Anonymous LLM Perimeter Caps, and Living Benchmark Refresh | Accepted | @richardewing, Code Architect, Security Auditor, SEO Architect, QA Auditor | 2026-12-13 |
| [ADR-0031](ADR-0031-guest-stripe-entitlement-claim-and-hmac-guest-attribution.md) | Guest Stripe Entitlement Claim-on-Login and HMAC Guest Attribution | Accepted | @richardewing, Code Architect, Security Auditor, QA Auditor | 2026-12-19 |
| [ADR-0032](ADR-0032-ephemeral-hmac-stripe-checkout-sessions.md) | Ephemeral HMAC-Gated Stripe Checkout Sessions and Public Payment Link Retirement | Accepted | @richardewing, Code Architect, Security Auditor, QA Auditor | 2026-12-20 |
| [ADR-0033](ADR-0033-zero-friction-digital-fulfillment-and-signed-downloads.md) | Zero-Friction Digital Fulfillment, 1-Click POST Checkout, and Signed Edge Downloads | Accepted | @richardewing, Code Architect, Security Auditor, QA Auditor | 2026-12-20 |
| [ADR-0034](ADR-0034-verified-publication-corpus-ecosystem-flywheel-and-vault-crawl-containment.md) | Verified Publication Corpus, Ecosystem Flywheel Router, and Vault Crawl Containment | Accepted | @richardewing, Code Architect, SEO Architect, Lived Experience Writer, QA Auditor | 2026-12-31 |



---

## Derivation Workflow

ADRs can be derived interactively via pair programming or generated autonomously during architectural changes:

1. **Information Gathering**: Gather ADR Number, Name, Deciders, and Status.
2. **Context Derivation**: Extract problem statement from issue/ticket or architectural need.
3. **Decision & Consequences**: Extract technical restructuring from pull request or code diff, analyzing both positive impacts and negative trade-offs/considerations without bias.
4. **Validation**: Verified by `qa_auditor` and `code_architect` before production deployment.
