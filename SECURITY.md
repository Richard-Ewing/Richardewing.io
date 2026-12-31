# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability on `richardewing.io`, any API route, authentication boundary, or checkout flow in this repository, please report it privately rather than opening a public GitHub issue.

- **Contact:** security@richardewing.io (or richard@exogram.ai)
- **Expected response:** Initial acknowledgment within **48 hours**

Please include:
1. The affected URL, route, or file path
2. Clear reproduction steps or proof-of-concept request (using non-destructive test inputs only)
3. Potential impact assessment

## Scope & Architecture Controls

- Production traffic runs isolated on Cloudflare Workers (`workerd`) with edge bot and path shields (`wrangler.jsonc` and `scripts/patch-worker.mjs`).
- Live secrets never live in source control; deterministic pre-push checks (`node .agents/scripts/verify-qa.mjs`) block secret patterns before commit.
- Checkout sessions use ephemeral HMAC-gated server tokens (`ADR-0032`), and database access enforces Supabase Row-Level Security.
- Please do not test denial-of-service floods, credential stuffing, or unauthorized access against other users' data.
