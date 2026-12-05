#!/usr/bin/env node
/**
 * Automated Google Search Console Sitemap URL Inspection Audit
 * Uses Google Search Console URL Inspection API (`urlInspection.index:inspect`)
 * with existing service account credentials from `.env.local` / `.env.production.local`
 * or `GOOGLE_SERVICE_ACCOUNT_JSON` env var.
 *
 * Quota & resilience guardrails:
 *   - Google Search Console allows 2,000 inspections/day and 600 QPM per property.
 *   - Rolling 24h daily cap (`HARD_DAILY_CAP = 1950`) accounts for prior same-day
 *     inspections recorded in the site checkpoint before slicing the run queue.
 *   - Consecutive HTTP 429 circuit breaker stops workers after 5 sustained rate-limit
 *     failures and flushes progress atomically before exiting with code 1.
 *   - Site checkpoints under `.scratch/gsc-sitemap-audit/` are written atomically
 *     (`*.tmp` -> rename) and kept independent of optional `--out` report exports.
 *
 * Examples:
 *   node .agents/scripts/audit-gsc-sitemap.mjs --limit 25
 *   node .agents/scripts/audit-gsc-sitemap.mjs --prefix /careers/ --limit 50
 *   node .agents/scripts/audit-gsc-sitemap.mjs --all --resume
 *   node .agents/scripts/audit-gsc-sitemap.mjs --url https://www.richardewing.io/careers/rag-systems-architect
 */

import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

const SITE_PRESETS = {
  'richardewing.io': {
    property: 'sc-domain:richardewing.io',
    fallbackProperties: ['https://www.richardewing.io/'],
    sitemapUrl: 'https://www.richardewing.io/sitemap.xml',
  },
  'careerwin.ai': {
    property: 'https://careerwin.ai/',
    fallbackProperties: ['sc-domain:careerwin.ai'],
    sitemapUrl: 'https://careerwin.ai/sitemap.xml',
  },
  'exogram.ai': {
    property: 'sc-domain:exogram.ai',
    fallbackProperties: ['https://exogram.ai/'],
    sitemapUrl: 'https://exogram.ai/sitemap.xml',
  },
};

