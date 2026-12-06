#!/usr/bin/env node
'use strict';

/**
 * IndexNow Streaming Mode Publisher (richardewing.io)
 *
 * Replaces legacy full-sitemap batch POSTs (which trigger Bing Webmaster Tools
 * ruleId=120: "IndexNow is in batch mode") with strict diff-only Streaming Mode:
 *   - Discovers ONLY newly added or modified canonical public routes (or explicit CLI URLs)
 *   - Submits ONE URL per HTTP GET request (official IndexNow streaming endpoint)
 *   - Paces requests gently (default 350ms) and enforces a hard per-run ceiling (default 25, max 50)
 *   - Stops immediately on HTTP 429 (rate limit) or HTTP 403 (key verification mismatch)
 *   - Auto-resolves the single active verification key from public/<32-hex>.txt
 *
 * Usage:
 *   node ping-indexnow.js -- https://www.richardewing.io/advisory/pe-carve-out-tsa-exit-plan
 *   node ping-indexnow.js --git-diff --base <sha> --head <sha>
 *   node ping-indexnow.js --git-diff --dry-run
 *   node ping-indexnow.js --git-diff --check-only
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const { execFileSync } = require('child_process');

const REPO_ROOT = __dirname;
const CANONICAL_ORIGIN = 'https://www.richardewing.io';
const CANONICAL_HOST = 'www.richardewing.io';
const DEFAULT_MAX_URLS = 25;
const HARD_MAX_URLS = 50;
const DEFAULT_DELAY_MS = 350;
const REQUEST_TIMEOUT_MS = 15000;
const GIT_MAX_BUFFER = 10 * 1024 * 1024;

const PRIVATE_PREFIXES = [
  '/api',
  '/admin',
  '/workspace',
  '/dashboard',
  '/sign-in',
  '/sign-up',
  '/sandbox',
  '/experimental',
  '/vault/team',
  '/vault/assets',
  '/vault/join',
  '/tools/dashboard',
];

const IGNORED_APP_TOP_DIRS = new Set([
  'api',
  'admin',
  'workspace',
  'dashboard',
  'sign-in',
  'sign-up',
  'sandbox',
  'experimental',
  'lib',
  'components',
  'feed.xml',
  'llms.txt',
  'llms-full.txt',
]);

const PAGE_FILE_NAMES = new Set(['page.tsx', 'page.ts', 'page.jsx', 'page.js']);

const SINGLE_PREFIX_DATA_FILES = {
  'app/lib/career-paths.ts': '/careers/',
  'app/lib/concept-corpus.ts': '/concepts/',
  'app/lib/concept-corpus-2.ts': '/concepts/',
  'app/glossary/terms.ts': '/glossary/',
  'app/challenges/data.ts': '/challenges/',
};

const BLOG_ARTICLES_FILE_RE = /^app\/lib\/blog-articles-[a-z0-9-]+\.ts$/;

const REF_ALLOWLIST = /^(?:[0-9a-fA-F]{4,40}|HEAD)(?:~\d+|\^\d*)?$/;

function resolveIndexNowKey() {
  if (process.env.INDEXNOW_KEY) {
    const envKey = process.env.INDEXNOW_KEY.trim();
    if (!/^[0-9a-fA-F]{8,128}$/.test(envKey)) {
      throw new Error('INDEXNOW_KEY environment variable contains invalid characters.');
    }
    return envKey;
  }

  const publicDir = path.join(REPO_ROOT, 'public');
  if (!fs.existsSync(publicDir)) {
    throw new Error('public/ directory not found; cannot locate IndexNow key file.');
  }

  const keyFiles = fs
    .readdirSync(publicDir)
    .filter((name) => /^[0-9a-f]{32}\.txt$/i.test(name));

  if (keyFiles.length !== 1) {
    throw new Error(
      `Expected exactly 1 IndexNow 32-hex .txt file in public/, found ${keyFiles.length}.`
    );
  }

  const filename = keyFiles[0];
  const expectedKey = filename.replace(/\.txt$/i, '');
  const content = fs.readFileSync(path.join(publicDir, filename), 'utf-8').trim();
  if (content !== expectedKey) {
    throw new Error(
      `IndexNow key mismatch: public/${filename} contents do not match filename.`
    );
  }
  return expectedKey;
}

function loadRedirectDisallowed() {
  const disallowed = new Set();

  const sitemapFile = path.join(REPO_ROOT, 'app', 'sitemap.ts');
  if (fs.existsSync(sitemapFile)) {
    const src = fs.readFileSync(sitemapFile, 'utf-8');
    const blockMatch = src.match(/const\s+REDIRECT_DISALLOWED\s*=\s*new\s+Set\(\[([\s\S]*?)\]\)/);
    if (blockMatch) {
      const strRegex = /['"](\/[^'"]+)['"]/g;
      let m;
      while ((m = strRegex.exec(blockMatch[1])) !== null) {
        disallowed.add(m[1]);
      }
    }
  }

  // Also include dynamic BLOG_SLUG_REDIRECTS and ARTICLE_SLUG_REDIRECTS spread into sitemap.ts
  const redirectsFile = path.join(REPO_ROOT, 'app', 'lib', 'article-redirects.ts');
  if (fs.existsSync(redirectsFile)) {
    const src = fs.readFileSync(redirectsFile, 'utf-8');
    const blogMatch = src.match(/export\s+const\s+BLOG_SLUG_REDIRECTS[^=]*=\s*\{([\s\S]*?)\};/);
    if (blogMatch) {
      const keyRegex = /['"]([a-z0-9-]+)['"]\s*:/gi;
      let m;
      while ((m = keyRegex.exec(blogMatch[1])) !== null) {
        disallowed.add(`/blog/${m[1]}`);
      }
    }
    const articleMatch = src.match(/export\s+const\s+ARTICLE_SLUG_REDIRECTS[^=]*=\s*\{([\s\S]*?)\};/);
    if (articleMatch) {
      const keyRegex = /['"]([a-z0-9-]+)['"]\s*:/gi;
      let m;
      while ((m = keyRegex.exec(articleMatch[1])) !== null) {
        disallowed.add(`/articles/${m[1]}`);
      }
    }
  }

  return disallowed;
}

function loadGlossaryKeepTerms() {
  const keep = new Set();
  const mappingFile = path.join(REPO_ROOT, 'app', 'glossary', 'pillarsMapping.ts');
  if (!fs.existsSync(mappingFile)) return keep;

  const src = fs.readFileSync(mappingFile, 'utf-8');
  const match = src.match(/export\s+const\s+KEEP_TERMS[^=]*=\s*\[([\s\S]*?)\]/);
  if (!match) return keep;

  const slugRegex = /['"]([a-z0-9-]+)['"]/gi;
  let m;
  while ((m = slugRegex.exec(match[1])) !== null) {
    keep.add(m[1]);
  }
  return keep;
}

function loadExternalCanonicalBlogSlugs(relFilePath) {
  const externalSlugs = new Set();
  const blogFile = path.join(REPO_ROOT, relFilePath);
  if (!fs.existsSync(blogFile)) return externalSlugs;

  const src = fs.readFileSync(blogFile, 'utf-8');
  const slugRegex = /\bslug\s*:\s*['"]([a-z0-9-]+)['"]/g;
  const matches = Array.from(src.matchAll(slugRegex));
  for (let i = 0; i < matches.length; i++) {
    const slug = matches[i][1];
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : src.length;
    const chunk = src.slice(start, end);
    const canonMatch = chunk.match(/\bcanonicalUrl\s*:\s*['"]([^'"]+)['"]/);
    if (canonMatch && canonMatch[1] !== `${CANONICAL_ORIGIN}/blog/${slug}`) {
      externalSlugs.add(slug);
    }
  }
  return externalSlugs;
}

function loadSkillsAndFailuresSlugMap() {
  const slugToPrefix = new Map();
  const file = path.join(REPO_ROOT, 'lib', 'content', 'skills.ts');
  if (!fs.existsSync(file)) return slugToPrefix;

  const src = fs.readFileSync(file, 'utf-8');
  const failuresIdx = src.search(/export\s+const\s+FAILURES\b/);
  const skillsIdx = src.search(/export\s+const\s+SKILLS\b/);

  let skillsPart = '';
  let failuresPart = '';
  if (failuresIdx >= 0 && skillsIdx >= 0) {
    if (failuresIdx < skillsIdx) {
      failuresPart = src.slice(failuresIdx, skillsIdx);
      skillsPart = src.slice(skillsIdx);
    } else {
      skillsPart = src.slice(skillsIdx, failuresIdx);
      failuresPart = src.slice(failuresIdx);
    }
  } else if (skillsIdx >= 0) {
    skillsPart = src.slice(skillsIdx);
  } else if (failuresIdx >= 0) {
    failuresPart = src.slice(failuresIdx);
  }

  const slugRegex = /\bslug\s*:\s*['"]([a-z0-9-]+)['"]/g;
  let m;
  while ((m = slugRegex.exec(skillsPart)) !== null) {
    slugToPrefix.set(m[1], '/skills/');
  }
  slugRegex.lastIndex = 0;
  while ((m = slugRegex.exec(failuresPart)) !== null) {
    slugToPrefix.set(m[1], '/failures/');
  }
  return slugToPrefix;
}

function isPrivateOrDisallowedPath(pathname, disallowedSet) {
  if (pathname !== '/' && disallowedSet.has(pathname)) return true;
  for (const prefix of PRIVATE_PREFIXES) {
    if (pathname === prefix || pathname.startsWith(prefix + '/')) {
      return true;
    }
  }
  return false;
}

function normalizeCanonicalUrl(rawUrl, disallowedSet) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed;
  try {
    parsed = new URL(trimmed.startsWith('/') ? CANONICAL_ORIGIN + trimmed : trimmed);
  } catch {
    return null;
  }

  if (
    parsed.protocol !== 'https:' ||
    parsed.hostname !== CANONICAL_HOST ||
    parsed.port ||
    parsed.username ||
    parsed.password
  ) {
    return null;
  }
  if (parsed.search || parsed.hash) {
    return null;
  }

  let pathname = parsed.pathname.replace(/\/{2,}/g, '/');
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }

  if (isPrivateOrDisallowedPath(pathname, disallowedSet)) {
    return null;
  }

  return pathname === '/' ? `${CANONICAL_ORIGIN}/` : `${CANONICAL_ORIGIN}${pathname}`;
}

function pageHasNoindex(pageFileAbsPath) {
  if (!fs.existsSync(pageFileAbsPath)) return false;
  try {
    const src = fs.readFileSync(pageFileAbsPath, 'utf-8');
    if (/robots\s*:\s*\{[\s\S]{0,160}index\s*:\s*false/.test(src)) return true;
    if (/robots\s*:\s*['"][^'"]*noindex/i.test(src)) return true;
    return false;
  } catch {
    return false;
  }
}

function hasDynamicOrPrivateSegment(relDir) {
  const normalized = relDir.replace(/\\/g, '/').replace(/^app\/?/, '');
  if (!normalized) return false;
  for (const seg of normalized.split('/').filter(Boolean)) {
    if (seg.startsWith('_') || seg.startsWith('@')) return true;
    if (seg.includes('[') || seg.includes(']')) return true;
  }
  return false;
}

function routePathFromAppDir(relDir) {
  const normalized = relDir.replace(/\\/g, '/').replace(/^app\/?/, '');
  if (!normalized) return '/';

  const rawSegments = normalized.split('/').filter(Boolean);
  if (rawSegments.length === 0) return '/';
  if (IGNORED_APP_TOP_DIRS.has(rawSegments[0])) return null;

  const cleanSegments = [];
  for (const seg of rawSegments) {
    if (seg.startsWith('(') && seg.endsWith(')')) continue;
    if (seg.startsWith('_') || seg.startsWith('@')) return null;
    if (seg.includes('[') || seg.includes(']')) return null;
    cleanSegments.push(seg);
  }

  return cleanSegments.length === 0 ? '/' : '/' + cleanSegments.join('/');
}

function findNearestStaticPageFile(relFilePath) {
  const posixRel = relFilePath.replace(/\\/g, '/');
  if (!posixRel.startsWith('app/')) return null;

  const baseName = path.posix.basename(posixRel);
  const relDir = path.posix.dirname(posixRel);

  // Only map root homepage if app/page.tsx itself changed (never layout.tsx or globals.css)
  if (relDir === 'app') {
    if (PAGE_FILE_NAMES.has(baseName)) {
      return { relDir: 'app', pageAbsPath: path.join(REPO_ROOT, posixRel) };
    }
    return null;
  }

  const topSegment = posixRel.split('/')[1];
  if (!topSegment || IGNORED_APP_TOP_DIRS.has(topSegment)) return null;

  // Abort early if file lives inside a dynamic [slug] or private _folder so we never climb to a parent hub
  if (hasDynamicOrPrivateSegment(relDir)) return null;

  let curDir = relDir;
  while (curDir && curDir !== 'app' && curDir !== '.') {
    for (const candidate of PAGE_FILE_NAMES) {
      const abs = path.join(REPO_ROOT, curDir, candidate);
      if (fs.existsSync(abs)) {
        return { relDir: curDir, pageAbsPath: abs };
      }
    }
    curDir = path.posix.dirname(curDir);
  }
  return null;
}

function gitRun(args) {
  return execFileSync('git', args, {
    cwd: REPO_ROOT,
    encoding: 'utf-8',
    maxBuffer: GIT_MAX_BUFFER,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function resolveCommitSha(ref) {
  if (!ref || !REF_ALLOWLIST.test(ref)) return null;
  try {
    return gitRun(['rev-parse', '--verify', `${ref}^{commit}`]).trim();
  } catch {
    return null;
  }
}

function resolveGitRange(baseArg, headArg) {
  let headInput = 'HEAD';
  if (headArg !== null && headArg !== undefined && headArg !== '') {
    if (!REF_ALLOWLIST.test(headArg)) {
      throw new Error(`Invalid git head ref: ${headArg}`);
    }
    headInput = headArg;
  }

  const headSha = resolveCommitSha(headInput);
  if (!headSha) {
    throw new Error(`Unknown git head commit: ${headInput}`);
  }

  let baseSha = null;
  if (baseArg && !/^0+$/.test(baseArg)) {
    if (!REF_ALLOWLIST.test(baseArg)) {
      throw new Error(`Invalid git base ref: ${baseArg}`);
    }
    baseSha = resolveCommitSha(baseArg);
    if (!baseSha) {
      console.warn(
        `[warn] Base ref ${baseArg} not present in local git history (shallow clone or force-push); falling back to ${headSha.slice(0, 7)}~1.`
      );
    }
  }

  if (!baseSha) {
    baseSha = resolveCommitSha(`${headSha}~1`);
    if (!baseSha && process.env.GITHUB_ACTIONS === 'true') {
      try {
        const isShallow = gitRun(['rev-parse', '--is-shallow-repository']).trim() === 'true';
        if (isShallow) {
          gitRun(['fetch', '--no-tags', '--deepen=1', 'origin']);
          baseSha = resolveCommitSha(`${headSha}~1`);
        }
      } catch (err) {
        console.warn(`[warn] Could not deepen shallow CI checkout for git diff: ${err.message}`);
      }
    }
    if (!baseSha) {
      return null;
    }
  }

  return { base: baseSha, head: headSha };
}

function staticPageExistsOnDisk(pathname) {
  if (pathname === '/') {
    return Array.from(PAGE_FILE_NAMES).some((f) => fs.existsSync(path.join(REPO_ROOT, 'app', f)));
  }
  const rel = pathname.replace(/^\//, '');
  return Array.from(PAGE_FILE_NAMES).some((f) =>
    fs.existsSync(path.join(REPO_ROOT, 'app', rel, f))
  );
}

function discoverChangedUrlsFromGit(baseArg, headArg, disallowedSet) {
  const range = resolveGitRange(baseArg, headArg);
  if (!range) {
    return { added: [], modified: [], deleted: [], range: null };
  }

  const nameStatusRaw = gitRun(['diff', '--name-status', range.base, range.head]);
  const addedSet = new Set();
  const modifiedSet = new Set();
  const deletedSet = new Set();
  const changedDataFiles = new Set();
  let sitemapTouched = false;
  let skillsFileTouched = false;

  for (const rawLine of nameStatusRaw.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const parts = line.split('\t');
    const statusCode = parts[0][0]; // A, M, D, R, C
    const filePath = (statusCode === 'R' || statusCode === 'C') ? parts[2] : parts[1];
    if (!filePath) continue;
    const posixPath = filePath.replace(/\\/g, '/');

    if (posixPath === 'app/sitemap.ts') {
      sitemapTouched = true;
      continue;
    }

    if (posixPath === 'lib/content/skills.ts') {
      skillsFileTouched = true;
      continue;
    }

    if (SINGLE_PREFIX_DATA_FILES[posixPath] || BLOG_ARTICLES_FILE_RE.test(posixPath)) {
      changedDataFiles.add(posixPath);
      continue;
    }

    if (!posixPath.startsWith('app/')) continue;

    if (statusCode === 'D') {
      const baseName = path.posix.basename(posixPath);
      if (PAGE_FILE_NAMES.has(baseName)) {
        const routePath = routePathFromAppDir(path.posix.dirname(posixPath));
        const url = routePath ? normalizeCanonicalUrl(routePath, disallowedSet) : null;
        if (url) deletedSet.add(url);
      }
      continue;
    }

    const nearest = findNearestStaticPageFile(posixPath);
    if (!nearest) continue;
    if (pageHasNoindex(nearest.pageAbsPath)) continue;

    const routePath = routePathFromAppDir(nearest.relDir);
    const url = routePath ? normalizeCanonicalUrl(routePath, disallowedSet) : null;
    if (!url) continue;

    if (statusCode === 'A' && PAGE_FILE_NAMES.has(path.posix.basename(posixPath))) {
      addedSet.add(url);
    } else {
      modifiedSet.add(url);
    }
  }

  // Extract newly added explicit routes from app/sitemap.ts ONLY when a matching route exists
  if (sitemapTouched) {
    const sitemapDiff = gitRun(['diff', '-U0', range.base, range.head, '--', 'app/sitemap.ts']);
    const addRegex = /^\+\s*add\(\s*`\$\{baseUrl\}(\/[a-z0-9/_-]+)`/i;
    for (const line of sitemapDiff.split(/\r?\n/)) {
      const m = line.match(addRegex);
      if (!m) continue;
      const pathname = m[1];
      if (!staticPageExistsOnDisk(pathname)) continue;
      const pageFile = Array.from(PAGE_FILE_NAMES)
        .map((f) => path.join(REPO_ROOT, 'app', pathname.replace(/^\//, ''), f))
        .find((p) => fs.existsSync(p));
      if (pageFile && pageHasNoindex(pageFile)) continue;

      const url = normalizeCanonicalUrl(pathname, disallowedSet);
      if (url && !addedSet.has(url)) {
        modifiedSet.add(url);
      }
    }
  }

  // Extract newly added slugs from single-prefix dynamic content data files
  let glossaryKeepTerms = null;
  for (const dataFile of changedDataFiles) {
    const isBlogFile = BLOG_ARTICLES_FILE_RE.test(dataFile);
    const prefix = isBlogFile ? '/blog/' : SINGLE_PREFIX_DATA_FILES[dataFile];
    const fileDiff = gitRun(['diff', '-U0', range.base, range.head, '--', dataFile]);
    const externalBlogSlugs = isBlogFile ? loadExternalCanonicalBlogSlugs(dataFile) : null;
    const slugRegex = /^\+[^+].*\bslug\s*:\s*['"]([a-z0-9-]+)['"]/;
    for (const line of fileDiff.split(/\r?\n/)) {
      const m = line.match(slugRegex);
      if (!m) continue;
      const slug = m[1];

      if (dataFile === 'app/glossary/terms.ts') {
        if (!glossaryKeepTerms) glossaryKeepTerms = loadGlossaryKeepTerms();
        if (!glossaryKeepTerms.has(slug)) continue;
      }

      if (externalBlogSlugs && externalBlogSlugs.has(slug)) continue;

      const url = normalizeCanonicalUrl(`${prefix}${slug}`, disallowedSet);
      if (url && !addedSet.has(url)) modifiedSet.add(url);
    }
  }

  // Resolve newly added slugs in lib/content/skills.ts to /skills/ vs /failures/
  if (skillsFileTouched) {
    const slugMap = loadSkillsAndFailuresSlugMap();
    const fileDiff = gitRun(['diff', '-U0', range.base, range.head, '--', 'lib/content/skills.ts']);
    const slugRegex = /^\+[^+].*\bslug\s*:\s*['"]([a-z0-9-]+)['"]/;
    for (const line of fileDiff.split(/\r?\n/)) {
      const m = line.match(slugRegex);
      if (!m) continue;
      const slug = m[1];
      const prefix = slugMap.get(slug);
      if (!prefix) continue;
      const url = normalizeCanonicalUrl(`${prefix}${slug}`, disallowedSet);
      if (url && !addedSet.has(url)) modifiedSet.add(url);
    }
  }

  // Deduplicate across priority buckets: Added > Modified > Deleted
  for (const u of addedSet) {
    modifiedSet.delete(u);
    deletedSet.delete(u);
  }
  for (const u of modifiedSet) {
    deletedSet.delete(u);
  }

  return {
    added: Array.from(addedSet).sort(),
    modified: Array.from(modifiedSet).sort(),
    deleted: Array.from(deletedSet).sort(),
    range,
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function streamSingleUrl(url, key) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (result) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };

    const keyLocation = `${CANONICAL_ORIGIN}/${key}.txt`;
    const queryPath =
      `/indexnow?url=${encodeURIComponent(url)}` +
      `&key=${encodeURIComponent(key)}` +
      `&keyLocation=${encodeURIComponent(keyLocation)}`;

    const options = {
      hostname: 'api.indexnow.org',
      port: 443,
      path: queryPath,
      method: 'GET',
      agent: false,
      timeout: REQUEST_TIMEOUT_MS,
      headers: {
        'User-Agent': 'RichardEwing-IndexNow-Streamer/2.0',
        Accept: '*/*',
        Connection: 'close',
      },
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        if (body.length < 512) body += chunk.toString('utf-8');
      });
      res.on('end', () => {
        finish({
          url,
          statusCode: res.statusCode || 0,
          body: body.trim(),
        });
      });
      res.on('error', (err) => {
        finish({
          url,
          statusCode: 0,
          body: err.message,
        });
      });
      res.on('close', () => {
        if (!res.complete) {
          finish({
            url,
            statusCode: 0,
            body: 'Response closed prematurely',
          });
        }
      });
    });

    req.on('timeout', () => {
      req.destroy(new Error(`Timeout after ${REQUEST_TIMEOUT_MS}ms`));
    });

    req.on('error', (err) => {
      finish({
        url,
        statusCode: 0,
        body: err.message,
      });
    });

    req.end();
  });
}

