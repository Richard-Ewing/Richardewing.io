# ADR-0033: Zero-Friction Digital Fulfillment, 1-Click POST Checkout, and Signed Edge Downloads

## Context
Following ADR-0032 (ephemeral HMAC-gated Stripe Checkout Sessions and retirement of public catalog `buy.stripe.com` Payment Links), live funnel inspection exposed three remaining friction walls on low-ticket `$29` and `$79` digital products (`premium_guide_29`, `premium_guide_79`, and guide/skill packs):
1. Clicking a `$29` buy button opened a blank tab displaying an intermediate `GATE-200` verification screen (`Continue to Secure Stripe Checkout ->`), forcing real human buyers to click twice before reaching Stripe Checkout.
2. Guest buyers completing a `$29` or `$79` checkout were redirected to `/vault?checkout=success...`, which immediately redirected unauthenticated buyers into Clerk `/sign-in` before they could download the files they just paid for, while the Stripe webhook logged `"Queued for claim-on-login"` without sending an automated delivery email.
3. Static files under `public/downloads/*` were served directly by Cloudflare Workers Static Assets without signed purchase verification, while `/toolkit-success` had no server-side order verification.

## Decision
1. **1-Click Trusted Human `POST` Checkout**:
   - Extend `/api/buy/[productId]` and `/api/buy/enterprise/[productId]` (both Next.js route handlers and the Cloudflare edge wrapper in `scripts/patch-worker.mjs`) to accept same-origin `POST` requests carrying a trusted DOM interaction proof (`humanProof`), minting the ephemeral Stripe Checkout Session (`cs_live_*`) immediately and returning JSON `{ ok: true, url, sessionId }` (`EDGE-POST-JSON-200`) or `303` redirect.
   - Upgrade `BuyRedirectButton` and `CheckoutButton` to issue trusted `POST` requests and navigate directly in-tab to Stripe Checkout (eliminating popup blockers and the double-click `GATE-200` screen), while keeping `GET`/`HEAD` requests 100% shielded by `STUB-200` and `GATE-200` for crawlers and plain links.
2. **Zero-Login Instant Fulfillment + Automated Resend Delivery**:
   - Route digital kit, guide, and skill checkouts directly to `/toolkit-success?checkout=success&product_id=...&session_id={CHECKOUT_SESSION_ID}`.
   - Verify `session_id` directly against the Stripe API on `/toolkit-success` (or verify a signed `?dl=` token, `rw_dl_pass` `HttpOnly` cookie, or Clerk entitlement), mint a 30-day HMAC-SHA256 download token (`app/lib/download-token.ts`), and deliver immediate `.zip`, `.xlsx`, `.csv`, `.md`, and `/workspace` access with zero mandatory Clerk login.
   - Update `app/api/webhooks/stripe/route.ts` to send an automated Resend fulfillment email containing the 30-day signed `/toolkit-success?dl=...` and direct `.zip` links on `checkout.session.completed` for both guest and authenticated buyers.
3. **Edge-Enforced Signed `/downloads/*` Shield**:
   - Configure `"run_worker_first": ["/downloads/*"]` in `wrangler.jsonc` and enforce HMAC-SHA256 verification inside `scripts/patch-worker.mjs`, allowing the 3 explicit public lead-magnet files (`deterministic-control-layer-board.pdf`, `agentic-drift-matrix.xlsx`, `ai-unit-economics-audit.xlsx`) unconditionally while requiring a valid `?dl=` token or `rw_dl_pass` cookie (`VERIFIED-200`) for paid downloads (`BLOCKED-403` otherwise).
4. **High-Traffic `$29` Placements & Legacy Link Retirement**:
   - Surface a compact above-calendar `$29` / `$79` instant-ZIP bar on `/schedule` and replace the 2-hop `/toolkit` CTA in `ArticleUpsell.tsx` with a 1-click `$29` checkout button.
   - Deactivate the remaining 8 orphaned non-catalog `richardewing.io` Payment Links while preserving active Exogram and CareerWin links.

## Deciders
- @richardewing
- Code Architect
- Security Auditor
- QA Auditor

## Status
Accepted

## Consequences
Positive:
- Real buyers move from any `$29` or `$79` CTA straight to Stripe Checkout (Apple Pay, Google Pay, Link) in 1 click without losing bot/crawler protection.
- Guest buyers receive instant file downloads on `/toolkit-success` plus a 30-day signed link in their inbox without hitting a Clerk sign-in wall.
- Paid `.zip` and spreadsheet archives under `/downloads/*` are cryptographically gated at the Cloudflare Worker edge with zero Next.js cold-start overhead.

Negative/Considerations:
- Paid `/downloads/*` traffic now executes the lightweight edge HMAC check (~1ms CPU) via `run_worker_first: ["/downloads/*"]` instead of raw Static Assets bypass.
- Authenticated Vault and AI Integration buyers rely on `ToolkitPassActivator` setting the `rw_dl_pass` cookie (plus explicit `?dl=` query links on download pages) to download protected archives directly.