const HARD_DAILY_CAP = 1950;
const MAX_SITEMAP_DEPTH = 3;
const CIRCUIT_BREAKER_429_LIMIT = 5;
const INSPECT_ENDPOINT = 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function writeJsonAtomic(targetPath, data) {
  const dir = path.dirname(targetPath);
  fs.mkdirSync(dir, { recursive: true });
  const tmpPath = `${targetPath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmpPath, targetPath);
}

function decodeXmlText(raw) {
  let text = String(raw || '').trim();
  const cdataMatch = text.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  if (cdataMatch) {
    text = cdataMatch[1].trim();
  }
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function parseArgs(argv) {
  const opts = {
    site: 'richardewing.io',
    siteExplicit: false,
    property: null,
    sitemapUrl: null,
    prefix: null,
    urls: [],
    limit: 150,
    all: false,
    resume: false,
    staleHours: 24,
    concurrency: 4,
    json: false,
    out: null,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') opts.help = true;
    else if (arg === '--all') opts.all = true;
    else if (arg === '--resume') opts.resume = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--site' && argv[i + 1]) {
      opts.site = argv[++i].trim().toLowerCase();
      opts.siteExplicit = true;
    } else if (arg === '--property' && argv[i + 1]) opts.property = argv[++i].trim();
    else if (arg === '--sitemap' && argv[i + 1]) opts.sitemapUrl = argv[++i].trim();
    else if (arg === '--prefix' && argv[i + 1]) opts.prefix = argv[++i].trim();
    else if (arg === '--url' && argv[i + 1]) opts.urls.push(argv[++i].trim());
    else if (arg === '--out' && argv[i + 1]) opts.out = argv[++i].trim();
    else if (arg === '--limit' && argv[i + 1]) {
      const n = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(n) && n > 0) opts.limit = n;
    } else if (arg === '--stale-hours' && argv[i + 1]) {
      const n = Number.parseFloat(argv[++i]);
      if (Number.isFinite(n) && n >= 0) opts.staleHours = n;
    } else if (arg === '--concurrency' && argv[i + 1]) {
      const n = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(n) && n >= 1) opts.concurrency = Math.min(6, n);
    }
  }

  if (opts.all) {
    opts.limit = HARD_DAILY_CAP;
  } else {
    opts.limit = Math.min(opts.limit, HARD_DAILY_CAP);
  }

  return opts;
}

function loadRepoEnv() {
  const merged = {};
  for (const rel of ['.env.production.local', '.env.local']) {
    const fullPath = path.join(rootDir, rel);
    if (!fs.existsSync(fullPath)) continue;
    try {
      Object.assign(merged, dotenv.parse(fs.readFileSync(fullPath, 'utf8')));
    } catch {
      // Ignore unreadable optional env file
    }
  }
  return merged;
}

function parseServiceAccountJson(raw) {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.client_email && parsed.private_key) {
      return {
        client_email: String(parsed.client_email).trim(),
        private_key: String(parsed.private_key).replace(/\\+n/g, '\n'),
      };
    }
  } catch {
    // Fall through to multiline .env-escaped JSON parser
  }

  const lines = raw.split('\n');
  const result = {};
  let currentKey = null;
  let currentValueLines = [];
  for (let line of lines) {
    line = line.trim();
    if (line === '{' || line === '}') continue;
    const keyMatch = line.match(/^\\?"([a-zA-Z0-9_-]+)\\?"\s*:\s*(.*)$/);
    if (keyMatch) {
      if (currentKey) result[currentKey] = currentValueLines.join('\n');
      currentKey = keyMatch[1];
      let valPart = keyMatch[2].trim();
      if (valPart.endsWith(',')) valPart = valPart.slice(0, -1).trim();
      valPart = valPart.replace(/^\\?"/, '').replace(/\\?"$/, '');
      currentValueLines = [valPart];
    } else if (currentKey) {
      let cleanedLine = line;
      if (cleanedLine.endsWith(',')) cleanedLine = cleanedLine.slice(0, -1).trim();
      cleanedLine = cleanedLine.replace(/^\\?"/, '').replace(/\\?"$/, '');
      currentValueLines.push(cleanedLine);
    }
  }
  if (currentKey) result[currentKey] = currentValueLines.join('\n');
  if (result.private_key) {
    result.private_key = result.private_key.replace(/\\+n/g, '\n').replace(/\\+/g, '');
  }
  if (!result.client_email || !result.private_key) return null;
  return {
    client_email: String(result.client_email).trim(),
    private_key: String(result.private_key),
  };
}

async function mintAccessToken(sa) {
  const nowSec = Math.floor(Date.now() / 1000);
  const b64u = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const unsignedJwt = `${b64u({ alg: 'RS256', typ: 'JWT' })}.${b64u({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: nowSec,
    exp: nowSec + 3600,
  })}`;

  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsignedJwt);
  const assertion = `${unsignedJwt}.${signer.sign(sa.private_key, 'base64url')}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }).toString(),
    signal: AbortSignal.timeout(12000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) {
    throw new Error(
      `Google OAuth token exchange failed (${res.status}): ${data.error_description || data.error || 'non-JSON or empty response'}`
    );
  }
  return data.access_token;
}

