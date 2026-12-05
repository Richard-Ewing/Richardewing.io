---
name: demand-and-search-intelligence
description: Closed-loop buyer demand, search analytics, AI crawler citation tracking, 30-day practitioner pain harvesting, Semrush MCP keyword/competitor research, internal link-graph auditing, and Stripe revenue attribution. Pairs with seo-architecture to supply live demand telemetry alongside on-page SEO/GEO/AEO formatting.
---

# Sovereign Demand, Search & Citation Intelligence Engine

**Companion Skill**: [`seo-architecture`](file:///d:/Antigravity_RichardEwing.io/.agents/skills/seo-architecture/SKILL.md) (On-Page SEO/GEO/AEO Formatting Rules)  
**Telemetry Script**: [`pull-demand-telemetry.mjs`](file:///d:/Antigravity_RichardEwing.io/.agents/scripts/pull-demand-telemetry.mjs)  
**Canonical 10-Pillar Cloudflare Report**: [`run-cloudflare-report.mjs`](file:///d:/Antigravity_RichardEwing.io/.agents/scripts/run-cloudflare-report.mjs)  
**Discoverability Probe**: [`run-ai-discoverability-study.mjs`](file:///d:/Antigravity_RichardEwing.io/.agents/scripts/run-ai-discoverability-study.mjs)  
**Automated GSC Sitemap Inspector**: [`audit-gsc-sitemap.mjs`](file:///d:/Antigravity_RichardEwing.io/.agents/scripts/audit-gsc-sitemap.mjs)  

On-page SEO checklists only govern formatting. This skill governs **the other half of the system**: discovering what Chief Financial Officers (CFOs), Chief Operating Officers (COOs), VPs of Operations, Directors of Finance, Customer Support Managers, and Engineering Managers are actually searching for, complaining about after hours, clicking on, and paying to fix.

---

## 1. The 5-Pipe Live Demand & Attribution Stack

Always prioritize empirical demand signals in this exact order before proposing new essays, `/answers/*` spokes, diagnostic calculators, or title rewrites:

### Pipe 1: First-Party Search Console & Index Telemetry (Google + Bing)
- **Execution**: Run `node .agents/scripts/pull-demand-telemetry.mjs` (uses `GOOGLE_SERVICE_ACCOUNT_JSON` via `googleapis` and optional `BING_WEBMASTER_API_KEY`).
- **Three High-Payoff Targets**:
  1. **Striking-Distance Queries (Positions 4 to 15)**: Queries already earning real Google/Bing impressions on Page 1/Page 2 where a sharper H1, 35-word HWS-AEO Citation Snap, or internal feeder link moves the page into Top-3 organic and AI Overview citations.
  2. **Snippet Surgery Candidates (Impressions >= 50, CTR < 2.0%)**: Proof that buyers are searching the exact phrase, seeing `richardewing.io`, and skipping our snippet. Rewrite `metadata.title` (45 to 60 chars rendered) and `metadata.description` (130 to 155 chars, active voice) per `seo-architecture`.
  3. **Bing Index & IndexNow Signals**: Because ChatGPT Search relies heavily on Bing's index, treat Bing Webmaster queries and `bing_cited_pages.csv` as direct retrieval proxies for ChatGPT Search.
  4. **GSC 3-Day Lag & 0%-Loss Page-Regex Pairing**: Always probe the true latest GSC `maxDate` (typically `today - 3 days`) before calculating matched 28d vs prev-28d deltas so a 25-day window is never compared against 28 days. Always pair `query`-dimension RE2 regexes (`question_intent`, `pain_cost_failure`, `ultra_long_tail_8plus_words`) with `page`-dimension RE2 route-family regexes (`^https://.../glossary/`, `/answers/`, `/tools/`, `/use-cases/`) so Google query anonymization never hides zero-click commercial routes.
- **Hands-Free GSC Sitemap Audit & Browser Validation (Zero User Copy-Paste)**:
  1. **API-First Sitemap Inspection**: Never ask the user to export or paste sitemap indexing lists. Run `node .agents/scripts/audit-gsc-sitemap.mjs --site richardewing.io --limit 150 --resume` (or `--prefix /careers/` for a targeted cluster, or `--all --resume` capped safely at **1,950** URLs/day below Google's **2,000**/day `urlInspection.index.inspect` quota). The script uses `GOOGLE_SERVICE_ACCOUNT_JSON` with `webmasters.readonly` scope and saves atomic checkpoints to gitignored `.scratch/gsc-sitemap-audit/`.
  2. **Browser Agent for Web-Only GSC Actions**: Because Google exposes no API for non-sitemap Page Indexing buckets (**404**, redirects, robots blocks, alternate canonicals) or for clicking **Validate Fix** / **Request Indexing**, delegate those steps directly to the `browser` subagent (`Model: "flash"`) at `https://search.google.com/search-console` (pausing once for Google login if unauthenticated).
  3. **Strict Validation Gate (Prevent False Failures)**: Only click **Validate Fix** AFTER a live Cloudflare deploy passes HTTP edge verification AND only on buckets where every affected URL is genuinely resolved (e.g., `Crawled - currently not indexed` after content/bloat fixes, or `Other 4xx` after fixing broken embeds). NEVER click **Validate Fix** on buckets containing intentional exclusions: retired `410` slugs, intentional `noindex` auth/workspace/checkout routes (`/workspace`, `/api/buy/*`), private `robots.txt` paths, parameterized canonical alternates (`?source=`, `?from=`), or permanent `301`/`308` consolidation redirects.

### Pipe 2: Market Keyword, CPC & Competitor Gap Intelligence (`semrush_mcp`)
- **Connected MCP**: `semrush_mcp` (`keyword_research`, `organic_research`, `competitors_research`, `backlinks_research`, `traffic_overview`, `site_audit`).
- **Canonical MCP Workflow**:
  1. Call the discovery tool (`keyword_research`, `organic_research`, or `competitors_research`).
  2. Call `get_report_schema` for the returned report identifier (`phrase_this`, `phrase_related`, `phrase_questions`, `phrase_organic`, `domain_domains`, `resource_organic`).
  3. Warn the user before the first `execute_report` call that Semrush MCP queries consume API units, request only needed fields, and start with a tight 30 to 50 row exploratory limit.
- **CPC as an Executive Budget Signal**: Weight keywords by buyer urgency rather than raw search volume. A 60-volume query where B2B vendors bid `$35+` CPC ("AI software CapEx vs OpEx audit", "enterprise LLM guardrails") beats a 20,000-volume student definition query every time.
- **API Unit & Fallback Discipline**: If `semrush_mcp` returns `no_api_units` (`https://www.semrush.com/mcp-access`) or auth unavailability, stop that MCP branch immediately without retrying, state concisely that Semrush API units are depleted, and execute Pipes 1, 3, 4, and 5 cleanly without guessing Semrush metrics.

### Pipe 3: Pre-Search 30-Day Practitioner Pain Harvester (`last30days` Protocol)
- **Why It Matters**: Traditional SEO indexes lag real-world operational failures by 60 to 90 days. Practitioners complain on Hacker News, Reddit (`r/CTO`, `r/ExperiencedDevs`, `r/SaaS`, `r/FinOps`), and X weeks before search volume registers.
- **Execution**: `node .agents/scripts/pull-demand-telemetry.mjs` automatically harvests trailing 30-day high-engagement threads across our 5 executive pain clusters (AI Token OpEx & Margin Collapse, Vibe Coding & Synthetic Tech Debt, CFO AI Pilot Cuts & ROAI, Shadow Delegation & MCP Security, and Technical Insolvency).
- **Category Coining Rule**: When multiple high-upvote threads describe the same unnamed operational failure (e.g. an AI support agent issuing unauthorized customer refunds or a vibe-coded MVP failing SOC2 review), coin a sharp non-technical concept, publish the 35-word Citation Snap, and wire an interactive diagnostic calculator before competitors notice the keyword.

### Pipe 4: Real Edge HTML & AI Citation Crawler Telemetry (Cloudflare + Live Grounding)
- **Cloudflare GraphQL Analytics (`CLOUDFLARE_WAF_API_TOKEN` or `CLOUDFLARE_API_TOKEN`, Zone `26b036cd0321b744617c0cc041c0f225`)**:
  - Store Zone-scoped WAF/Analytics tokens in `.env.local` as `CLOUDFLARE_WAF_API_TOKEN` (never `CLOUDFLARE_API_TOKEN`) so Wrangler CLI continues using its Workers OAuth session during `npx wrangler deploy`.
  - Filter strictly to `edgeResponseContentTypeName: "html"` (`text/html`) to avoid inflating counts with JS/CSS chunks.
  - Segment crawls by AI Retrieval User-Agents (`PerplexityBot`, `Perplexity-User`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`) vs. Search Crawlers (`Googlebot`, `Bingbot`).
- **Cloudflare Free-Tier WAF Architecture ("Citations YES, Scraping NO")**:
  - Free `Bot Fight Mode` (`fight_mode: true`) runs after Custom WAF rules and cannot be skipped on Free plans. Keep `fight_mode: false` only when paired with the 3-rule Custom WAF chain + Edge Rate Limiting (`80 req / 10s` on `/api/*` and auth routes) + `min_tls_version: "1.2"`:
    1. **Rule 1 (`Block Scrapers`, `Block`)**: Hard-block `.env`, `/.git`, `/.aws`, `wrangler.toml`, `.php`, `.sql`, `.key`, `../` traversal, and scanner UAs (`sqlmap`, `nikto`, `nuclei`, `l9scan`). Always audit `public/` file extensions first so downloadable `.zip` kits in `/downloads/` and `/assets/` are exempted.
    2. **Rule 2 (`AI Crawl Control`, `Block`)**: Block all foundation-model training UAs (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `meta-externalagent`, `Bytespider`, `CCBot`, `Amazonbot`, `cohere-ai`, `Diffbot`) and spoofed `PerplexityBot` requests outside Perplexity's official CIDR ranges.
    3. **Rule 3 (`Smart Bot Fight`, `Managed Challenge`)**: Challenge cloud/VPS scraper ASNs, `HTTP/1.0`, empty UAs, and headless/CLI libraries (`HeadlessChrome`, `Playwright`, `python-requests`, `curl/`), exempting `cf.client.bot`, verified Perplexity CIDRs, read-only (`GET`/`HEAD`) live citation bots (`OAI-SearchBot`, `Claude-SearchBot`, `DuckAssistBot`), and API/MCP subdomains (`api.exogram.ai`, `/mcp`, `/api/`).
  - **Anti-Bypass Invariant**: Never place a User-Agent `Skip` rule above Rule 1 (`Block Scrapers`), or attackers spoofing `Googlebot`/`Claude-SearchBot` can bypass `.env` blocks.
  - **Programmatic `/ads.txt` & Ad Crawler 4-Layer Edge Clearance Invariant**: Whenever enabling or updating programmatic ad verification (`/ads.txt`) or Google ad crawlers (`Mediapartners-Google`, `AdsBot-Google`, `AdsBot-Google-Mobile`), synchronize exemptions atomically across all four edge layers while keeping Rules #1 (`Block Scrapers`) and #2 (`AI Crawl Control`) intact: (1) Cloudflare Custom WAF Rule #3 (`Smart Bot Fight` in ruleset `840ef76cd920491fb66d79f4ba2e3c76`), (2) `middleware.ts` (`CITATION_BOT_REGEX` and `isBlockedTrainingOrBulkScraper`), (3) `scripts/patch-worker.mjs` (`__rwIsDirectiveFile` and `__rwCitationBots` inside `.open-next/worker.js`), and (4) `app/robots.ts`.
- **Live Answer-Engine Citation Verification**:
  - Run `node .agents/scripts/run-ai-discoverability-study.mjs --live` to execute live grounded search queries via Gemini Search Grounding (`@google/genai` `googleSearch` tool) and measure Retrieval Rate, Explicit Domain Citation Rate, and Coiner Attribution Rate with 95% Wilson score confidence intervals.

### Pipe 5: Post-Click Behavioral & Revenue Attribution (PostHog + Supabase + Stripe)
- **Connected MCPs**: `stripe_stripe` (`Exogram AI LLC` `acct_1TxBWCGl91vB8itR` + `richardewing.io` Stripe ledger via `/api/admin/revenue`), `supabase-mcp-server` (`diagnostic_results`, `leads`), and PostHog (`@posthog/mcp-server`).
- **Attribution Chain**: Every content and SEO recommendation must evaluate full-funnel yield:
  `Search Query / AI Citation -> Landing Route -> Calculator Completion (/reality-check, /tools/pdi, /tools/aueb) -> Scorecard Checkout Drawer ($29 Kit / $79 Playbook System / $450 Live Session / $2,500-$7,500 Sprint) OR /schedule?source=<slug> Booking`.

---

## 2. Structural Link-Graph & GEO Citability Audit (`claude-seo` Distilled Mechanics)

Whenever auditing site architecture or launching a new hub/spoke cluster:
1. **Zero Orphan Money or Spoke Routes**: Run the link-graph scanner inside `pull-demand-telemetry.mjs` to detect any route in `app/**/page.tsx` with zero incoming internal `<Link href="...">` references. High-value commercial routes and flagship diagnostics must stay within Click Depth `<= 2`.
2. **HWS-AEO v3.0 Citability Check**:
   - Verify the first 100 words contain the 4-part extractable definition (Entity Name, Category, Operational/Financial Mechanism, Executive Consequence) matching `itemProp="description"` and JSON-LD verbatim.
   - **Strict Anti-Slop Filter**: Reject all generic SEO listicle templates. Immediately follow the 35-word factual citation snap with blunt, non-technical operational reality naming real titles (CEO, CFO, COO, Engineering Manager, Customer Support Manager) and zero banned AI buzzwords.

---

## 3. Mandatory Operator Instincts Reporting Format

Every demand, SEO, or analytics report presented to Richard must open with the 5-point **Operator Instincts** readout before showing any metric tables:
1. **Signal vs. Noise Filter**: Real human HTML reads and verified AI retrieval bots separated from junk scrapers.
2. **The Behavioral Read**: What specific operational pain brought executives to these pages this week.
3. **The Revenue Bottleneck**: Where visitors stall between reading, running a diagnostic, opening `<ScorecardCheckoutDrawer />`, or booking on `/schedule`.
4. **Striking-Distance & Category Moves**: Top 2 snippet-surgery wins (Pos 4 to 15) and 1 emerging 30-day pain topic to capture.
5. **Recommended Next Move**: The single highest-return engineering or editorial action to ship next.

Whenever running the canonical 10-pillar Cloudflare report (`node .agents/scripts/run-cloudflare-report.mjs`), include all 21-endpoint edge cache health checks, separate 60-minute, 24-hour, and billing-cycle Worker errors, and always conclude with the live 7-probe `CPU Shield Verification` table plus the 4-part unprompted Operator Readout (`a) Needs Attention`, `b) Needs Action`, `c) Really Pay Close Attention To`, and `d) Intuitions, Ideas & What You Missed`) formatted as vertical 2-column tables without waiting to be asked.
