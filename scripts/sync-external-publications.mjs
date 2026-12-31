#!/usr/bin/env node
/**
 * Live External Publication Drift & Link-Truth Auditor (ADR-0034)
 * Usage:
 *   node scripts/sync-external-publications.mjs
 *   node scripts/sync-external-publications.mjs --check-dead
 *   node scripts/sync-external-publications.mjs --strict
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CORPUS_PATH = path.join(ROOT, 'app/lib/research-corpus.ts');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const args = new Set(process.argv.slice(2));
const CHECK_DEAD = args.has('--check-dead');
const STRICT = args.has('--strict');

async function safeFetch(url, timeoutMs = 15000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, Accept: 'text/html,application/xml;q=0.9,*/*;q=0.8' },
      redirect: 'follow',
      signal: ctrl.signal,
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, finalUrl: res.url, text };
  } catch (err) {
    return { ok: false, status: 0, finalUrl: url, text: '', error: String(err) };
  } finally {
    clearTimeout(timer);
  }
}

function loadCorpusUrls() {
  const src = fs.readFileSync(CORPUS_PATH, 'utf8');
  const urls = [...src.matchAll(/"?url"?:\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
  const normSet = new Set(urls.map((u) => u.replace(/\/$/, '').toLowerCase()));
  return { raw: urls, normSet };
}

async function discoverLiveExternalUrls() {
  const discovered = [];

  // 1. Beehiiv sitemap
  const bee = await safeFetch('https://theaieconomist.beehiiv.com/sitemap.xml');
  if (bee.ok) {
    const posts = [...bee.text.matchAll(/<loc>(https:\/\/theaieconomist\.beehiiv\.com\/p\/[^<]+)<\/loc>/g)].map((m) => m[1]);
    posts.forEach((url) => discovered.push({ publisher: 'Beehiiv', url }));
  }

  // 2. Built In author profile
  const builtInSet = new Set();
  for (const page of [0, 1, 2]) {
    const pUrl = page === 0 ? 'https://builtin.com/authors/richard-ewing' : `https://builtin.com/authors/richard-ewing?page=${page}`;
    const res = await safeFetch(pUrl);
    if (!res.ok) break;
    const links = [...res.text.matchAll(/href="((?:https:\/\/builtin\.com)?\/articles\/[a-z0-9-]+)"/gi)]
      .map((m) => (m[1].startsWith('http') ? m[1] : `https://builtin.com${m[1]}`))
      .filter((u) => !u.endsWith('/grow-your-career'));
    links.forEach((u) => builtInSet.add(u));
  }
  builtInSet.forEach((url) => discovered.push({ publisher: 'Built In', url }));

  // 3. CIO.com contributor profile
  const cioSet = new Set();
  for (let page = 1; page <= 4; page++) {
    const pUrl = page === 1 ? 'https://www.cio.com/profile/richard-ewing/' : `https://www.cio.com/profile/richard-ewing/page/${page}/`;
    const res = await safeFetch(pUrl);
    if (!res.ok) break;
    const links = [...res.text.matchAll(/href="(https:\/\/www\.cio\.com\/article\/\d+\/[^"]+\.html)"/gi)].map((m) => m[1]);
    if (links.length === 0) break;
    links.forEach((u) => cioSet.add(u));
  }
  cioSet.forEach((url) => discovered.push({ publisher: 'CIO.com', url }));

  // 4. Mind the Product author page
  const mtp = await safeFetch('https://www.mindtheproduct.com/author/richard-ewing/');
  if (mtp.ok) {
    const matches = [...mtp.text.matchAll(/<h[23][^>]*>[\s\S]*?<a[^>]*href="([^"]+)"/gi)].map((m) => m[1]);
    for (const href of matches) {
      if (href.startsWith('/') && href.length > 5 && !href.includes('/author/')) {
        discovered.push({ publisher: 'Mind the Product', url: `https://www.mindtheproduct.com${href.replace(/\/$/, '')}/` });
      }
    }
  }

  return discovered;
}

async function run() {
  console.log('=== External Publication Sync & Link-Truth Audit ===');
  const { raw, normSet } = loadCorpusUrls();
  const live = await discoverLiveExternalUrls();

  const missing = live.filter((item) => !normSet.has(item.url.replace(/\/$/, '').toLowerCase()));
  console.log(`Corpus total URLs: ${raw.length}`);
  console.log(`Live discovered external URLs (Beehiiv + Built In + CIO + MtP): ${live.length}`);
  console.log(`Missing from RESEARCH_CORPUS: ${missing.length}`);
  for (const item of missing) {
    console.log(`  [MISSING] (${item.publisher}) ${item.url}`);
  }

  let deadCount = 0;
  if (CHECK_DEAD) {
    const liveBeeSet = new Set(live.filter((x) => x.publisher === 'Beehiiv').map((x) => x.url.replace(/\/$/, '').toLowerCase()));
    const toCheck = [...new Set(raw.filter((u) => !u.includes('linkedin.com')))];
    const dead = [];
    for (let i = 0; i < toCheck.length; i += 8) {
      await Promise.all(
        toCheck.slice(i, i + 8).map(async (url) => {
          const norm = url.replace(/\/$/, '').toLowerCase();
          if (liveBeeSet.has(norm)) return;
          const res = await safeFetch(url, 12000);
          if (!res.ok || res.status >= 400) {
            dead.push({ status: res.status, url });
          }
        })
      );
    }
    deadCount = dead.length;
    console.log(`Checked ${toCheck.length} non-LinkedIn URLs. Dead/404 count: ${deadCount}`);
    for (const d of dead) {
      console.log(`  [DEAD ${d.status}] ${d.url}`);
    }
  }

  if (STRICT && (missing.length > 0 || deadCount > 0)) {
    console.error('STRICT AUDIT FAILED: Resolve missing or dead external publication URLs.');
    process.exit(1);
  }
  console.log('Sync audit complete.');
  process.exit(0);
}

run();