async function fetchSitemapUrls(sitemapUrl, visited = new Set(), depth = 0) {
  if (depth > MAX_SITEMAP_DEPTH) {
    throw new Error(`Exceeded maximum sitemap index recursion depth (${MAX_SITEMAP_DEPTH}) at ${sitemapUrl}`);
  }
  if (visited.has(sitemapUrl)) {
    return [];
  }
  visited.add(sitemapUrl);

  const res = await fetch(sitemapUrl, {
    headers: { 'User-Agent': 'RichardEwing-GSC-Sitemap-Auditor/1.0' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap ${sitemapUrl} (HTTP ${res.status})`);
  }
  const xml = await res.text();
  const rawLocs = [...xml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)]
    .map((m) => decodeXmlText(m[1]))
    .filter((u) => /^https?:\/\//i.test(u));

  if (/<sitemapindex\b/i.test(xml)) {
    const all = [];
    for (const childUrl of rawLocs) {
      const childUrls = await fetchSitemapUrls(childUrl, visited, depth + 1);
      all.push(...childUrls);
    }
    return Array.from(new Set(all));
  }
  return Array.from(new Set(rawLocs));
}

async function inspectUrlWithRetry(accessToken, siteUrl, inspectionUrl, maxAttempts = 3) {
  let attempt = 0;
  while (attempt < maxAttempts) {
    attempt++;
    try {
      const res = await fetch(INSPECT_ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inspectionUrl,
          siteUrl,
          languageCode: 'en-US',
        }),
        signal: AbortSignal.timeout(15000),
      });

      const payload = await res.json().catch(() => ({}));
      if (res.status === 429 || res.status >= 500) {
        if (attempt < maxAttempts) {
          await sleep(1000 * Math.pow(2, attempt));
          continue;
        }
        return {
          url: inspectionUrl,
          inspectedAt: new Date().toISOString(),
          httpError: res.status,
          errorMessage: payload?.error?.message || `HTTP ${res.status}`,
          verdict: 'API_ERROR',
          coverageState: `API Error (${res.status})`,
        };
      }

      if (!res.ok) {
        return {
          url: inspectionUrl,
          inspectedAt: new Date().toISOString(),
          httpError: res.status,
          errorMessage: payload?.error?.message || `HTTP ${res.status}`,
          verdict: 'API_ERROR',
          coverageState: `API Error (${res.status})`,
        };
      }

      const idx = payload?.inspectionResult?.indexStatusResult || {};
      return {
        url: inspectionUrl,
        inspectedAt: new Date().toISOString(),
        verdict: idx.verdict || 'UNKNOWN',
        coverageState: idx.coverageState || 'Unknown',
        indexingState: idx.indexingState || '',
        robotsTxtState: idx.robotsTxtState || '',
        pageFetchState: idx.pageFetchState || '',
        lastCrawlTime: idx.lastCrawlTime || '',
        googleCanonical: idx.googleCanonical || '',
        userCanonical: idx.userCanonical || '',
        crawledAs: idx.crawledAs || '',
        referringUrls: Array.isArray(idx.referringUrls) ? idx.referringUrls : [],
      };
    } catch (err) {
      if (attempt < maxAttempts) {
        await sleep(1000 * Math.pow(2, attempt));
        continue;
      }
      return {
        url: inspectionUrl,
        inspectedAt: new Date().toISOString(),
        verdict: 'NETWORK_ERROR',
        coverageState: 'Network Error',
        errorMessage: err instanceof Error ? err.message : String(err),
      };
    }
  }
  return {
    url: inspectionUrl,
    inspectedAt: new Date().toISOString(),
    verdict: 'UNKNOWN',
    coverageState: 'Unknown',
  };
}

async function resolveWorkingProperty(accessToken, candidates, probeUrl) {
  let lastErr = 'No matching GSC property';
  for (const prop of candidates) {
    const res = await inspectUrlWithRetry(accessToken, prop, probeUrl, 2);
    if (res.verdict !== 'API_ERROR' || (res.httpError !== 403 && res.httpError !== 404)) {
      return { property: prop, firstResult: res };
    }
    lastErr = `${prop}: ${res.errorMessage || res.coverageState}`;
  }
  throw new Error(`Service account lacks URL Inspection access for candidates (${candidates.join(', ')}): ${lastErr}`);
}

function normalizeUrlForCompare(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    const scheme = parsed.protocol.toLowerCase();
    const host = parsed.host.toLowerCase();
    const pathname = parsed.pathname.length > 1 ? parsed.pathname.replace(/\/+$/, '') : '/';
    return `${scheme}//${host}${pathname}${parsed.search}`;
  } catch {
    return trimmed.replace(/\/+$/, '');
  }
}

function summarizeResults(siteLabel, property, totalSitemapUrls, records) {
  const byCoverage = new Map();
  const notIndexed = [];
  const canonicalMismatches = [];
  const robotsIssues = [];
  const apiErrors = [];

  for (const rec of records) {
    const state = rec.coverageState || 'Unknown';
    byCoverage.set(state, (byCoverage.get(state) || 0) + 1);

    if (rec.verdict === 'API_ERROR' || rec.verdict === 'NETWORK_ERROR') {
      apiErrors.push(rec);
      continue;
    }

    if (rec.verdict !== 'PASS') {
      notIndexed.push(rec);
    }

    if (
      rec.googleCanonical &&
      normalizeUrlForCompare(rec.googleCanonical) !== normalizeUrlForCompare(rec.url)
    ) {
      canonicalMismatches.push(rec);
    }

    if (rec.robotsTxtState === 'DISALLOWED') {
      robotsIssues.push(rec);
    }
  }

  const sortedCoverage = [...byCoverage.entries()].sort((a, b) => b[1] - a[1]);
  notIndexed.sort((a, b) => String(b.lastCrawlTime || '').localeCompare(String(a.lastCrawlTime || '')));

  return {
    site: siteLabel,
    property,
    generatedAt: new Date().toISOString(),
    totalSitemapUrls,
    inspectedCount: records.length,
    indexedCount: records.filter((r) => r.verdict === 'PASS').length,
    notIndexedCount: notIndexed.length,
    canonicalMismatchCount: canonicalMismatches.length,
    robotsIssueCount: robotsIssues.length,
    apiErrorCount: apiErrors.length,
    byCoverage: Object.fromEntries(sortedCoverage),
    notIndexed,
    canonicalMismatches,
    robotsIssues,
    apiErrors,
  };
}

function toRouteLabel(urlStr) {
  try {
    return new URL(urlStr).pathname;
  } catch {
    return urlStr;
  }
}

function printMarkdownReport(summary, checkpointPath, outPath) {
  console.log(`\n### GSC Sitemap Inspection Audit (${summary.site})\n`);
  console.log('| Signal | Readout |');
  console.log('| :--- | :--- |');
  console.log(`| GSC Property | \`${summary.property}\` |`);
  console.log(`| Sitemap URLs Discovered | **${summary.totalSitemapUrls}** |`);
  console.log(`| URLs Audited | **${summary.inspectedCount}** |`);
  console.log(`| Indexed (PASS) | **${summary.indexedCount}** |`);
  console.log(`| Not Indexed | **${summary.notIndexedCount}** |`);
  console.log(`| Canonical Mismatches | **${summary.canonicalMismatchCount}** |`);
  console.log(`| Robots Blocked | **${summary.robotsIssueCount}** |`);
  console.log(`| API Errors | **${summary.apiErrorCount}** |`);

  console.log('\n---\n');
  console.log('### Coverage State Breakdown\n');
  console.log('| Coverage State | Count |');
  console.log('| :--- | :--- |');
  for (const [state, count] of Object.entries(summary.byCoverage)) {
    console.log(`| ${state} | **${count}** |`);
  }

  if (summary.notIndexed.length > 0) {
    console.log('\n---\n');
    console.log(`### Non-Indexed Sitemap URLs (Top ${Math.min(30, summary.notIndexed.length)} of ${summary.notIndexed.length})\n`);
    console.log('| Route | Coverage State | Last Crawl |');
    console.log('| :--- | :--- | :--- |');
    for (const rec of summary.notIndexed.slice(0, 30)) {
      const crawlDate = rec.lastCrawlTime ? rec.lastCrawlTime.slice(0, 10) : 'Never';
      console.log(`| \`${toRouteLabel(rec.url)}\` | ${rec.coverageState} | **${crawlDate}** |`);
    }
  }

  if (summary.canonicalMismatches.length > 0) {
    console.log('\n---\n');
    console.log(`### Canonical Mismatches (${summary.canonicalMismatches.length})\n`);
    console.log('| Sitemap Route | Google Selected Canonical |');
    console.log('| :--- | :--- |');
    for (const rec of summary.canonicalMismatches.slice(0, 20)) {
      console.log(`| \`${toRouteLabel(rec.url)}\` | \`${rec.googleCanonical}\` |`);
    }
  }

  if (summary.robotsIssues.length > 0) {
    console.log('\n---\n');
    console.log(`### Robots-Blocked Routes (${summary.robotsIssues.length})\n`);
    console.log('| Sitemap Route | Verdict | Coverage State |');
    console.log('| :--- | :--- | :--- |');
    for (const rec of summary.robotsIssues.slice(0, 20)) {
      console.log(`| \`${toRouteLabel(rec.url)}\` | ${rec.verdict} | ${rec.coverageState} |`);
    }
  }

  console.log(`\nCheckpoint saved: ${checkpointPath}`);
  if (outPath) {
    console.log(`Report saved: ${outPath}`);
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      [
        'Usage: node .agents/scripts/audit-gsc-sitemap.mjs [options]',
        '  --site <richardewing.io|careerwin.ai|exogram.ai>  Target site preset (default: richardewing.io)',
        '  --property <siteUrl>                              Override GSC property URI',
        '  --sitemap <url>                                   Override sitemap.xml URL',
        '  --prefix </path>                                  Filter sitemap URLs by pathname prefix',
        '  --url <fullUrl>                                   Inspect explicit URL(s) instead of sitemap (repeatable)',
        '  --limit <N>                                       Max URLs to inspect this run (default: 150, cap: 1950)',
        '  --all                                             Inspect entire sitemap up to 1,950/day rolling 24h cap',
        '  --resume                                          Reuse fresh records from site checkpoint cache',
        '  --stale-hours <H>                                 Cache freshness window for --resume (default: 24)',
        '  --concurrency <1..6>                              Parallel API workers (default: 4)',
        '  --out <path>                                      Write scoped JSON report to custom path (keeps site checkpoint intact)',
        '  --json                                            Print scoped JSON report to stdout',
      ].join('\n')
    );
    process.exit(0);
  }

  const preset = SITE_PRESETS[opts.site];
  if (!preset && (!opts.property || (!opts.sitemapUrl && opts.urls.length === 0))) {
    console.error(
      `[GSC AUDIT ERROR] Unknown --site preset "${opts.site}". Valid presets: ${Object.keys(SITE_PRESETS).join(', ')}. Or pass --property with --sitemap or --url.`
    );
    process.exit(1);
  }

  const sitemapUrl = opts.sitemapUrl || preset?.sitemapUrl || null;
  const candidateProperties = opts.property
    ? [opts.property]
    : [preset.property, ...(preset.fallbackProperties || [])];

  const repoEnv = loadRepoEnv();
  const saRaw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON || repoEnv.GOOGLE_SERVICE_ACCOUNT_JSON;
  const sa = parseServiceAccountJson(saRaw);
  if (!sa) {
    console.error('[GSC AUDIT ERROR] Missing or invalid GOOGLE_SERVICE_ACCOUNT_JSON in environment or .env.local.');
    process.exit(1);
  }

  const accessToken = await mintAccessToken(sa);

  let targetUrls = [];
  let totalSitemapUrls = 0;
  if (opts.urls.length > 0) {
    targetUrls = Array.from(new Set(opts.urls));
    totalSitemapUrls = targetUrls.length;
  } else {
    const allSitemapUrls = await fetchSitemapUrls(sitemapUrl);
    totalSitemapUrls = allSitemapUrls.length;
    targetUrls = opts.prefix
      ? allSitemapUrls.filter((u) => {
          try {
            return new URL(u).pathname.startsWith(opts.prefix);
          } catch {
            return u.includes(opts.prefix);
          }
        })
      : allSitemapUrls;
  }

  if (targetUrls.length === 0) {
    console.error('[GSC AUDIT ERROR] Zero URLs matched the sitemap/prefix filter.');
    process.exit(1);
  }

  const scratchDir = path.join(rootDir, '.scratch', 'gsc-sitemap-audit');
  fs.mkdirSync(scratchDir, { recursive: true });
  const safeSiteSlug = opts.site.replace(/[^a-z0-9.-]/gi, '_');
  const checkpointPath = path.join(scratchDir, `${safeSiteSlug}.json`);
  const outPath = opts.out ? path.resolve(rootDir, opts.out) : null;

  const allExistingByUrl = new Map();
  const cachedByUrl = new Map();
  let priorProperty = null;
  let priorTotalSitemapUrls = 0;
  let sameDayInspections = 0;
  const dayCutoffMs = Date.now() - 24 * 3600 * 1000;
  const staleCutoffMs = Date.now() - opts.staleHours * 3600 * 1000;

  if (fs.existsSync(checkpointPath)) {
    try {
      const prev = JSON.parse(fs.readFileSync(checkpointPath, 'utf8'));
      if (typeof prev?.property === 'string' && prev.property) {
        priorProperty = prev.property;
      }
      if (Number.isFinite(prev?.totalSitemapUrls) && prev.totalSitemapUrls > 0) {
        priorTotalSitemapUrls = prev.totalSitemapUrls;
      }
      for (const rec of prev.records || []) {
        if (rec?.url) {
          allExistingByUrl.set(rec.url, rec);
          const ts = rec.inspectedAt ? Date.parse(rec.inspectedAt) : NaN;
          if (Number.isFinite(ts) && ts >= dayCutoffMs) {
            sameDayInspections++;
          }
          if (
            opts.resume &&
            Number.isFinite(ts) &&
            ts >= staleCutoffMs &&
            rec.verdict !== 'API_ERROR' &&
            rec.verdict !== 'NETWORK_ERROR'
          ) {
            cachedByUrl.set(rec.url, rec);
          }
        }
      }
    } catch {
      // Ignore corrupt prior checkpoint
    }
  }

  const remainingDailyBudget = Math.max(0, HARD_DAILY_CAP - sameDayInspections);
  const uncachedTargets = targetUrls.filter((u) => !cachedByUrl.has(u));
  const effectiveLimit = Math.min(opts.limit, remainingDailyBudget);
  const queue = uncachedTargets.slice(0, effectiveLimit);

  if (uncachedTargets.length > 0 && remainingDailyBudget === 0) {
    console.error(
      `[GSC AUDIT ERROR] Rolling 24h inspection budget reached (${sameDayInspections}/${HARD_DAILY_CAP} inspections recorded in checkpoint). Wait for quota reset before inspecting new URLs.`
    );
    process.exit(1);
  }

  let resolvedProperty = priorProperty || candidateProperties[0];
  const resultsByUrl = new Map(cachedByUrl);
  let liveErrorCount = 0;
  let consecutive429 = 0;
  let quotaCircuitTripped = false;

  const flushSiteCheckpoint = () => {
    const mergedMap = new Map(allExistingByUrl);
    for (const [u, rec] of resultsByUrl.entries()) {
      mergedMap.set(u, rec);
    }
    const mergedRecords = Array.from(mergedMap.values());
    const siteTotal = Math.max(totalSitemapUrls, priorTotalSitemapUrls, mergedRecords.length);
    const checkpointSummary = summarizeResults(opts.site, resolvedProperty, siteTotal, mergedRecords);
    writeJsonAtomic(checkpointPath, { ...checkpointSummary, records: mergedRecords });
  };

  if (queue.length > 0) {
    const probe = await resolveWorkingProperty(accessToken, candidateProperties, queue[0]);
    resolvedProperty = probe.property;
    resultsByUrl.set(queue[0], probe.firstResult);
    if (probe.firstResult.verdict === 'API_ERROR' || probe.firstResult.verdict === 'NETWORK_ERROR') {
      liveErrorCount++;
      if (probe.firstResult.httpError === 429) consecutive429++;
    } else {
      consecutive429 = 0;
    }

    const remaining = queue.slice(1);
    let cursor = 0;
    let completed = 1;

    const worker = async () => {
      while (cursor < remaining.length && !quotaCircuitTripped) {
        const idx = cursor++;
        const u = remaining[idx];
        const rec = await inspectUrlWithRetry(accessToken, resolvedProperty, u);
        resultsByUrl.set(u, rec);
        completed++;

        if (rec.verdict === 'API_ERROR' || rec.verdict === 'NETWORK_ERROR') {
          liveErrorCount++;
          if (rec.httpError === 429) {
            consecutive429++;
            if (consecutive429 >= CIRCUIT_BREAKER_429_LIMIT) {
              quotaCircuitTripped = true;
              break;
            }
          } else {
            consecutive429 = 0;
          }
        } else {
          consecutive429 = 0;
        }

        if (completed % 15 === 0) {
          flushSiteCheckpoint();
        }
      }
    };

    await Promise.all(
      Array.from({ length: Math.min(opts.concurrency, Math.max(1, remaining.length)) }, worker)
    );
  }

  flushSiteCheckpoint();

  const finalRecords = targetUrls
    .filter((u) => resultsByUrl.has(u))
    .map((u) => resultsByUrl.get(u));
  const summary = summarizeResults(opts.site, resolvedProperty, totalSitemapUrls, finalRecords);

  if (outPath) {
    writeJsonAtomic(outPath, { ...summary, records: finalRecords });
  }

  if (opts.json) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    printMarkdownReport(summary, checkpointPath, outPath);
  }

  if (quotaCircuitTripped) {
    console.error(
      `[GSC AUDIT ERROR] Circuit breaker tripped after ${CIRCUIT_BREAKER_429_LIMIT} consecutive HTTP 429 rate-limit responses. Partial checkpoint flushed safely to ${checkpointPath}.`
    );
    process.exit(1);
  }

  if (
    (queue.length > 0 && liveErrorCount === queue.length) ||
    (summary.apiErrorCount > 0 && summary.inspectedCount === summary.apiErrorCount)
  ) {
    process.exit(1);
  }
  process.exit(0);
}

main().catch((err) => {
  console.error('[GSC AUDIT ERROR]', err instanceof Error ? err.message : String(err));
  process.exit(1);
});
