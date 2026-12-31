# ADR-0034: Verified Publication Corpus, Ecosystem Flywheel Router, and Vault Crawl Containment

## Context
An end-to-end empirical audit of `richardewing.io` against live external publisher feeds (CIO.com, Built In, Beehiiv, Mind the Product, and HackerNoon) plus December 2026 Google Search Console telemetry exposed five structural leaks:
- `app/lib/research-corpus.ts` contained **19** dead 404 external URLs (including three in the top seven cards), **13** duplicate URLs, two misattributed internal/sister URLs, seven outdated pre-edit Built In titles/dates, and **5** missing live Beehiiv issues (three stranded inside unused `app/lib/research-corpus-auto.ts`).
- `app/articles/[slug]/page.tsx` checked only `article.legacyUrl` instead of `article.externalUrl || article.legacyUrl`, hiding outbound press buttons on **11** live pages, while **3** live `/articles/[slug]` routes had empty bodies and lacked `<ScorecardCheckoutDrawer />` and `<CiteThisPage />`.
- Publisher recap routes (`/articles/recap/built-in`, `/articles/recap/cio-com`, `/articles/recap/hackernoon`) and `/newsletter` rendered stale hardcoded arrays (including 2024 dates and non-matching article titles) instead of reading dynamically from the verified corpus.
- `/research`, `/research/publications`, and `/articles` all rendered identical `<ResearchExplorer />` grids, splitting search authority while leaving executive hubs (`/for-coos`, `/for-general-counsels`, `/workshops`, `/ai-workplace-leadership`) and YouTube (`@RichardEwingAI`) under-linked.
- Out of **1,269** sitemap URLs inspected in GSC (December 21, 2026), **335** were unindexed, with **197** (**58.8%**) concentrated inside gated individual `/vault/curriculum/tracks/*` module pages.

## Decision
1. **Single Verified Publication Corpus**: Deduplicate and purge all dead 404 and misattributed URLs from `app/lib/research-corpus.ts`, ingest the **5** missing live Beehiiv editions, synchronize exact live headlines and publish dates across all **17** Built In and **11** CIO.com articles, attach internal `companionHref` pointers to on-site teardowns, and export `VERIFIED_PUBLICATION_COUNT` (**143** verified external publications). Add `Career Economics` to `components/research/research-explorer.tsx`.
2. **Dynamic Publisher Recaps & Article Template Repair**: Rebuild `/articles/recap/built-in`, `/articles/recap/cio-com`, `/articles/recap/hackernoon`, and `/newsletter` directly on top of `RESEARCH_CORPUS`. Fix `app/articles/[slug]/page.tsx` to render `externalUrl || legacyUrl`, consolidate two thin duplicate `/articles/[slug]` routes via `ARTICLE_SLUG_REDIRECTS`, and publish full on-site teardowns for `salesforce-sap-workflow-agents`, `audited-award-winning-ai-project-cloud-bill` (CIO.com Oct 8, 2026), and `is-anything-standing-between-your-ai-agent-and-your-database` (Built In Nov 11, 2026).
3. **Topic-Matched Ecosystem Flywheel Router**: Introduce `components/EcosystemNextStep.tsx` mounted on every `/blog/[slug]`, `/articles/[slug]`, and publisher recap route to route readers deterministically by topic to the matching free diagnostic calculator, `exogram.ai`, `careerwin.ai/teardown`, `youtube.com/@RichardEwingAI`, and `/schedule?source=...`. Register all missing `?source=` tags in `components/schedule/schedule-diagnostic-banner.tsx`.
4. **Hub De-Cannibalization, Schema Alignment & Vault Crawl Containment**: Assign distinct search intents to `/research` (5-step pipeline & role entryways), `/research/publications` (full searchable press ledger), and `/articles` (canonical frameworks & publisher archives). Elevate `/for-coos`, `/for-general-counsels`, `/for-boards`, `/ai-workplace-leadership`, `/workshops`, and `@RichardEwingAI` in `components/site-shell.tsx` and global `personSchema.sameAs` (`app/lib/schemas.ts`). Set `robots: { index: false, follow: true }` on gated individual `/vault/curriculum/tracks/[...slug]` pages and remove bulk gated lesson URLs from `app/sitemap.ts` while keeping public vault hubs indexed.
5. **Deterministic QA & Weekly Sync Enforcement**: Add Rule 5B (zero duplicate URLs/IDs, zero internal/ephemeral URLs in `RESEARCH_CORPUS`) to `.agents/scripts/verify-qa.mjs` and ship `scripts/sync-external-publications.mjs` for live publisher drift auditing.

## Deciders
@richardewing, Code Architect, SEO Architect, Lived Experience Writer, QA Auditor

## Status
Accepted

## Consequences
Positive:
- Eliminates all **19** dead external 404 cards and **13** duplicate entries from primary research hubs while adding all **5** missing live Beehiiv issues and current December 2026 Built In dates.
- Closes every major internal conversion loop connecting external press, on-site teardowns, calculators, `exogram.ai`, `careerwin.ai`, `@RichardEwingAI` YouTube, and `/schedule?source=...`.
- Removes **300+** gated lesson stubs from `sitemap.xml` so Google crawl budget focuses on high-converting advisory, teardown, comparison, and diagnostic routes.
- Prevents future publication drift via deterministic QA checks in `verify-qa.mjs` and `scripts/sync-external-publications.mjs`.

Negative/Considerations:
- Displayed verified external press count drops honestly from legacy `"174+"` (which included duplicates and 404s) to `143` verified live external works (paired with `125+` on-site essays); frozen homepage `app/page.tsx` remains untouched per `verify-first-person-advice.mjs` guard until explicitly unfrozen.
- Individual gated curriculum lesson URLs will de-index over subsequent Google recrawls while `/vault/curriculum/tracks` and `/vault/blueprints` remain the primary public indexed curriculum entry points.
