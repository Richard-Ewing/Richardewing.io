# ADR-0032: Ephemeral HMAC-Gated Stripe Checkout Sessions and Public Payment Link Retirement

## Context
After deploying the Wave C2 HMAC guest checkout attribution (`hg--*`) and deactivating 18 superseded Stripe Payment Links (ADR-0031), unshielded raw-link bot hits (`client_reference_id: null`) dropped to zero in 24 hours. However, live Stripe telemetry on December 20, 2026 showed external crawlers still creating unpaid `guest--*` checkout sessions by directly replaying pre-December-15 cached `https://buy.stripe.com/<slug>?client_reference_id=guest--...` URLs against active public Payment Links (`premium_guide_29`, `gut_check`, `insolvency_diagnostic`, `full_audit`). In addition, 16 `$149` curriculum tracks and 15 `$29` guides shared generic Payment Link URLs that displayed generic line-item names on Stripe Checkout and required fallback disambiguation.

## Decision
1. **Ephemeral Server-Minted Checkout Sessions**: Upgrade `/api/buy/[productId]`, `/api/buy/enterprise/[productId]`, and the pre-OpenNext Cloudflare Worker edge buy shield (`scripts/patch-worker.mjs`) to mint single-use 35-minute Stripe Checkout Sessions via `POST https://api.stripe.com/v1/checkout/sessions` only after a human browser passes the HMAC `GATE-200` interaction challenge.
2. **Authoritative Structured Metadata**: Pass `metadata[product_id]`, `metadata[specific_item_id]`, `metadata[source]`, `metadata[is_enterprise]`, and `metadata[module_id]` alongside `client_reference_id` (`user_<id>--<item>` or `hg--<source>--<item>`), exact SKU title/description/price from `app/lib/products.ts` (preserving `AI_ADVISOR_PRICE_IDS` for AI Integration Advisor subscriptions), `allow_promotion_codes=true`, and `success_url=/vault?checkout=success&welcome=true&session_id={CHECKOUT_SESSION_ID}`. Internal tool routes (`/tools/...`) continue redirecting `307` directly without calling Stripe.
3. **Direct Session Claim-on-Return**: Update `app/lib/stripe-entitlements.ts`, `app/api/webhooks/stripe/route.ts`, `app/api/vault/claim-purchase/route.ts`, `app/components/client/VaultPurchaseClaimer.tsx`, and `app/vault/page.tsx` to resolve `session.metadata.specific_item_id` and `session.metadata.product_id` as primary entitlement truth, preserve `?checkout=success&session_id=...` across `/sign-in`, and claim the exact Checkout Session ID directly on return.
4. **Public Payment Link Retirement**: After verifying live end-to-end `EDGE-SESSION-303` minting (`https://checkout.stripe.com/c/pay/cs_live_*`), deactivate all catalog-matched public `buy.stripe.com` Payment Links on Stripe (`active=false`) while archiving a reversible backup manifest in gitignored `.scratch/deactivated-payment-links-wave-d.json`.

## Deciders
- @richardewing
- Code Architect
- Security Auditor
- QA Auditor

## Status
Accepted

## Consequences
Positive:
- Eliminates cached `buy.stripe.com` bot replays permanently (0 bot-created Stripe Checkout Sessions once public Payment Links are deactivated).
- Displays exact track, guide, skill, and advisory SKU names and descriptions on Stripe Checkout instead of shared generic Payment Link labels.
- Delivers instant `{CHECKOUT_SESSION_ID}` return-to-Vault activation without relying on Stripe list-indexing latency.

Negative/Considerations:
- Checkout redirects now depend on live `STRIPE_SECRET_KEY` availability and Stripe API reachability (`8s` timeout with fail-closed `307` redirect to `/checkout-pending`).
- Public `buy.stripe.com` links cannot be pasted externally without routing through `https://www.richardewing.io/api/buy/<productId>`.
