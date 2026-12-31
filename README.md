# RichardEwing.io

**Live Production Platform:** [richardewing.io](https://richardewing.io)

[![Live Site](https://img.shields.io/badge/Live-richardewing.io-0f172a?style=flat-square)](https://richardewing.io)
[![Cloudflare Workers](https://img.shields.io/badge/Edge-Cloudflare_Workers-f38020?style=flat-square)](./wrangler.jsonc)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.3.7-000000?style=flat-square)](./package.json)
[![ADRs](https://img.shields.io/badge/ADRs-33_Accepted-2563eb?style=flat-square)](./docs/adr/README.md)
[![Lighthouse CI](https://github.com/Richard-Ewing/Richardewing.io/actions/workflows/lighthouse-ci.yml/badge.svg)](https://github.com/Richard-Ewing/Richardewing.io/actions/workflows/lighthouse-ci.yml)

Production web platform for **Richard Ewing (Product & AI Economist)** running on **Next.js 16 App Router** and **Cloudflare Workers** via `@opennextjs/cloudflare`. Houses interactive enterprise AI economics calculators, R&D capital diagnostics, streaming generative UI advisory tools, digital playbooks with HMAC-gated Stripe fulfillment, and **33 Architecture Decision Records**.

---

## System Architecture

```mermaid
flowchart LR
  User["Browser / Crawler"] --> Edge["Cloudflare Edge Shield & POP Cache"]
  Edge -->|"Static / Zero-Boot HTML"| Assets["Cloudflare Static Assets"]
  Edge -->|"Dynamic SSR / API"| Worker["OpenNext Cloudflare Worker (Next.js 16)"]
  Worker --> Auth["Clerk Auth"]
  Worker --> DB["Supabase Postgres (RLS)"]
  Worker --> Billing["Stripe Ephemeral HMAC Checkout"]
  Worker --> AI["Hybrid Gemini 4 Streaming UI (SSE)"]
  Worker --> Gov["Exogram Fail-Closed Governance"]
```

### Core Stack

| Layer | Implementation |
| :--- | :--- |
| Framework | Next.js `16.3.7` (App Router, React `19.2.3`, TypeScript) |
| Edge Runtime | Cloudflare Workers + Static Assets via `@opennextjs/cloudflare` (`1.20.7`) |
| Data & Security | Supabase Postgres with Row-Level Security, Clerk authentication |
| Payments & Fulfillment | Ephemeral HMAC-gated Stripe Checkout sessions + signed downloads |
| AI & Streaming UI | Positional Zod v4 SSE streaming with fail-closed perimeter caps |
| Governance & QA | 33 Chris Nevin ADRs (`docs/adr/`), deterministic pre-push QA gates |

---

## Live Interactive Tools & Diagnostics

| Surface | Live Route | What It Does |
| :--- | :--- | :--- |
| Executive Reality Check | [richardewing.io/reality-check](https://richardewing.io/reality-check) | Audits AI spend, margin drag, and delivery risk with live scorecard output |
| Product Debt Index (PDI) | [richardewing.io/tools/pdi](https://richardewing.io/tools/pdi) | Quantifies hidden engineering drag and technical debt carrying cost |
| Enterprise Value / SE | [richardewing.io/tools/ev-se](https://richardewing.io/tools/ev-se) | Models R&D efficiency per software engineer against enterprise valuation |
| CFO Capitalization Audit | [richardewing.io/tools/cfo-capitalization-audit](https://richardewing.io/tools/cfo-capitalization-audit) | Evaluates software R&D capitalization exposure and audit readiness |
| AI Unit Economics (AUEB) | [richardewing.io/tools/aueb](https://richardewing.io/tools/aueb) | Models inference cost curves, retry inflation, and gross margin break-even |
| Executive Scheduling | [richardewing.io/schedule](https://richardewing.io/schedule) | Cal.com bridge passing calculated diagnostic context directly into intake |

---

## Architecture Decision Records (33 Accepted ADRs)

Major runtime, caching, security, and commercial boundaries are documented under [`docs/adr/README.md`](./docs/adr/README.md) using the 5-heading Chris Nevin ADR standard (Context, Decision, Deciders, Status, Positive & Negative Consequences).

| ADR | Focus | Link |
| :--- | :--- | :--- |
| `ADR-0001` | Cloudflare Workers & OpenNext edge hosting architecture | [Read ADR](./docs/adr/ADR-0001-cloudflare-edge-hosting.md) |
| `ADR-0004` | Deterministic pre-push secret-leakage and writing-standard gate | [Read ADR](./docs/adr/ADR-0004-zero-em-dash-and-secret-pre-push-gate.md) |
| `ADR-0019` | Worker CPU budget governance (`<= 1.00M ms/day`) and RSC containment | [Read ADR](./docs/adr/ADR-0019-worker-cpu-budget-governance-and-rsc-prefetch-containment.md) |
| `ADR-0020` | Streaming generative UI and fail-closed provenance ledger | [Read ADR](./docs/adr/ADR-0020-clean-room-9system-assimilation-streaming-ui-and-provenance-ledger.md) |
| `ADR-0029` | Zero-boot static edge HTML and human-gated checkout shield | [Read ADR](./docs/adr/ADR-0029-zero-boot-static-assets-edge-html-and-buy-shield.md) |
| `ADR-0030` | Hybrid Gemini 4 routing and anonymous LLM perimeter caps | [Read ADR](./docs/adr/ADR-0030-gemini-4-hybrid-hydrogen-neon-and-llm-perimeter-caps.md) |
| `ADR-0032` | Ephemeral HMAC-gated Stripe checkout session architecture | [Read ADR](./docs/adr/ADR-0032-ephemeral-hmac-stripe-checkout-sessions.md) |
| `ADR-0033` | Zero-friction digital fulfillment and signed edge downloads | [Read ADR](./docs/adr/ADR-0033-zero-friction-digital-fulfillment-and-signed-downloads.md) |

---

## Key Engineering Trade-Offs

- **Cloudflare Workers over serverless Node hosts:** Keeps global TTFB low and monthly compute predictable inside a strict 1.00M ms/day cross-domain CPU budget, at the cost of enforcing strict Web-standard API compatibility and avoiding Node-only runtime dependencies.
- **Versioned POP caching & edge redirect immunity:** Every redirect carries `Cloudflare-CDN-Cache-Control: no-store`, explicit `Host, RSC` cache isolation, and zero hot-path `caches.default.delete` loops to avoid cache poisoning and Worker CPU spikes under bot crawls.
- **Fail-closed production behavior (zero synthetic fallbacks):** API handlers return explicit structured HTTP errors instead of fabricating scores or swallowing exceptions in catch blocks.
- **Cite YES, Train NO crawler policy:** Allows live search and citation bots (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`) while blocking bulk model-training scrapers at both `robots.txt` and edge middleware.

---

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run local Next.js dev server
npm run dev

# Run deterministic QA, security, and ADR drift checks
node .agents/scripts/verify-qa.mjs
node .agents/scripts/check-adr-drift.mjs --strict

# Build and deploy Cloudflare Worker bundle
npm run build:worker
npm run deploy:worker
```

Environment variables (`CLERK_*`, `STRIPE_*`, `SUPABASE_*`, `GEMINI_*`, `CLOUDFLARE_API_TOKEN`) live strictly in gitignored `.env.local` and Cloudflare Worker secrets.