function parseCliArgs(argv) {
  const opts = {
    gitDiff: false,
    base: null,
    head: null,
    dryRun: false,
    checkOnly: false,
    max: DEFAULT_MAX_URLS,
    delayMs: DEFAULT_DELAY_MS,
    urls: [],
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--') {
      opts.urls.push(...argv.slice(i + 1));
      break;
    } else if (arg === '--git-diff') {
      opts.gitDiff = true;
    } else if (arg === '--dry-run') {
      opts.dryRun = true;
    } else if (arg === '--check-only') {
      opts.checkOnly = true;
    } else if (arg === '--base') {
      opts.base = argv[++i] || null;
    } else if (arg === '--head') {
      opts.head = argv[++i] || null;
    } else if (arg === '--max') {
      const parsed = Number.parseInt(argv[++i], 10);
      if (!Number.isFinite(parsed) || parsed < 1) {
        throw new Error('--max must be a positive integer.');
      }
      opts.max = Math.min(parsed, HARD_MAX_URLS);
    } else if (arg === '--delay-ms') {
      const parsed = Number.parseInt(argv[++i], 10);
      if (!Number.isFinite(parsed) || parsed < 100 || parsed > 10000) {
        throw new Error('--delay-ms must be between 100 and 10000.');
      }
      opts.delayMs = parsed;
    } else if (arg.startsWith('--')) {
      throw new Error(`Unknown flag: ${arg}`);
    } else {
      opts.urls.push(arg);
    }
  }
  return opts;
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  const disallowedSet = loadRedirectDisallowed();

  let targetUrls = [];
  let truncatedCount = 0;

  if (opts.gitDiff) {
    const diff = discoverChangedUrlsFromGit(opts.base, opts.head, disallowedSet);
    const ordered = [...diff.added, ...diff.modified, ...diff.deleted];
    if (ordered.length > opts.max) {
      truncatedCount = ordered.length - opts.max;
      targetUrls = ordered.slice(0, opts.max);
    } else {
      targetUrls = ordered;
    }

    const shortRange = diff.range
      ? `${diff.range.base.slice(0, 7)}..${diff.range.head.slice(0, 7)}`
      : 'none';

    if (opts.checkOnly) {
      console.log(`INDEXNOW_CHANGED_COUNT=${targetUrls.length}`);
      if (diff.range) {
        console.log(
          `Range ${shortRange}: ${diff.added.length} added, ${diff.modified.length} modified, ${diff.deleted.length} deleted (streaming cap: ${opts.max}).`
        );
      }
      for (const u of targetUrls) console.log(`  - ${u}`);
      process.exit(0);
    }

    console.log(
      `IndexNow Streaming Mode (git-diff ${shortRange}): ` +
        `${diff.added.length} added, ${diff.modified.length} modified, ${diff.deleted.length} deleted.`
    );
  } else {
    const unique = new Set();
    for (const raw of opts.urls) {
      const norm = normalizeCanonicalUrl(raw, disallowedSet);
      if (!norm) {
        console.warn(`[skip] Non-canonical or disallowed URL ignored: ${raw}`);
        continue;
      }
      unique.add(norm);
    }
    const allExplicit = Array.from(unique);
    if (allExplicit.length > opts.max) {
      truncatedCount = allExplicit.length - opts.max;
      targetUrls = allExplicit.slice(0, opts.max);
    } else {
      targetUrls = allExplicit;
    }

    if (opts.checkOnly) {
      console.log(`INDEXNOW_CHANGED_COUNT=${targetUrls.length}`);
      for (const u of targetUrls) console.log(`  - ${u}`);
      process.exit(0);
    }
  }

  if (targetUrls.length === 0) {
    console.log('No eligible canonical public URLs to stream. Skipping IndexNow ping (0 requests sent).');
    process.exit(0);
  }

  if (truncatedCount > 0) {
    console.log(
      `Streaming cap applied: sending ${targetUrls.length} prioritized URLs now; skipping ${truncatedCount} overflow URL(s) so Bing never flags batch mode.`
    );
  }

  const key = resolveIndexNowKey();

  if (opts.dryRun) {
    console.log(`[DRY RUN] Would stream ${targetUrls.length} URL(s) via single-URL GET (key verified in public/):`);
    for (const u of targetUrls) {
      console.log(`  GET https://api.indexnow.org/indexnow?url=${encodeURIComponent(u)}&key=[verified]&keyLocation=...`);
    }
    process.exit(0);
  }

  console.log(`Streaming ${targetUrls.length} canonical URL(s) individually via GET (${opts.delayMs}ms pacing)...`);

  let accepted = 0;
  let failed = 0;
  let rateLimited = false;
  let keyRejected = false;

  for (let i = 0; i < targetUrls.length; i++) {
    const url = targetUrls[i];
    const result = await streamSingleUrl(url, key);

    if (result.statusCode === 200 || result.statusCode === 202) {
      accepted++;
      console.log(`  [${i + 1}/${targetUrls.length}] HTTP ${result.statusCode} OK: ${url}`);
    } else if (result.statusCode === 429) {
      rateLimited = true;
      failed++;
      console.warn(
        `  [${i + 1}/${targetUrls.length}] HTTP 429 Rate Limited on ${url}. Halting remaining stream immediately.`
      );
      break;
    } else if (result.statusCode === 403) {
      keyRejected = true;
      failed++;
      console.error(
        `  [${i + 1}/${targetUrls.length}] HTTP 403 Key Rejected on ${url}. Halting stream to prevent invalid retries.`
      );
      break;
    } else {
      failed++;
      console.warn(
        `  [${i + 1}/${targetUrls.length}] HTTP ${result.statusCode || 'ERR'} on ${url}${result.body ? ` (${result.body})` : ''}`
      );
    }

    if (i < targetUrls.length - 1) {
      await sleep(opts.delayMs);
    }
  }

  console.log(
    `IndexNow Streaming Summary: ${accepted} accepted, ${failed} failed` +
      `${rateLimited ? ' (stopped early on 429)' : ''}` +
      `${keyRejected ? ' (aborted on 403 key mismatch)' : ''}.`
  );
  process.exit(keyRejected || (accepted === 0 && failed > 0 && !rateLimited) ? 1 : 0);
}

if (require.main === module) {
  main().catch((err) => {
    console.error(`IndexNow Streaming Error: ${err.message}`);
    process.exit(1);
  });
}

module.exports = {
  resolveIndexNowKey,
  normalizeCanonicalUrl,
  discoverChangedUrlsFromGit,
  streamSingleUrl,
};
