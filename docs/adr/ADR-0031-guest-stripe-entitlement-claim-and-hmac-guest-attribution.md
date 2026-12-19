# ADR-0031: Guest Stripe Entitlement Claim-on-Login and HMAC Guest Attribution

## Context
Guest buyers who pass the ADR-0029 human-gated `/api/buy/*` checkout flow land on Stripe Payment Links without an active Clerk session. Previously, `app/api/webhooks/stripe/route.ts` rejected any `checkout.session.completed` event whose `client_reference_id` did not begin with a `user_<alnum>` Clerk identifier, dropping paid guest checkouts without provisioning Vault access. At the same time, bot traffic replaying cached pre-gate `guest--*` checkout URLs and 18 superseded Stripe Payment Links distorted Stripe checkout attribution telemetry in Pillar 8 of `.agents/scripts/run-cloudflare-report.mjs`.

## Decision
1. **Shared Entitlement Provisioning Engine (`app/lib/stripe-entitlements.ts`)**: Extract `parseCheckoutClientReference`, `getMinimumExpectedCents`, `isPaidOrValidCouponSession`, `resolveUnambiguousProductFromPaymentLink`, and `provisionPaidSessionForClerkUser` into a single server module. Enforce idempotency by recording settled `cs_*` Stripe Checkout Session IDs in Clerk `privateMetadata.claimed_stripe_sessions` (bounded to the 50 most recent sessions), preserve catalog price-floor verification (`Number.POSITIVE_INFINITY` for unknown SKUs), keep `practitioner_certification` in `unlocked_items` without setting `has_yearly_subscription`, and maintain Supabase `user_content_progress` auto-queueing.
2. **Webhook Email Resolution and Claim-on-Login (`app/api/webhooks/stripe/route.ts`, `app/api/vault/claim-purchase/route.ts`, `app/components/client/VaultPurchaseClaimer.tsx`, `app/vault/page.tsx`)**:
   - Update the Stripe webhook to resolve `targetUserId` from a valid `user_*` reference first, and fall back to matching `session.customer_details.email` against Clerk users when the buyer checked out as a guest. If no Clerk account exists yet, return HTTP 200 cleanly and queue the session for claim-on-login.
   - Add a fail-closed `POST /api/vault/claim-purchase` endpoint requiring an authenticated Clerk `currentUser()` and verified Clerk email addresses (`verification.status === 'verified'`). Query Stripe Checkout Sessions by verified email, resolve each eligible session's SKU from `client_reference_id` or an unambiguous `payment_link` match in `PRODUCTS`, and run `provisionPaidSessionForClerkUser`.
   - Mount `<VaultPurchaseClaimer />` in `app/vault/page.tsx` whenever `searchParams.welcome === 'true'` or when a signed-in user has no premium flag and zero `unlocked_items`, triggering a one-shot claim and `router.refresh()` when `claimed > 0`.
3. **HMAC Guest Prefix (`hg--`) and Superseded Link Retirement (`scripts/patch-worker.mjs`, `app/api/buy/[productId]/route.ts`, `app/api/buy/enterprise/[productId]/route.ts`, `.agents/scripts/run-cloudflare-report.mjs`)**:
   - Switch newly issued post-gate guest `client_reference_id` strings from `guest--<source>--<item>` to `hg--<source>--<item>` across both the edge Worker shield and Next.js `/api/buy/*` handlers.
   - Deactivate 18 unreferenced, superseded Stripe Payment Links (14 unused $299 skill links and 4 superseded $29/$69 module links) while preserving 95/95 active catalog parity in `app/lib/products.ts`.
   - Upgrade Pillar 8 of `.agents/scripts/run-cloudflare-report.mjs` into five mutually exclusive checkout attribution buckets: `Paid Checkouts`, `Human Email Cart Drops`, `Verified HMAC Gate Unpaid`, `Cached Legacy Ref Replays`, and `Unshielded Raw-Link Bot Hits`.

## Deciders
- @richardewing
- Code Architect
- Security Auditor
- QA Auditor

## Status
Accepted

## Consequences
Positive:
- Paid guest buyers automatically receive Vault entitlements when their email already matches a Clerk account or immediately on first verified Vault login via `/api/vault/claim-purchase`.
- Idempotent `privateMetadata.claimed_stripe_sessions` tracking blocks duplicate entitlement grants and duplicate team invite code rotation across webhook retries and claim-on-login calls.
- Switching verified human guest redirects to `hg--` and retiring 18 legacy Payment Links separates genuine post-gate human intent from cached `guest--*` bot replays and raw-link bots in daily Stripe telemetry.

Negative/Considerations:
- Guest buyers who check out with one email address and later register in Clerk with a different unlinked email address must add and verify their purchase email in Clerk (or request manual support linking) before `/api/vault/claim-purchase` can match their Stripe session.
- Clerk `privateMetadata.claimed_stripe_sessions` retains the last 50 session IDs per user; an account with more than 50 distinct one-off checkouts could re-evaluate older sessions, though array deduplication on `unlocked_items` and `unlocked_assets` keeps grants safe.
- Stripe `checkout.sessions.list` in `/api/vault/claim-purchase` fetches up to 20 recent sessions per verified email on first Vault load when `welcome=true` or entitlements are empty, adding one bounded Stripe API call only for unclaimed users.
