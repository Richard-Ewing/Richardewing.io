# RichardEwing.io

**Live Site:** [richardewing.io](https://richardewing.io)

[![Live Site](https://img.shields.io/badge/Live-richardewing.io-0f172a?style=flat-square)](https://richardewing.io)
[![Cloudflare Workers](https://img.shields.io/badge/Edge-Cloudflare_Workers-f38020?style=flat-square)](./wrangler.jsonc)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.3.7-000000?style=flat-square)](./package.json)
[![ADRs](https://img.shields.io/badge/ADRs-33_Accepted-2563eb?style=flat-square)](./docs/adr/README.md)
[![Lighthouse CI](https://github.com/Richard-Ewing/Richardewing.io/actions/workflows/lighthouse-ci.yml/badge.svg)](https://github.com/Richard-Ewing/Richardewing.io/actions/workflows/lighthouse-ci.yml)

<p align="center">
  <img src="./public/og-default.png" alt="Richard Ewing - Product & AI Economist" width="100%" />
</p>

Companies buy AI seats in March, announce a "productivity wave" in April, and sit in a board meeting in October wondering why headcount cost stayed flat, inference bills doubled, and senior engineers now spend half their week babysitting half-baked code.

**[RichardEwing.io](https://richardewing.io)** is the live platform where CFOs, CTOs, VPs of Engineering, and Operations Leads run real numbers on AI unit economics, hidden technical debt, and R&D capitalization risk before another six-figure vendor contract turns into shelfware.

Under the hood, it runs on **Next.js 16** and **Cloudflare Workers** inside a hard **1.00M ms/day** cross-domain CPU cap, with every major hosting, caching, billing, and security call recorded in **33 Architecture Decision Records** ([`docs/adr/README.md`](./docs/adr/README.md)).

---

## System Architecture

```mermaid
flowchart LR
  User["Browser / Search Crawler"] --> Edge["Cloudflare Edge Shield & Versioned POP Cache"]
  Edge -->|"Static / Zero-Boot HTML"| Assets["Cloudflare Static Assets"]
  Edge -->|"Dynamic SSR / API"| Worker["OpenNext Cloudflare Worker (Next.js 16)"]
  Worker --> Auth["Clerk Auth"]
  Worker --> DB["Supabase Postgres (RLS)"]
  Worker --> Billing["Stripe Ephemeral HMAC Checkout"]
  Worker --> AI["Hybrid Gemini 4 Streaming UI (SSE)"]
  Worker --> Gov["Exogram Fail-Closed Governance"]
```

| Layer | Implementation |
| :--- | :--- |
| Framework | Next.js `16.3.7` (App Router, React `19.2.3`, TypeScript) |
| Edge Runtime | Cloudflare Workers + Static Assets via `@opennextjs/cloudflare` (`1.20.7`) |
| Data & Auth | Supabase Postgres with Row-Level Security, Clerk authentication |
| Payments & Delivery | Ephemeral HMAC-gated Stripe Checkout sessions + signed edge downloads |
| AI & Streaming UI | Positional Zod v4 SSE streaming with anonymous LLM perimeter caps |
| Governance & QA | 33 Chris Nevin ADRs (`docs/adr/`), automated secret/slop/SEO pre-push gates |

---

## Live Interactive Calculators & Diagnostics

| Tool | Live Route | What It Calculates |
| :--- | :--- | :--- |
| Executive Reality Check | [richardewing.io/reality-check](https://richardewing.io/reality-check) | Flags AI spend waste, margin drag, and delivery risk in under 3 minutes |
| Product Debt Index (PDI) | [richardewing.io/tools/pdi](https://richardewing.io/tools/pdi) | Prices the real carrying cost of engineering cleanup and tech debt |
| Enterprise Value / SE | [richardewing.io/tools/ev-se](https://richardewing.io/tools/ev-se) | Benchmarks R&D output per engineer against enterprise valuation |
| CFO Capitalization Audit | [richardewing.io/tools/cfo-capitalization-audit](https://richardewing.io/tools/cfo-capitalization-audit) | Checks software R&D capitalization exposure before external audit review |
| AI Unit Economics (AUEB) | [richardewing.io/tools/aueb](https://richardewing.io/tools/aueb) | Models inference cost curves, retry inflation, and gross margin break-even |
| Executive Scheduling | [richardewing.io/schedule](https://richardewing.io/schedule) | Cal.com bridge that carries calculated diagnostic numbers into the booking screen |

---

## Architecture Decision Records (33 Accepted ADRs)

Every structural boundary in this repository is documented under [`docs/adr/README.md`](./docs/adr/README.md) using the 5-heading Chris Nevin ADR standard (Context, Decision, Deciders, Status, Positive and Negative Consequences).

| ADR | Decision | Link |
| :--- | :--- | :--- |
| `ADR-0001` | Cloudflare Workers and OpenNext edge hosting architecture | [Read ADR](./docs/adr/ADR-0001-cloudflare-edge-hosting.md) |
| `ADR-0004` | Deterministic pre-push secret-leakage and writing-standard gate | [Read ADR](./docs/adr/ADR-0004-zero-em-dash-and-secret-pre-push-gate.md) |
| `ADR-0019` | Worker CPU budget cap (`<= 1.00M ms/day`) and RSC prefetch containment | [Read ADR](./docs/adr/ADR-0019-worker-cpu-budget-governance-and-rsc-prefetch-containment.md) |
| `ADR-0020` | Streaming generative UI and fail-closed provenance ledger | [Read ADR](./docs/adr/ADR-0020-clean-room-9system-assimilation-streaming-ui-and-provenance-ledger.md) |
| `ADR-0029` | Zero-boot static edge HTML and human-gated checkout shield | [Read ADR](./docs/adr/ADR-0029-zero-boot-static-assets-edge-html-and-buy-shield.md) |
| `ADR-0030` | Hybrid Gemini 4 routing and anonymous LLM perimeter caps | [Read ADR](./docs/adr/ADR-0030-gemini-4-hybrid-hydrogen-neon-and-llm-perimeter-caps.md) |
| `ADR-0032` | Ephemeral HMAC-gated Stripe checkout sessions (retiring static payment links) | [Read ADR](./docs/adr/ADR-0032-ephemeral-hmac-stripe-checkout-sessions.md) |
| `ADR-0033` | Zero-friction digital fulfillment and signed edge downloads | [Read ADR](./docs/adr/ADR-0033-zero-friction-digital-fulfillment-and-signed-downloads.md) |

---

## Real Engineering Trade-Offs

- **Cloudflare Workers over serverless Node hosts:** Keeps global TTFB fast and compute predictable inside a **$5/month** paid Workers plan (`<= 1.00M ms/day` across three domains). The trade-off is strict Web API discipline and zero sloppy Node-only server dependencies.
- **Zero-boot static HTML and strict redirect caching:** Redirects always emit `Cloudflare-CDN-Cache-Control: no-store`, isolate cache keys by `Host, RSC`, and ban hot-path `caches.default.delete` calls so crawler bursts cannot blow up Worker CPU.
- **Fail-closed APIs (no fake fallback scores):** When an upstream model or credential fails, production routes return an honest structured HTTP error instead of silently printing made-up numbers.
- **Cite YES, Train NO crawler rules:** Live search and citation crawlers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`) get clean HTML; bulk model-training scrapers hit `403` at the edge.

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run local Next.js dev server
npm run dev

# Run QA, secret scanning, anti-slop, and ADR drift gates
node .agents/scripts/verify-qa.mjs
node .agents/scripts/check-adr-drift.mjs --strict

# Build and deploy Cloudflare Worker bundle
npm run build:worker
npm run deploy:worker
```

All live credentials (`CLERK_*`, `STRIPE_*`, `SUPABASE_*`, `GEMINI_*`, `CLOUDFLARE_API_TOKEN`) stay strictly inside gitignored `.env.local` and Cloudflare Worker secrets. See [SECURITY.md](./SECURITY.md) for responsible vulnerability reporting.
