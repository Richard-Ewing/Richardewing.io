# ADR-0030: Hybrid Gemini 4 Hydrogen and Neon Routing, Anonymous LLM Perimeter Caps, and Living Benchmark Refresh

## Context
As of December 13, 2026, all live Gemini API routes on `richardewing.io` ran on `gemini-3.8-flash` whose introductory Paid Tier pricing ($0.75 per 1M input / $3.75 per 1M output) expires on December 31, 2026 and doubles on January 1, 2027 to $1.50 / $7.50 per 1M tokens -- matching permanent `gemini-4-hydrogen` rates while lacking Gemini 4 implicit 95% prefix caching and reduced hallucination rates. Meanwhile, trailing 30-day Cloudflare telemetry confirmed 3 live anonymous LLM calls against 73,812 WAF threats, exposing an unthrottled abuse surface on `app/api/audit/route.ts`, `app/api/audit/session/route.ts`, and `app/api/scoring/route.ts`. In addition, `.agents/scripts/run-ai-discoverability-study.mjs` still invoked deprecated `gemini-2.5-flash`, and `app/lib/llm-benchmark-data.ts` listed stale October 2026 Gemini 3 pricing.

## Decision
1. Centralize Gemini 4 model constants and key presence checks inside `app/lib/gemini.ts`: `GEMINI_MODEL` (`gemini-4-hydrogen`), `GEMINI_ROADMAP_MODEL` (`gemini-4-neon`), `GEMINI_LITE_MODEL` (`gemini-3.5-flash-lite`), and `GEMINI_TTS_MODEL` (`gemini-3.8-flash-lite-tts`).
2. Route paid subscriber interactive turns (Phases 1 to 4 of `app/api/ai-advisor/chat/route.ts`) and free-tier `app/api/tools/aueb/save/route.ts` to `gemini-4-hydrogen` (`thinking_level: 'medium'`), while routing flagship executive deliverables (Phase 5 of `app/api/ai-advisor/chat/route.ts`, `app/api/ai-advisor/generate-plan/route.ts`, paid `app/api/tools/aueb/save/route.ts`, and offline `scripts/generate-curriculum.ts`) to `gemini-4-neon`.
3. Pin explicit `thinking_level` values (`'low'` or `'medium'`) on every latency-sensitive route so Gemini 4's default `'high'` thinking mode does not silently multiply billed output tokens.
4. Enforce bounded `cf-connecting-ip` sliding-window HTTP 429 rate limits and raw payload byte caps directly inside `app/api/audit/route.ts`, `app/api/audit/session/route.ts`, and `app/api/scoring/route.ts`, and permanently enforce Class 5B mechanical verification across all anonymous LLM endpoints inside `.agents/scripts/run-security-ledger-audit.mjs`.
5. Route `app/api/expand/route.ts` to `gemini-3.5-flash-lite` and split voice reasoning (`gemini-4-hydrogen` at `'low'`) from dedicated voice synthesis (`gemini-3.8-flash-lite-tts` Interactions API with `gemini-3.8-flash-tts` fallback) inside `app/api/voice/chat/route.ts` and `app/api/voice/session/route.ts`.
6. Replace deprecated `gemini-2.5-flash` inside `.agents/scripts/run-ai-discoverability-study.mjs` with `gemini-4-hydrogen` Google Search grounding, align `.agents/scripts/run-prompt-evals.mjs` to `gemini-4-hydrogen`, and update `app/lib/llm-benchmark-data.ts`, `app/benchmark/llm-cost-and-margin-index/page.tsx`, `app/tools/agent-router/content.tsx`, `app/tools/slm-vs-api/content.tsx`, and `app/tools/slm-break-even/content.tsx` with verified December 2026 Gemini 4 rates.

## Deciders
@richardewing, Code Architect, Security Auditor, SEO Architect, QA Auditor

## Status
Accepted

## Consequences
Positive:
- Eliminates the January 1, 2027 `gemini-3.8-flash` promo cliff with zero per-token price penalty on `gemini-4-hydrogen` while upgrading factual accuracy and implicit 95% prefix caching.
- Closes an uncapped $135 to $420 automated bot-flood exposure across anonymous diagnostic APIs via `cf-connecting-ip` HTTP 429 rate limits and strict payload caps enforced in `.agents/scripts/run-security-ledger-audit.mjs`.
- Removes deprecated `gemini-2.5-flash` from live discoverability probes and refreshes public FinOps benchmarks and `/llms-full.txt` to capture December 2026 Gemini 4 pricing search demand.
- Keeps all pure TypeScript deterministic calculators at $0.00 marginal token cost and protects the 1.00M ms/day Cloudflare Workers CPU budget.

Negative/Considerations:
- `gemini-4-neon` is billed on Paid Tier only ($3.00 input / $15.00 output per 1M tokens) and requires active billing credentials on Cloudflare Worker secrets (`GOOGLE_API_KEY` or `GEMINI_API_KEY`).
- In-memory IP rate-limit maps reset on Worker isolate recycling; if sustained distributed bot traffic targets anonymous LLM routes, migrate limits to Cloudflare WAF Rate Limiting rules or KV/Durable Objects.
