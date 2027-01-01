import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');

import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

function stripQuotes(val) {
  return String(val || '').trim().replace(/^['"]|['"]$/g, '').trim();
}

function loadEnvFile(fullPath) {
  if (!fullPath || !fs.existsSync(fullPath)) return {};
  try {
    return dotenv.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch {
    return {};
  }
}

function loadRepoEnv() {
  const merged = {};
  for (const rel of ['.env.production.local', '.env.local']) {
    const parsed = loadEnvFile(path.join(rootDir, rel));
    for (const [k, v] of Object.entries(parsed)) {
      if (stripQuotes(v)) merged[k] = v;
    }
  }
  return merged;
}

function findWranglerToml() {
  const candidates = [
    path.join(os.homedir(), 'AppData', 'Roaming', 'xdg.config', '.wrangler', 'config', 'default.toml'),
    path.join(os.homedir(), '.wrangler', 'config', 'default.toml'),
  ];
  return candidates.find(p => fs.existsSync(p)) || null;
}

async function resolveCloudflareAuth(repoEnv) {
  const envToken = stripQuotes(
    process.env.CLOUDFLARE_API_TOKEN ||
    process.env.CLOUDFLARE_REPORT_API_TOKEN ||
    repoEnv.CLOUDFLARE_API_TOKEN ||
    repoEnv.CLOUDFLARE_REPORT_API_TOKEN
  );
  if (envToken) {
    return { token: envToken, source: 'CLOUDFLARE_API_TOKEN', authError: null };
  }

  const tomlPath = findWranglerToml();
  if (!tomlPath) {
    return {
      token: null,
      source: 'none',
      authError: 'No CLOUDFLARE_API_TOKEN in environment/.env.local and no Wrangler config found.',
    };
  }

  let content = fs.readFileSync(tomlPath, 'utf8');
  const oauthMatch = content.match(/oauth_token\s*=\s*"([^"]+)"/);
  const expMatch = content.match(/expiration_time\s*=\s*"([^"]+)"/);
  const refreshMatch = content.match(/refresh_token\s*=\s*"([^"]+)"/);

  if (!oauthMatch || !oauthMatch[1]) {
    return { token: null, source: 'none', authError: `Missing oauth_token in ${tomlPath}.` };
  }

  const expTime = expMatch ? new Date(expMatch[1]).getTime() : 0;
  if (expTime > 0 && Date.now() <= expTime - 60000) {
    return { token: oauthMatch[1], source: 'wrangler_oauth', authError: null };
  }

  if (!refreshMatch || !refreshMatch[1]) {
    return { token: null, source: 'none', authError: 'Wrangler OAuth token expired and no refresh_token is available.' };
  }

  console.log('Wrangler OAuth token nearing expiration or expired. Attempting refresh...');
  try {
    const body = new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: refreshMatch[1],
      client_id: '54d11594-84e4-41aa-b438-e81b8fa78ee7',
    });
    const res = await fetch('https://dash.cloudflare.com/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: AbortSignal.timeout(15000),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.access_token) {
      console.log('Token refresh successful!');
      const newExp = new Date(Date.now() + (json.expires_in || 3600) * 1000).toISOString();
      content = content
        .replace(/oauth_token\s*=\s*"[^"]+"/, `oauth_token = "${json.access_token}"`)
        .replace(/expiration_time\s*=\s*"[^"]+"/, `expiration_time = "${newExp}"`);
      if (json.refresh_token) {
        content = content.replace(/refresh_token\s*=\s*"[^"]+"/, `refresh_token = "${json.refresh_token}"`);
      }
      fs.writeFileSync(tomlPath, content, 'utf8');
      return { token: json.access_token, source: 'wrangler_oauth_refreshed', authError: null };
    }
    const errCode = json.error || `HTTP_${res.status}`;
    const errDesc = json.error_description || 'Refresh token invalid or expired.';
    return {
      token: null,
      source: 'none',
      authError: `Wrangler OAuth refresh failed (${errCode}): ${errDesc}`,
    };
  } catch (err) {
    return {
      token: null,
      source: 'none',
      authError: `Wrangler OAuth refresh error (${err.name || 'Error'}): ${err.message}`,
    };
  }
}

function formatGraphqlErrors(resJson) {
  if (!resJson || typeof resJson !== 'object') return 'Empty GraphQL response';
  if (Array.isArray(resJson.errors) && resJson.errors.length > 0) {
    return resJson.errors.map(e => e.message || JSON.stringify(e)).join('; ');
  }
  return null;
}

const accountId = '5e9b0584ad0ce1d524a631f1bc650ba2';

const zones = [
  { name: 'richardewing.io', id: '26b036cd0321b744617c0cc041c0f225' },
  { name: 'careerwin.ai', id: '4996d7fe425c0542330b8c2fa1ba8746' },
  { name: 'exogram.ai', id: '2bc6a806c53c976577f7749db8f9e1b1' },
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function runAudit() {
  const repoEnv = loadRepoEnv();
  const cfAuth = await resolveCloudflareAuth(repoEnv);
  let hasDegradedCloudflareAuth = !cfAuth.token;
  const headers = cfAuth.token
    ? { Authorization: 'Bearer ' + cfAuth.token, 'Content-Type': 'application/json' }
    : null;

  const nowIso = new Date().toISOString();
  const ptStr = new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles', dateStyle: 'full', timeStyle: 'short' });
  console.log(`=== FULL EXECUTIVE AUDIT REPORT: ${ptStr.toUpperCase()} (${nowIso} UTC) ===`);
  console.log(`Auth Source: ${cfAuth.source}\n`);

  if (!cfAuth.token) {
    console.log('[CLOUDFLARE_AUTH_BLOCKED]');
    console.log(`  Reason : ${cfAuth.authError}`);
    console.log('  Action : Pillars 1 through 6B skipped (zero-mock guard: no fake 0s emitted).');
    console.log('  Fix 1  : Add CLOUDFLARE_API_TOKEN=<token> to d:/Antigravity_RichardEwing.io/.env.local with:');
    console.log('           Account -> Account Analytics -> Read, Account -> Workers Scripts -> Edit,');
    console.log('           Zone -> Analytics -> Read (All zones), Zone -> Firewall Services -> Edit (All zones)');
    console.log('  Fix 2  : Or run `npx wrangler login` in an interactive terminal.\n');
  } else {

  const dateGeq = new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString().slice(0, 10);
  const qCombined = `
    query GetAllZonesCombined($z1: String!, $z2: String!, $z3: String!, $dateGeq: Date!) {
      viewer {
        z1: zones(filter: { zoneTag: $z1 }) {
          httpRequests1dGroups(filter: { date_geq: $dateGeq }, limit: 16, orderBy: [date_DESC]) {
            dimensions { date }
            sum { requests cachedRequests threats bytes pageViews responseStatusMap { edgeResponseStatus requests } }
            uniq { uniques }
          }
        }
        z2: zones(filter: { zoneTag: $z2 }) {
          httpRequests1dGroups(filter: { date_geq: $dateGeq }, limit: 16, orderBy: [date_DESC]) {
            dimensions { date }
            sum { requests cachedRequests threats bytes pageViews responseStatusMap { edgeResponseStatus requests } }
            uniq { uniques }
          }
        }
        z3: zones(filter: { zoneTag: $z3 }) {
          httpRequests1dGroups(filter: { date_geq: $dateGeq }, limit: 16, orderBy: [date_DESC]) {
            dimensions { date }
            sum { requests cachedRequests threats bytes pageViews responseStatusMap { edgeResponseStatus requests } }
            uniq { uniques }
          }
        }
      }
    }
  `;

  const resCombined = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      query: qCombined,
      variables: { z1: zones[0].id, z2: zones[1].id, z3: zones[2].id, dateGeq },
    }),
  }).then(r => r.json());

  const combinedErr = formatGraphqlErrors(resCombined);
  const dailyAccountTotals = {};
  const domainSummaries = {
    'richardewing.io': { days: {} },
    'careerwin.ai': { days: {} },
    'exogram.ai': { days: {} },
  };
  let sortedDates = [];

  if (combinedErr) {
    hasDegradedCloudflareAuth = true;
    console.log('--- PILLAR 1 & 2: EDGE TRAFFIC & PAGEVIEWS (SKIPPED) ---');
    console.log(`[CLOUDFLARE_GRAPHQL_PERMISSION_ERROR] ${combinedErr}\n`);
  } else {
    const zoneResults = [
      { name: 'richardewing.io', groups: resCombined.data?.viewer?.z1?.[0]?.httpRequests1dGroups || [] },
      { name: 'careerwin.ai', groups: resCombined.data?.viewer?.z2?.[0]?.httpRequests1dGroups || [] },
      { name: 'exogram.ai', groups: resCombined.data?.viewer?.z3?.[0]?.httpRequests1dGroups || [] },
    ];

    for (const zr of zoneResults) {
      for (const g of zr.groups) {
        const d = g.dimensions.date;
        if (!dailyAccountTotals[d]) {
          dailyAccountTotals[d] = { requests: 0, cached: 0, threats: 0, bytes: 0, pageViews: 0, uniques: 0 };
        }
        dailyAccountTotals[d].requests += g.sum.requests;
        dailyAccountTotals[d].cached += g.sum.cachedRequests;
        dailyAccountTotals[d].threats += g.sum.threats;
        dailyAccountTotals[d].bytes += g.sum.bytes;
        dailyAccountTotals[d].pageViews += g.sum.pageViews;
        dailyAccountTotals[d].uniques += g.uniq.uniques;

        domainSummaries[zr.name].days[d] = {
          requests: g.sum.requests,
          cached: g.sum.cachedRequests,
          threats: g.sum.threats,
          bytes: g.sum.bytes,
          pageViews: g.sum.pageViews,
          uniques: g.uniq.uniques,
        };
      }
    }

    console.log('--- PILLAR 1: DAILY EDGE TRAFFIC & CACHING (ACCOUNT-WIDE) ---');
    console.log('Date       | Total Req  | Cached Req (%) | Threats Blocked | Bandwidth (MB) | Pageviews');
    console.log('-----------+------------+----------------+-----------------+----------------+----------');
    sortedDates = Object.keys(dailyAccountTotals).sort();
    for (const d of sortedDates) {
      const day = dailyAccountTotals[d];
      const cPct = day.requests > 0 ? ((day.cached / day.requests) * 100).toFixed(1) + '%' : '0.0%';
      const mb = (day.bytes / (1024 * 1024)).toFixed(1);
      console.log(
        `${d} | ${String(day.requests).padStart(10)} | ${cPct.padStart(14)} | ${String(day.threats).padStart(15)} | ${mb.padStart(14)} | ${String(day.pageViews).padStart(9)}`
      );
    }

    console.log('\n--- PILLAR 2: RECENT CLOUDFLARE EDGE PAGEVIEWS & UNIQUES (INCLUDES UNFLAGGED BOTS) ---');
    const todayUtcStr = new Date().toISOString().slice(0, 10);
    const elapsedUtcHours = ((Date.now() - Date.parse(todayUtcStr + 'T00:00:00Z')) / 3600000).toFixed(1);
    const targetDays = sortedDates.slice(-7);
    for (const td of targetDays) {
      const label = td === todayUtcStr
        ? ` (Live UTC Pacing: ${elapsedUtcHours}h elapsed)`
        : ` (${td} Full UTC Day CLOSED)`;
      console.log(`\nDate: ${td}${label}`);
      let dayPvs = 0;
      let dayUniques = 0;
      for (const z of zones) {
        const stats = domainSummaries[z.name]?.days[td] || { pageViews: 0, uniques: 0, requests: 0 };
        dayPvs += stats.pageViews;
        dayUniques += stats.uniques;
        console.log(`  ${z.name.padEnd(16)}: ${String(stats.pageViews).padStart(5)} pageviews | ${String(stats.uniques).padStart(5)} unique visitors | (${stats.requests.toLocaleString()} total reqs)`);
      }
      console.log(`  Ecosystem Total : ${dayPvs.toLocaleString()} pageviews | ${dayUniques.toLocaleString()} unique visitors`);
    }
  }

  await sleep(400);

  console.log('\n--- PILLAR 3: WORKER COMPUTE & LIVE FINANCIAL QUOTA (CYCLE ANCHOR: 2ND UTC) ---');
  const nowUtc = new Date();
  let cycleYear = nowUtc.getUTCFullYear();
  let cycleMonth = nowUtc.getUTCMonth();
  if (nowUtc.getUTCDate() < 2) {
    cycleMonth -= 1;
    if (cycleMonth < 0) {
      cycleMonth = 11;
      cycleYear -= 1;
    }
  }
  const cycleStartDate = new Date(Date.UTC(cycleYear, cycleMonth, 2, 0, 0, 0));
  const nextCycleDate = new Date(Date.UTC(cycleMonth === 11 ? cycleYear + 1 : cycleYear, (cycleMonth + 1) % 12, 2, 0, 0, 0));
  const cycleStartIso = cycleStartDate.toISOString();
  const cycleStartDateOnly = cycleStartIso.slice(0, 10);
  const todayDateOnly = nowUtc.toISOString().slice(0, 10);
  const todayStartIso = todayDateOnly + 'T00:00:00Z';
  const todayElapsedHours = Math.max(0.05, (Date.now() - Date.parse(todayStartIso)) / 3600000);
  const past24hForCpu = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const past12hForCpu = new Date(Date.now() - 12 * 3600 * 1000).toISOString();
  const past6hForCpu = new Date(Date.now() - 6 * 3600 * 1000).toISOString();
  const remainingCycleDays = Math.max(0.01, (nextCycleDate.getTime() - Date.now()) / (24 * 3600 * 1000));

  const scripts = ['richardewing-io', 'careerwin-app', 'exogram-www'];
  let totalCycleReqs = 0;
  let totalCycleCpuMs = 0;
  let total24hCpuMs = 0;
  let total12hCpuMs = 0;
  let total6hCpuMs = 0;
  let total1hCpuMs = 0;
  let totalTodayCpuMs = 0;

  const deployTimestamps = {};
  await Promise.all(scripts.map(async s => {
    try {
      const dRes = await fetch(`https://api.cloudflare.com/client/v4/accounts/${accountId}/workers/scripts/${s}/deployments`, {
        headers,
        signal: AbortSignal.timeout(8000),
      }).then(r => r.json());
      deployTimestamps[s] = dRes.result?.deployments?.[0]?.created_on || 'unknown';
    } catch {
      deployTimestamps[s] = 'unknown';
    }
  }));

  const qAllScripts = `
    query GetAllScriptsUsage($accountId: String!, $cycleStart: String!, $dStart: Date!, $dEnd: Date!, $todayStart: String!, $since24h: String!, $since12h: String!, $since6h: String!, $postIso: String!, $past1h: String!, $nowIso: String!) {
      viewer {
        accounts(filter: { accountTag: $accountId }) {
          cycle: workersInvocationsAdaptive(filter: { datetime_geq: $cycleStart, datetime_leq: $nowIso }, limit: 25) {
            dimensions { scriptName }
            sum { requests subrequests cpuTimeUs errors }
          }
          daily: workersInvocationsAdaptive(filter: { date_geq: $dStart, date_leq: $dEnd }, limit: 150) {
            dimensions { date scriptName }
            sum { requests cpuTimeUs errors }
          }
          today: workersInvocationsAdaptive(filter: { datetime_geq: $todayStart, datetime_leq: $nowIso }, limit: 25) {
            dimensions { scriptName }
            sum { requests cpuTimeUs errors }
            quantiles { cpuTimeP50 }
          }
          last24h: workersInvocationsAdaptive(filter: { datetime_geq: $since24h, datetime_leq: $nowIso }, limit: 25) {
            dimensions { scriptName }
            sum { requests cpuTimeUs errors }
          }
          last12h: workersInvocationsAdaptive(filter: { datetime_geq: $since12h, datetime_leq: $nowIso }, limit: 25) {
            dimensions { scriptName }
            sum { requests cpuTimeUs errors }
          }
          last6h: workersInvocationsAdaptive(filter: { datetime_geq: $since6h, datetime_leq: $nowIso }, limit: 25) {
            dimensions { scriptName }
            sum { requests cpuTimeUs errors }
          }
          post: workersInvocationsAdaptive(filter: { datetime_geq: $postIso, datetime_leq: $nowIso }, limit: 25) {
            dimensions { scriptName }
            sum { requests cpuTimeUs errors }
          }
          h1: workersInvocationsAdaptive(filter: { datetime_geq: $past1h, datetime_leq: $nowIso }, limit: 25) {
            dimensions { scriptName }
            sum { requests cpuTimeUs errors }
          }
        }
      }
    }
  `;
  const postDeployIso = new Date(Math.max(Date.parse('2026-11-07T18:00:00Z'), Date.now() - 28 * 86400 * 1000)).toISOString();
  const postDeployHours = Math.max(0.1, (Date.now() - Date.parse(postDeployIso)) / 3600000);
  const elapsedCycleDays = Math.max(0.01, (Date.now() - cycleStartDate.getTime()) / (24 * 3600 * 1000));
  const past1h = new Date(Date.now() - 3600 * 1000).toISOString();
  const cpuNowIso = new Date().toISOString();

  await sleep(600);
  const resAllScripts = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      query: qAllScripts,
      variables: {
        accountId,
        cycleStart: cycleStartIso,
        dStart: cycleStartDateOnly,
        dEnd: todayDateOnly,
        todayStart: todayStartIso,
        since24h: past24hForCpu,
        since12h: past12hForCpu,
        since6h: past6hForCpu,
        postIso: postDeployIso,
        past1h,
        nowIso: cpuNowIso,
      },
    }),
  }).then(r => r.json());

  const scriptsErr = formatGraphqlErrors(resAllScripts);
  if (scriptsErr) {
    hasDegradedCloudflareAuth = true;
    console.log(`  [CLOUDFLARE_GRAPHQL_PERMISSION_ERROR] ${scriptsErr}`);
  } else {
  const acctWorkers = resAllScripts.data?.viewer?.accounts?.[0] || {};
  const sumByScript = (rows, name) => {
    const out = { requests: 0, cpuTimeUs: 0, errors: 0 };
    for (const r of rows || []) {
      if (r.dimensions?.scriptName === name) {
        out.requests += r.sum?.requests || 0;
        out.cpuTimeUs += r.sum?.cpuTimeUs || 0;
        out.errors += r.sum?.errors || 0;
      }
    }
    return out;
  };

  const cycleCpuMsByScript = {};
  for (const s of scripts) {
    const sum = sumByScript(acctWorkers.cycle, s);
    const tRow = (acctWorkers.today || []).find(r => r.dimensions?.scriptName === s);
    const s24 = sumByScript(acctWorkers.last24h, s);
    const s12 = sumByScript(acctWorkers.last12h, s);
    const s6 = sumByScript(acctWorkers.last6h, s);
    const hSum = sumByScript(acctWorkers.h1, s);
    const cpuMs = sum.cpuTimeUs / 1000;
    cycleCpuMsByScript[s] = Math.round(cpuMs);
    const tCpuMs = (tRow?.sum?.cpuTimeUs || 0) / 1000;
    const p50Ms = (tRow?.quantiles?.cpuTimeP50 || 0) / 1000;
    const cpu24Ms = s24.cpuTimeUs / 1000;
    const cpu12Ms = s12.cpuTimeUs / 1000;
    const cpu6Ms = s6.cpuTimeUs / 1000;
    const cpu1hMs = hSum.cpuTimeUs / 1000;
    totalCycleReqs += sum.requests;
    totalCycleCpuMs += cpuMs;
    totalTodayCpuMs += tCpuMs;
    total24hCpuMs += cpu24Ms;
    total12hCpuMs += cpu12Ms;
    total6hCpuMs += cpu6Ms;
    total1hCpuMs += cpu1hMs;
    const todayPaceM = (((tCpuMs / todayElapsedHours) * 24) / 1e6).toFixed(3);
    const avgCpuMs = sum.requests > 0 ? (cpuMs / sum.requests).toFixed(1) : '0.0';
    const avg24Ms = s24.requests > 0 ? (cpu24Ms / s24.requests).toFixed(1) : '0.0';
    console.log(
      `  ${s.padEnd(18)}: ${sum.requests.toLocaleString().padStart(8)} cycle reqs | ${(cpuMs / 1e6).toFixed(3).padStart(6)}M cycle CPU ms (${avgCpuMs} ms/req) | Today pace: ${todayPaceM}M/day (P50: ${p50Ms.toFixed(1)}ms) | 24h: ${(cpu24Ms / 1e6).toFixed(2)}M ms (${avg24Ms} ms/req) | ${hSum.errors} 60m errs / ${s24.errors} 24h errs / ${sum.errors} cycle errs | Deploy: ${deployTimestamps[s]}`
    );
  }

  console.log('\n  [Git-vs-Live Deploy Sync Check (15m build/commit grace)]');
  const repoSyncMap = [
    { worker: 'richardewing-io', repo: rootDir, ref: 'origin/main' },
    { worker: 'careerwin-app', repo: 'D:/Antigravity_CareerWin/careerwin-app', ref: 'origin/master' },
    { worker: 'exogram-www', repo: 'D:/Antigravity_MNEMOSYNE', ref: 'origin/main' },
  ];
  for (const item of repoSyncMap) {
    try {
      if (!fs.existsSync(path.join(item.repo, '.git'))) {
        console.log(`    ${item.worker.padEnd(18)}: SKIPPED (local repo unavailable)`);
        continue;
      }
      const gitLine = execFileSync('git', ['-C', item.repo, 'log', '-1', '--format=%h|%cI', item.ref], {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
      const [sha, gitIso] = gitLine.split('|');
      const gitMs = Date.parse(gitIso || '');
      const deployIso = deployTimestamps[item.worker];
      const deployMs = Date.parse(deployIso || '');
      if (Number.isFinite(gitMs) && Number.isFinite(deployMs)) {
        const driftMs = gitMs - deployMs;
        const statusLabel = driftMs > 15 * 60 * 1000
          ? `DRIFT ALERT (${Math.round(driftMs / 60000)}m behind ${item.ref} ${sha})`
          : `SYNCED (${sha})`;
        console.log(`    ${item.worker.padEnd(18)}: ${statusLabel} | git: ${gitIso} | live: ${deployIso}`);
      } else {
        console.log(`    ${item.worker.padEnd(18)}: UNKNOWN (git: ${sha || 'n/a'} | live: ${deployIso})`);
      }
    } catch {
      console.log(`    ${item.worker.padEnd(18)}: SKIPPED (git lookup failed)`);
    }
  }

  const remainingFreeMs = Math.max(0, 30_000_000 - totalCycleCpuMs);
  const zeroOverageCapMs = remainingFreeMs / remainingCycleDays;
  const cpuOverageMs = Math.max(0, totalCycleCpuMs - 30_000_000);
  const reqOverage = Math.max(0, totalCycleReqs - 10_000_000);
  const cpuOverageUsd = (cpuOverageMs / 1_000_000) * 0.02;
  const reqOverageUsd = (reqOverage / 1_000_000) * 0.30;
  const projectedCycleEndCpuMs = totalCycleCpuMs + remainingCycleDays * total24hCpuMs;
  const projectedCycleBill =
    5.0 +
    (Math.max(0, projectedCycleEndCpuMs - 30_000_000) / 1_000_000) * 0.02 +
    reqOverageUsd;
  const marginal24hBurnUsd =
    totalCycleCpuMs >= 30_000_000
      ? (total24hCpuMs / 1_000_000) * 0.02
      : Math.max(0, ((total24hCpuMs - 1_000_000) / 1_000_000) * 0.02);
  const paceTodayDaily = (totalTodayCpuMs / todayElapsedHours) * 24;
  const pace12hDaily = total12hCpuMs * 2;
  const pace6hDaily = total6hCpuMs * 4;
  const pace1hDaily = total1hCpuMs * 24;
  const paceFlag =
    total24hCpuMs > 1_000_000
      ? `[BUDGET PACE ALERT: ${(total24hCpuMs / 1e6).toFixed(3)}M ms/day > 1.000M ms/day cap]`
      : `[ON BUDGET: ${(total24hCpuMs / 1e6).toFixed(3)}M ms/day <= 1.000M ms/day cap]`;

  console.log('---------------------------------------------------------------------------------');
  console.log(`  Billing Cycle Window      : ${cycleStartDateOnly} to ${nextCycleDate.toISOString().slice(0, 10)} (${remainingCycleDays.toFixed(2)} days remaining)`);
  console.log(`  Cycle Requests Used       : ${totalCycleReqs.toLocaleString()} of 10,000,000 (${((totalCycleReqs / 10_000_000) * 100).toFixed(2)}%)`);
  console.log(`  Cycle CPU Time Used       : ${(totalCycleCpuMs / 1e6).toFixed(2)}M ms of 30.00M ms (${((totalCycleCpuMs / 30_000_000) * 100).toFixed(1)}%)`);
  console.log(`  Remaining Free CPU        : ${(remainingFreeMs / 1e6).toFixed(2)}M ms (${(zeroOverageCapMs / 1e6).toFixed(3)}M/day zero-overage cap)`);
  console.log(`  Unbilled Usage Overage    : $${(cpuOverageUsd + reqOverageUsd).toFixed(2)} ($${cpuOverageUsd.toFixed(2)} CPU + $${reqOverageUsd.toFixed(2)} reqs; $5.00 base prepaid on 2nd)`);
  console.log(`  Trailing 60m CPU Pace     : ${(pace1hDaily / 1e6).toFixed(3)}M ms/day`);
  console.log(`  Trailing 6h CPU Pace      : ${(pace6hDaily / 1e6).toFixed(3)}M ms/day`);
  console.log(`  Trailing 12h CPU Pace     : ${(pace12hDaily / 1e6).toFixed(3)}M ms/day`);
  console.log(`  Today UTC (${todayElapsedHours.toFixed(1)}h) Pace    : ${(paceTodayDaily / 1e6).toFixed(3)}M ms/day`);
  console.log(`  Trailing 24h CPU Pace     : ${(total24hCpuMs / 1e6).toFixed(3)}M ms/day ($${marginal24hBurnUsd.toFixed(2)}/day marginal) ${paceFlag}`);
  console.log(`  End-of-Cycle Overage Est. : $${Math.max(0, projectedCycleBill - 5.0).toFixed(2)} overage (+ $5.00 next month base = $${projectedCycleBill.toFixed(2)})`);

  const cycleDailyAvgMs = totalCycleCpuMs / elapsedCycleDays;
  const cpuVerdict = ms => (ms <= 1_000_000 ? 'UNDER 1.000M/day' : 'OVER 1.000M/day');
  console.log('\n  [1.00M MS/DAY CPU BUDGET VERDICT]');
  console.log(`    Cycle Daily Avg (${elapsedCycleDays.toFixed(2)}d) : ${(cycleDailyAvgMs / 1e6).toFixed(3)}M ms/day -> ${cpuVerdict(cycleDailyAvgMs)}`);
  console.log(`    Trailing 24h              : ${(total24hCpuMs / 1e6).toFixed(3)}M ms/day -> ${cpuVerdict(total24hCpuMs)}`);
  console.log(`    Today UTC Pace (${todayElapsedHours.toFixed(1)}h)     : ${(paceTodayDaily / 1e6).toFixed(3)}M ms/day -> ${cpuVerdict(paceTodayDaily)}`);
  console.log(`    Zero-Overage Daily Cap    : ${(zeroOverageCapMs / 1e6).toFixed(3)}M ms/day across ${remainingCycleDays.toFixed(2)} remaining days`);

  const monthlyPlanCapMs = 30_000_000;
  const exactCycleCpuUsedMs = Math.round(totalCycleCpuMs);
  const exactRemainingFreeMs = Math.max(0, monthlyPlanCapMs - exactCycleCpuUsedMs);
  const exactRemainingFreePct = ((exactRemainingFreeMs / monthlyPlanCapMs) * 100).toFixed(2);
  const safeDailyCapRemainingMs = Math.floor(exactRemainingFreeMs / remainingCycleDays);
  const exact24hPaceMs = Math.round(total24hCpuMs);
  const projectedRestOfCycleBurnMs = Math.round(remainingCycleDays * total24hCpuMs);
  const projectedCycleEndExactMs = exactCycleCpuUsedMs + projectedRestOfCycleBurnMs;
  const projectedResetBufferMs = monthlyPlanCapMs - projectedCycleEndExactMs;
  const resetDateLabel = nextCycleDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const projectedResetBufferStr =
    projectedResetBufferMs >= 0
      ? `+${projectedResetBufferMs.toLocaleString()} ms unused`
      : `-${Math.abs(projectedResetBufferMs).toLocaleString()} ms overage`;
  const perWorkerExactStr = scripts
    .map(s => `${s}: ${(cycleCpuMsByScript[s] || 0).toLocaleString()} ms`)
    .join(' | ');

  console.log('\n  [EXACT MILLISECOND CYCLE LEDGER & REST-OF-CYCLE PROJECTION]');
  console.log(`    Monthly Plan Cap             : ${monthlyPlanCapMs.toLocaleString()} ms`);
  console.log(`    Exact Cycle CPU Used         : ${exactCycleCpuUsedMs.toLocaleString()} ms (${perWorkerExactStr})`);
  console.log(`    Remaining Free Balance       : ${exactRemainingFreeMs.toLocaleString()} ms (${exactRemainingFreePct}%)`);
  console.log(`    Safe Daily Cap Remaining     : ${safeDailyCapRemainingMs.toLocaleString()} ms/day (${remainingCycleDays.toFixed(2)} days remaining)`);
  console.log(`    Projected Rest-of-Cycle Burn : ${projectedRestOfCycleBurnMs.toLocaleString()} ms (at ${exact24hPaceMs.toLocaleString()} ms/day 24h pace)`);
  console.log(`    Projected ${resetDateLabel} Reset Buffer : ${projectedResetBufferStr} (est. end: ${projectedCycleEndExactMs.toLocaleString()} ms)`);

  console.log('\n  [Daily Cycle CPU Totals (UTC)]');
  const dailyCpuTotals = {};
  for (const r of acctWorkers.daily || []) {
    if (!scripts.includes(r.dimensions?.scriptName)) continue;
    const dt = r.dimensions.date;
    if (!dailyCpuTotals[dt]) dailyCpuTotals[dt] = { cpuMs: 0, reqs: 0 };
    dailyCpuTotals[dt].cpuMs += (r.sum?.cpuTimeUs || 0) / 1000;
    dailyCpuTotals[dt].reqs += r.sum?.requests || 0;
  }
  for (const dt of Object.keys(dailyCpuTotals).sort()) {
    const row = dailyCpuTotals[dt];
    const tag = dt === todayDateOnly ? ` (${todayElapsedHours.toFixed(1)}h)` : ' (Closed)';
    console.log(`    ${dt}${tag.padEnd(9)} | ${(row.cpuMs / 1e6).toFixed(3)}M ms | ${row.reqs.toLocaleString()} reqs`);
  }

  console.log(`\n  [Post-Shield Telemetry since ${postDeployIso} (${postDeployHours.toFixed(2)}h elapsed)]`);
  let postTotalCpuMs = 0;
  for (const s of scripts) {
    const pSum = sumByScript(acctWorkers.post, s);
    const hSum = sumByScript(acctWorkers.h1, s);
    const pCpuMs = pSum.cpuTimeUs / 1000;
    const hCpuMs = hSum.cpuTimeUs / 1000;
    postTotalCpuMs += pCpuMs;
    const pAvg = pSum.requests > 0 ? (pCpuMs / pSum.requests).toFixed(1) : '0.0';
    const hAvg = hSum.requests > 0 ? (hCpuMs / hSum.requests).toFixed(1) : '0.0';
    console.log(
      `    ${s.padEnd(16)}: ${String(pSum.requests).padStart(6)} reqs | ${(pCpuMs / 1000).toFixed(1).padStart(7)}k CPU ms (${pAvg} ms/req) | Last 60m: ${hSum.requests} reqs, ${(hCpuMs / 1000).toFixed(1)}k ms (${hAvg} ms/req, ${hSum.errors} errs)`
    );
  }
  const postDailyRunRateMs = (postTotalCpuMs / postDeployHours) * 24;
  console.log(`    Post-Shield Combined Run Rate: ${(postDailyRunRateMs / 1e6).toFixed(3)}M CPU ms/day ($${((postDailyRunRateMs / 1e6) * 0.02).toFixed(3)}/day marginal)`);
  }

  await sleep(700);

  const past24h = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const past16h = new Date(Date.now() - 16 * 3600 * 1000).toISOString();
  const qUnified = `
    query GetUnified24h($accountId: String!, $z1: String!, $z2: String!, $z3: String!, $since: String!, $since16h: String!) {
      viewer {
        accounts(filter: { accountTag: $accountId }) {
          hourly: workersInvocationsAdaptive(filter: { datetime_geq: $since16h }, limit: 150, orderBy: [datetimeHour_ASC]) {
            dimensions { datetimeHour scriptName }
            sum { requests cpuTimeUs errors }
          }
        }
        z1: zones(filter: { zoneTag: $z1 }) {
          top: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, edgeResponseStatus: 200, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
            count dimensions { clientRequestPath }
          }
          geo: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, requestSource: "eyeball" }, limit: 10, orderBy: [count_DESC]) {
            count dimensions { clientCountryName }
          }
          sched: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, clientRequestPath: "/schedule", requestSource: "eyeball" }, limit: 25, orderBy: [count_DESC]) {
            count dimensions { clientCountryName clientDeviceType }
          }
          funnel: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, edgeResponseStatus: 200, requestSource: "eyeball", OR: [{ clientRequestPath_like: "/compare/%" }, { clientRequestPath_like: "/advisory/%" }] }, limit: 25, orderBy: [count_DESC]) {
            count dimensions { clientRequestPath }
          }
        }
        z2: zones(filter: { zoneTag: $z2 }) {
          top: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, edgeResponseStatus: 200, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
            count dimensions { clientRequestPath }
          }
          geo: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, requestSource: "eyeball" }, limit: 10, orderBy: [count_DESC]) {
            count dimensions { clientCountryName }
          }
        }
        z3: zones(filter: { zoneTag: $z3 }) {
          top: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, edgeResponseStatus: 200, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
            count dimensions { clientRequestPath }
          }
          geo: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, requestSource: "eyeball" }, limit: 10, orderBy: [count_DESC]) {
            count dimensions { clientCountryName }
          }
        }
      }
    }
  `;

  const resUnified = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      query: qUnified,
      variables: { accountId, z1: zones[0].id, z2: zones[1].id, z3: zones[2].id, since: past24h, since16h: past16h },
    }),
  }).then(r => r.json());

  const unifiedErr = formatGraphqlErrors(resUnified);
  if (unifiedErr) {
    hasDegradedCloudflareAuth = true;
    console.log(`\n  [CLOUDFLARE_GRAPHQL_PERMISSION_ERROR] Unified 24h / Pillars 4-6 skipped: ${unifiedErr}`);
  } else {
  const uViewer = resUnified.data?.viewer || {};
  console.log('\n  [Hourly Worker CPU Curve - Past 16h UTC]');
  const byHour = {};
  for (const r of uViewer.accounts?.[0]?.hourly || []) {
    const h = r.dimensions.datetimeHour;
    const s = r.dimensions.scriptName;
    if (!byHour[h]) byHour[h] = {};
    if (!byHour[h][s]) byHour[h][s] = { reqs: 0, cpuMs: 0, errs: 0 };
    byHour[h][s].reqs += r.sum.requests;
    byHour[h][s].cpuMs += r.sum.cpuTimeUs / 1000;
    byHour[h][s].errs += r.sum.errors;
  }
  for (const h of Object.keys(byHour).sort()) {
    const rw = byHour[h]['richardewing-io'] || { reqs: 0, cpuMs: 0 };
    const cw = byHour[h]['careerwin-app'] || { reqs: 0, cpuMs: 0 };
    const ex = byHour[h]['exogram-www'] || { reqs: 0, cpuMs: 0 };
    const tot = rw.cpuMs + cw.cpuMs + ex.cpuMs;
    console.log(
      `    ${h} | TOT: ${(tot / 1000).toFixed(1).padStart(6)}k ms | RW: ${(rw.cpuMs / 1000).toFixed(1).padStart(5)}k (${String(rw.reqs).padStart(4)}r) | CW: ${(cw.cpuMs / 1000).toFixed(1).padStart(5)}k (${String(cw.reqs).padStart(3)}r) | EX: ${(ex.cpuMs / 1000).toFixed(1).padStart(5)}k (${String(ex.reqs).padStart(3)}r)`
    );
  }

  console.log('\n--- PILLAR 4: TOP EDGE HTML LOAD ROUTES ACROSS ALL DOMAINS (PAST 24H EYEBALL, INCLUDES UNFLAGGED BOTS) ---');
  for (const [alias, z] of [['z1', zones[0]], ['z2', zones[1]], ['z3', zones[2]]]) {
    console.log(`\n  [${z.name} - Top Edge HTML Loads (24h Eyeball Source)]`);
    const raw = uViewer[alias]?.[0]?.top || [];
    const clean = raw.filter(item => {
      const p = item.dimensions.clientRequestPath;
      return !p.includes('.') && !p.startsWith('/_next') && !p.startsWith('/cdn-cgi') && !p.startsWith('/api/');
    });
    clean.slice(0, 15).forEach(item => {
      console.log(`  ${String(item.count).padStart(5)} edge HTML loads : ${item.dimensions.clientRequestPath}`);
    });
  }

  console.log('\n--- PILLAR 5: TOP GEOGRAPHIC TRAFFIC (PAST 24H EYEBALL EDGE LOADS) ---');
  for (const [alias, z] of [['z1', zones[0]], ['z2', zones[1]], ['z3', zones[2]]]) {
    console.log(`\n  [${z.name} - Top Countries (24h Eyeball Edge Loads)]`);
    const geos = uViewer[alias]?.[0]?.geo || [];
    for (const g of geos) {
      console.log(`  ${String(g.count).padStart(5)} pageviews : ${g.dimensions.clientCountryName}`);
    }
  }

  console.log('\n--- PILLAR 6: SCHEDULE PAGE EXACT BREAKDOWN (PAST 24 HOURS) ---');
  const schedGroups = uViewer.z1?.[0]?.sched || [];
  let totalSchedPvs = 0;
  for (const sg of schedGroups) {
    totalSchedPvs += sg.count;
    console.log(`  ${String(sg.count).padStart(4)} pageviews : /schedule [${sg.dimensions.clientCountryName} - ${sg.dimensions.clientDeviceType}]`);
  }
  console.log(`  Total Exact /schedule Views (24h): ${totalSchedPvs}`);
  console.log('  [Top Advisory & Comparison Funnel Views (24h Eyeball)]');
  const funnelGroups = uViewer.z1?.[0]?.funnel || [];
  if (funnelGroups.length === 0) {
    console.log('    0 /compare or /advisory eyeball views recorded in past 24h.');
  } else {
    for (const fg of funnelGroups.slice(0, 15)) {
      console.log(`    ${String(fg.count).padStart(4)} views : ${fg.dimensions.clientRequestPath}`);
    }
  }
  }

  console.log('\n--- PILLAR 6B: WAF 403 BLOCKS & VERIFIED SEARCH/AI CRAWLERS (24H) ---');
  try {
    const botNowIso = new Date().toISOString();
    const botSinceIso = new Date(Date.parse(botNowIso) - (24 * 3600 - 60) * 1000).toISOString();
    const qWafBots = `
      query GetWafAndCrawlers($z1: String!, $z2: String!, $z3: String!, $since: String!, $nowIso: String!) {
        viewer {
          z1: zones(filter: { zoneTag: $z1 }) {
            status: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso }, limit: 50) {
              count dimensions { edgeResponseStatus }
            }
            verified: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, verifiedBotCategory_neq: "" }, limit: 2000) {
              count dimensions { userAgent verifiedBotCategory edgeResponseStatus edgeResponseContentTypeName }
            }
            extraBots: httpRequestsAdaptiveGroups(
              filter: {
                datetime_geq: $since, datetime_leq: $nowIso,
                clientRequestHTTPHost_in: ["richardewing.io", "www.richardewing.io"],
                OR: [{ userAgent_like: "%PerplexityBot%" }, { userAgent_like: "%Claude-SearchBot%" }]
              },
              limit: 500
            ) {
              count dimensions { userAgent clientRequestPath edgeResponseStatus edgeResponseContentTypeName }
            }
          }
          z2: zones(filter: { zoneTag: $z2 }) {
            status: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso }, limit: 50) {
              count dimensions { edgeResponseStatus }
            }
            verified: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, verifiedBotCategory_neq: "" }, limit: 2000) {
              count dimensions { userAgent verifiedBotCategory edgeResponseStatus edgeResponseContentTypeName }
            }
            extraBots: httpRequestsAdaptiveGroups(
              filter: {
                datetime_geq: $since, datetime_leq: $nowIso,
                clientRequestHTTPHost_in: ["careerwin.ai", "www.careerwin.ai"],
                OR: [{ userAgent_like: "%PerplexityBot%" }, { userAgent_like: "%Claude-SearchBot%" }]
              },
              limit: 500
            ) {
              count dimensions { userAgent clientRequestPath edgeResponseStatus edgeResponseContentTypeName }
            }
          }
          z3: zones(filter: { zoneTag: $z3 }) {
            status: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso }, limit: 50) {
              count dimensions { edgeResponseStatus }
            }
            verified: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, verifiedBotCategory_neq: "" }, limit: 2000) {
              count dimensions { userAgent verifiedBotCategory edgeResponseStatus edgeResponseContentTypeName }
            }
            extraBots: httpRequestsAdaptiveGroups(
              filter: {
                datetime_geq: $since, datetime_leq: $nowIso,
                clientRequestHTTPHost_in: ["exogram.ai", "www.exogram.ai", "docs.exogram.ai"],
                OR: [{ userAgent_like: "%PerplexityBot%" }, { userAgent_like: "%Claude-SearchBot%" }]
              },
              limit: 500
            ) {
              count dimensions { userAgent clientRequestPath edgeResponseStatus edgeResponseContentTypeName }
            }
          }
        }
      }
    `;
    const resWaf = await fetch('https://api.cloudflare.com/client/v4/graphql', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        query: qWafBots,
        variables: { z1: zones[0].id, z2: zones[1].id, z3: zones[2].id, since: botSinceIso, nowIso: botNowIso },
      }),
    }).then(r => r.json());

    const wafErr = formatGraphqlErrors(resWaf);
    if (wafErr) {
      hasDegradedCloudflareAuth = true;
      console.log(`  [CLOUDFLARE_GRAPHQL_PERMISSION_ERROR] ${wafErr}`);
    } else {
    const trackedBots = ['bingbot', 'OAI-SearchBot', 'Applebot', 'Googlebot', 'ChatGPT-User', 'PerplexityBot', 'Claude-SearchBot'];
    let totalWafReqs = 0;
    let totalWaf403 = 0;

    for (const [alias, z] of [['z1', zones[0]], ['z2', zones[1]], ['z3', zones[2]]]) {
      const zNode = resWaf.data?.viewer?.[alias]?.[0] || {};
      let zTotal = 0;
      let z403 = 0;
      for (const st of zNode.status || []) {
        zTotal += st.count || 0;
        if (st.dimensions?.edgeResponseStatus === 403) z403 += st.count || 0;
      }
      totalWafReqs += zTotal;
      totalWaf403 += z403;
      const pct = zTotal > 0 ? ((z403 / zTotal) * 100).toFixed(1) : '0.0';
      console.log(`  WAF ${z.name.padEnd(16)}: ${String(zTotal.toLocaleString()).padStart(7)} edge reqs | ${String(z403.toLocaleString()).padStart(6)} blocked 403 (${pct}%)`);

      const botMap = {};
      for (const row of zNode.verified || []) {
        const ua = (row.dimensions?.userAgent || '').toLowerCase();
        const name = trackedBots.find(b => ua.includes(b.toLowerCase()));
        if (!name) continue;
        if (!botMap[name]) botMap[name] = { ok200: 0, html200: 0, err403: 0 };
        if (row.dimensions.edgeResponseStatus === 200) {
          botMap[name].ok200 += row.count;
          if (row.dimensions.edgeResponseContentTypeName === 'html') botMap[name].html200 += row.count;
        } else if (row.dimensions.edgeResponseStatus === 403) {
          botMap[name].err403 += row.count;
        }
      }
      for (const row of zNode.extraBots || []) {
        const p = row.dimensions?.clientRequestPath || '';
        if (/(\.env|wp-config|\.git|actuator|phpinfo|\.travis|\.gitlab-ci|docker-compose|terraform|database\.json|environment\.js|debug\/vars|token\.json|security\.txt)/i.test(p)) continue;
        const ua = (row.dimensions?.userAgent || '').toLowerCase();
        const name = ['PerplexityBot', 'Claude-SearchBot'].find(b => ua.includes(b.toLowerCase()));
        if (!name) continue;
        if (!botMap[name]) botMap[name] = { ok200: 0, html200: 0, err403: 0 };
        if (row.dimensions.edgeResponseStatus === 200) {
          botMap[name].ok200 += row.count;
          if (row.dimensions.edgeResponseContentTypeName === 'html') botMap[name].html200 += row.count;
        } else if (row.dimensions.edgeResponseStatus === 403) {
          botMap[name].err403 += row.count;
        }
      }
      const botLine = Object.entries(botMap)
        .sort((a, b) => b[1].ok200 - a[1].ok200)
        .map(([n, v]) => `${n}: ${v.ok200} (${v.html200} HTML, ${v.err403} 403s)`)
        .join(' | ');
      if (botLine) console.log(`    Crawlers: ${botLine}`);
    }
    console.log(`  WAF Ecosystem Total: ${totalWafReqs.toLocaleString()} edge reqs | ${totalWaf403.toLocaleString()} blocked 403`);
    }

    await sleep(400);
    console.log('\n  [24-HOUR ATTACK, ANOMALY & PATCH READINESS DIGEST]');
    try {
      const atkNowIso = new Date().toISOString();
      const atkSinceIso = new Date(Date.parse(atkNowIso) - (24 * 3600 - 60) * 1000).toISOString();
      const qAttackDigest = `
        query GetAttackAnomalyDigest($z1: String!, $z2: String!, $z3: String!, $since: String!, $nowIso: String!) {
          viewer {
            z1: zones(filter: { zoneTag: $z1 }) {
              err5xx: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus_geq: 500, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
              probes403: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus: 403, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
              probes401405: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus_in: [401, 405], requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
            }
            z2: zones(filter: { zoneTag: $z2 }) {
              err5xx: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus_geq: 500, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
              probes403: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus: 403, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
              probes401405: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus_in: [401, 405], requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
            }
            z3: zones(filter: { zoneTag: $z3 }) {
              err5xx: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus_geq: 500, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
              probes403: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus: 403, requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
              probes401405: httpRequestsAdaptiveGroups(filter: { datetime_geq: $since, datetime_leq: $nowIso, edgeResponseStatus_in: [401, 405], requestSource: "eyeball" }, limit: 100, orderBy: [count_DESC]) {
                count dimensions { clientRequestPath clientRequestHTTPMethodName edgeResponseStatus clientCountryName userAgent }
              }
            }
          }
        }
      `;
      const resAtk = await fetch('https://api.cloudflare.com/client/v4/graphql', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          query: qAttackDigest,
          variables: { z1: zones[0].id, z2: zones[1].id, z3: zones[2].id, since: atkSinceIso, nowIso: atkNowIso },
        }),
        signal: AbortSignal.timeout(12000),
      }).then(r => r.json());

      const atkErr = formatGraphqlErrors(resAtk);
      if (atkErr) {
        console.log(`    [CLOUDFLARE_GRAPHQL_ATTACK_DIGEST_ERROR] ${atkErr}`);
      } else {
        const aggregateRows = rows => {
          const map = new Map();
          for (const row of rows || []) {
            const d = row.dimensions || {};
            const key = `${d.edgeResponseStatus}|${d.clientRequestHTTPMethodName || 'GET'}|${d.clientRequestPath || '/'}`;
            const cur = map.get(key) || {
              status: d.edgeResponseStatus,
              method: d.clientRequestHTTPMethodName || 'GET',
              path: d.clientRequestPath || '/',
              count: 0,
              countries: new Map(),
              topUa: '',
              topUaCount: 0,
            };
            const c = row.count || 0;
            cur.count += c;
            const country = d.clientCountryName || 'Unknown';
            cur.countries.set(country, (cur.countries.get(country) || 0) + c);
            if (c > cur.topUaCount) {
              cur.topUaCount = c;
              cur.topUa = String(d.userAgent || '').replace(/\s+/g, ' ').slice(0, 48);
            }
            map.set(key, cur);
          }
          return [...map.values()].sort((a, b) => b.count - a.count);
        };
        const topCountryOf = entry => {
          const best = [...entry.countries.entries()].sort((a, b) => b[1] - a[1])[0];
          return best ? best[0] : 'Unknown';
        };

        for (const [alias, z] of [['z1', zones[0]], ['z2', zones[1]], ['z3', zones[2]]]) {
          const zNode = resAtk.data?.viewer?.[alias]?.[0] || {};
          const err5xxList = aggregateRows(zNode.err5xx);
          const total5xx = err5xxList.reduce((acc, r) => acc + r.count, 0);
          const list403 = aggregateRows(zNode.probes403 || []);
          const list401405 = aggregateRows(zNode.probes401405 || []);

          console.log(`\n    [${z.name}]`);
          if (total5xx === 0) {
            console.log('      5xx Origin Errors : 0 5xx origin errors (HEALTHY)');
          } else {
            const domainFlag = total5xx > 5 ? 'PATCH NEEDED' : 'WATCH (<=5 hits)';
            console.log(`      5xx Origin Errors : ${total5xx} total hits -> ${domainFlag}`);
            for (const r of err5xxList.slice(0, 6)) {
              const rFlag = r.count > 5 ? ' [PATCH NEEDED]' : '';
              console.log(`        - ${String(r.count).padStart(4)}x HTTP ${r.status} ${r.method} ${r.path} | ${topCountryOf(r)} | UA: ${r.topUa || '-'}${rFlag}`);
            }
          }

          if (list403.length === 0) {
            console.log('      Top 403 Blocks    : 0 blocked paths recorded');
          } else {
            console.log(`      Top 403 Blocks    : (${list403.reduce((a, r) => a + r.count, 0)} hits across top ${list403.length} routes)`);
            for (const r of list403.slice(0, 6)) {
              console.log(`        - ${String(r.count).padStart(4)}x 403 ${r.method} ${r.path} | ${topCountryOf(r)} | UA: ${r.topUa || '-'}`);
            }
          }

          if (list401405.length === 0) {
            console.log('      Top 401/405 Probes: 0 probes recorded');
          } else {
            console.log(`      Top 401/405 Probes: (${list401405.reduce((a, r) => a + r.count, 0)} hits across top ${list401405.length} routes)`);
            for (const r of list401405.slice(0, 6)) {
              console.log(`        - ${String(r.count).padStart(4)}x ${r.status} ${r.method} ${r.path} | ${topCountryOf(r)} | UA: ${r.topUa || '-'}`);
            }
          }
        }
      }
    } catch (e) {
      console.log('    Attack/Anomaly digest error:', e.message);
    }
  } catch (e) {
    console.log('  WAF/Crawler query error:', e.message);
  }
  } // End Cloudflare API Pillars 1-6B

  await sleep(400);

  console.log('\n--- PILLAR 7: GOOGLE SEARCH CONSOLE LIVE METRICS (ALL 3 DOMAINS) ---');
  try {
    const gscJsonRaw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON || repoEnv.GOOGLE_SERVICE_ACCOUNT_JSON;
    if (gscJsonRaw) {
      const raw = gscJsonRaw;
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

      console.log(`  Service Account: ${result.client_email}`);

      const nowSec = Math.floor(Date.now() / 1000);
      const b64u = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');
      const unsignedJwt = `${b64u({ alg: 'RS256', typ: 'JWT' })}.${b64u({
        iss: result.client_email,
        scope: 'https://www.googleapis.com/auth/webmasters.readonly',
        aud: 'https://oauth2.googleapis.com/token',
        iat: nowSec,
        exp: nowSec + 3600,
      })}`;
      const signer = crypto.createSign('RSA-SHA256');
      signer.update(unsignedJwt);
      const assertion = `${unsignedJwt}.${signer.sign(result.private_key, 'base64url')}`;
      const tokRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion }).toString(),
        signal: AbortSignal.timeout(8000),
      }).then(r => r.json());

      const gscQuery = async (site, body) =>
        fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${tokRes.access_token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(8000),
        }).then(r => r.json());

      const gscEnd = new Date().toISOString().slice(0, 10);
      const gscProperties = [
        { label: 'richardewing.io', candidates: ['sc-domain:richardewing.io', 'https://www.richardewing.io/'] },
        { label: 'careerwin.ai', candidates: ['sc-domain:careerwin.ai', 'https://careerwin.ai/'] },
        { label: 'exogram.ai', candidates: ['sc-domain:exogram.ai', 'https://exogram.ai/'] },
      ];

      const resolvedProperties = [];
      for (const prop of gscProperties) {
        let matchedSite = null;
        let matchedRow = null;
        let lastErr = 'No matching property';
        for (const candidate of prop.candidates) {
          const rDom = await gscQuery(candidate, { startDate: '2026-10-01', endDate: gscEnd });
          if (!rDom.error) {
            matchedSite = candidate;
            matchedRow = rDom.rows?.[0] || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
            break;
          }
          lastErr = rDom.error.message;
        }
        if (matchedSite && matchedRow) {
          console.log(
            `  [${matchedSite}] (2026-10-01 to ${gscEnd}): ${matchedRow.clicks} Clicks | ${matchedRow.impressions.toLocaleString()} Impressions | ${(matchedRow.ctr * 100).toFixed(2)}% CTR | Avg Pos: ${matchedRow.position.toFixed(1)}`
          );
          resolvedProperties.push({ label: prop.label, siteUrl: matchedSite });
        } else {
          console.log(`  [${prop.label}] Unreachable/No access: ${lastErr}`);
        }
      }

      for (const prop of resolvedProperties) {
        const resTopQ = await gscQuery(prop.siteUrl, { startDate: '2026-10-01', endDate: gscEnd, dimensions: ['query'], rowLimit: 10 });
        const topQ = (resTopQ.rows || []).sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
        console.log(`\n  Top GSC Queries (${prop.label} via ${prop.siteUrl}):`);
        topQ.forEach(q => console.log(`    - ${q.keys[0].padEnd(42)} | ${q.clicks} clicks | ${q.impressions} impr | pos: ${q.position.toFixed(1)}`));

        const resPages = await gscQuery(prop.siteUrl, { startDate: '2026-10-01', endDate: gscEnd, dimensions: ['page'], rowLimit: 8 });
        console.log(`  Top GSC Landing Pages (${prop.label}):`);
        (resPages.rows || []).forEach(p => console.log(`    - ${p.keys[0].padEnd(65)} | ${p.clicks} clicks | ${p.impressions} impr | pos: ${p.position.toFixed(1)}`));

        if (prop.label === 'richardewing.io') {
          const resDev = await gscQuery(prop.siteUrl, { startDate: '2026-10-01', endDate: gscEnd, dimensions: ['device'] });
          console.log('  GSC Device Breakdown (richardewing.io):');
          (resDev.rows || []).forEach(d => console.log(`    - ${d.keys[0].padEnd(10)} | ${d.clicks} clicks | ${d.impressions} impr | pos: ${d.position.toFixed(1)}`));
        }
      }
    }
  } catch (e) {
    console.log('  GSC Error:', e.message);
  }

  console.log('\n--- PILLAR 8: STRIPE SALES & REVENUE (LIVE API) ---');
  try {
    const stripeKey = stripQuotes(process.env.STRIPE_SECRET_KEY) || stripQuotes(repoEnv.STRIPE_SECRET_KEY);
    if (stripeKey) {
      const sHeaders = { Authorization: `Bearer ${stripeKey}` };
      const fetchStripeJson = async url => {
        const res = await fetch(url, { headers: sHeaders, signal: AbortSignal.timeout(8000) });
        const json = await res.json().catch(() => null);
        if (!res.ok || !json || json.error) {
          throw new Error(json?.error?.message || `HTTP ${res.status}`);
        }
        return json;
      };
      const [balSettled, sessSettled, piSettled, plSettled] = await Promise.allSettled([
        fetchStripeJson('https://api.stripe.com/v1/balance'),
        fetchStripeJson('https://api.stripe.com/v1/checkout/sessions?limit=100'),
        fetchStripeJson('https://api.stripe.com/v1/payment_intents?limit=15'),
        fetchStripeJson('https://api.stripe.com/v1/payment_links?active=true&limit=100'),
      ]);

      if (balSettled.status === 'fulfilled') {
        const balance = balSettled.value;
        console.log(`  Available Balance: ${(balance.available || []).map(b => `${(b.amount / 100).toFixed(2)} ${b.currency.toUpperCase()}`).join(', ') || '$0.00'}`);
        console.log(`  Pending Balance  : ${(balance.pending || []).map(b => `${(b.amount / 100).toFixed(2)} ${b.currency.toUpperCase()}`).join(', ') || '$0.00'}`);
      } else {
        console.log(`  Available Balance: [unavailable] (${balSettled.reason?.message || 'request failed'})`);
      }

      let declinedCountLabel = '[unavailable]';
      let declinedSignalLabel = 'Payment intents query failed';
      if (piSettled.status === 'fulfilled') {
        const intentList = Array.isArray(piSettled.value?.data) ? piSettled.value.data : [];
        const declinedIntents = intentList.filter(pi => Boolean(pi.last_payment_error));
        const latestDeclineErr = declinedIntents[0]?.last_payment_error || null;
        const latestDeclineCode = latestDeclineErr
          ? String(latestDeclineErr.decline_code || latestDeclineErr.code || 'unknown').slice(0, 32)
          : 'none';
        declinedCountLabel = String(declinedIntents.length);
        declinedSignalLabel = `Latest code: ${latestDeclineCode}`;
      }

      if (sessSettled.status !== 'fulfilled') {
        console.log(`  Recent Checkouts : [unavailable] (${sessSettled.reason?.message || 'request failed'})`);
        console.log(`  Declined / Failed Card Attempts: ${declinedCountLabel} (${declinedSignalLabel})`);
      } else {
        const sessionList = Array.isArray(sessSettled.value?.data) ? sessSettled.value.data : [];
        const postGateEpoch = Math.floor(Date.parse('2026-12-15T04:00:00Z') / 1000);
        const isVerifiedHmacRef = s => {
          const ref = String(s.client_reference_id || '');
          return ref.startsWith('hg--') || (ref.startsWith('user_') && (s.created || 0) >= postGateEpoch);
        };
        const paid = sessionList.filter(s => s.payment_status === 'paid');
        const unpaid = sessionList.filter(s => s.payment_status !== 'paid');
        const humanEmailCartDrops = unpaid.filter(s => Boolean(s.customer_details?.email));
        const unpaidNoEmail = unpaid.filter(s => !s.customer_details?.email);
        const verifiedHmacGateUnpaid = unpaidNoEmail.filter(s => isVerifiedHmacRef(s));
        const cachedLegacyRefReplays = unpaidNoEmail.filter(s => Boolean(s.client_reference_id) && !isVerifiedHmacRef(s));
        const unshieldedRawBotHits = unpaidNoEmail.filter(s => !s.client_reference_id);

        console.log(`  Recent Checkouts : ${sessionList.length} sessions (${paid.length} paid)`);
        const postGateSessions = sessionList.filter(s => (s.created || 0) >= postGateEpoch);
        const postGateHmacSigned = postGateSessions.filter(s => isVerifiedHmacRef(s));
        const postGateLegacyRef = postGateSessions.filter(s => Boolean(s.client_reference_id) && !isVerifiedHmacRef(s));
        const postGateUnshielded = postGateSessions.filter(s => !s.client_reference_id);
        const preGateSessions = sessionList.filter(s => (s.created || 0) < postGateEpoch);
        const postGatePaid = postGateSessions.filter(s => s.payment_status === 'paid');
        console.log(`  Post-HMAC Gate   : ${postGateSessions.length} total since 2026-12-15 (${postGateHmacSigned.length} verified hg--/user_, ${postGateLegacyRef.length} legacy guest-- replays, ${postGateUnshielded.length} unshielded, ${postGatePaid.length} paid) | Pre-Gate Legacy: ${preGateSessions.length}`);
        console.log('\n  [Checkout Attribution Split (Last 100 Sessions)]');
        console.log('  | Segment | Count | Signal |');
        console.log('  |---|---|---|');
        console.log(`  | Paid Checkouts | ${paid.length} | Settled live revenue |`);
        console.log(`  | Human Email Cart Drops | ${humanEmailCartDrops.length} | Unpaid with buyer email |`);
        console.log(`  | Verified HMAC Gate Unpaid | ${verifiedHmacGateUnpaid.length} | Post-gate hg-- or user_ ref, unpaid |`);
        console.log(`  | Cached Legacy Ref Replays | ${cachedLegacyRefReplays.length} | Legacy guest-- or pre-gate ref, unpaid |`);
        console.log(`  | Unshielded Raw-Link Bot Hits | ${unshieldedRawBotHits.length} | No ref, no email, unpaid |`);
        console.log(`  | Declined / Failed Card Attempts | ${declinedCountLabel} | ${declinedSignalLabel} |`);
        if (plSettled.status === 'fulfilled') {
          const activeLinks = Array.isArray(plSettled.value?.data) ? plSettled.value.data : [];
          console.log(`  Active Public Payment Links: ${activeLinks.length} (${activeLinks.length === 0 ? '100% Ephemeral HMAC Sessions' : 'public buy.stripe.com links active'})`);
        }
        if (postGateSessions.length > 0) {
          const postSourceCounts = new Map();
          for (const s of postGateSessions) {
            const metaSrc = s.metadata?.source;
            const ref = s.client_reference_id || '';
            const parts = ref.split('--');
            const src = metaSrc || (parts.length >= 2 && (parts[0] === 'hg' || parts[0] === 'guest') ? parts[1] : (ref || 'direct'));
            postSourceCounts.set(src, (postSourceCounts.get(src) || 0) + 1);
          }
          const topPostSrc = [...postSourceCounts.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8)
            .map(([k, v]) => `${k}: ${v}`)
            .join(' | ');
          console.log(`  Post-HMAC Sources: ${topPostSrc}`);
        }
        const sourceCounts = new Map();
        for (const s of sessionList) {
          const ref = s.client_reference_id || '';
          const parts = ref.split('--');
          const src = parts.length >= 2 && (parts[0] === 'hg' || parts[0] === 'guest') ? parts[1] : (ref || 'direct');
          sourceCounts.set(src, (sourceCounts.get(src) || 0) + 1);
        }
        if (sourceCounts.size > 0) {
          const topSrc = [...sourceCounts.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, 8)
            .map(([k, v]) => `${k}: ${v}`)
            .join(' | ');
          console.log(`  Checkout Sources : ${topSrc}`);
        }
        for (const p of paid.slice(0, 10)) {
          const refTag = p.client_reference_id ? ` | ref: ${p.client_reference_id}` : '';
          console.log(`    - Paid Session: $${((p.amount_total || 0) / 100).toFixed(2)} ${(p.currency || 'usd').toUpperCase()} | ${new Date((p.created || 0) * 1000).toISOString()}${refTag}`);
        }
      }
    }
  } catch (e) {
    console.log('  Stripe read error:', e.message);
  }

  console.log('\n--- PILLAR 8B: CROSS-PRODUCT FREE & PAID SIGNUPS + USAGE/ABANDONMENT LIFECYCLE LEDGER ---');
  {
    const FOURTEEN_DAYS_MS = 14 * 24 * 3600 * 1000;
    const cutoff14d = Date.now() - FOURTEEN_DAYS_MS;
    const rwEnvLocal = loadEnvFile('d:/Antigravity_RichardEwing.io/.env.local');
    const cwEnvLocal = loadEnvFile('D:/Antigravity_CareerWin/careerwin-app/.env.local');
    const exEnvLocal = loadEnvFile('D:/Antigravity_MNEMOSYNE/mnemosyne-app/.env.local');

    const toMs = ts => {
      if (!ts) return 0;
      if (typeof ts === 'number') return ts > 1e12 ? ts : ts * 1000;
      const parsed = Date.parse(ts);
      return Number.isFinite(parsed) ? parsed : 0;
    };
    const fmtDate = ts => {
      const ms = toMs(ts);
      return ms > 0 ? new Date(ms).toISOString().slice(0, 10) : 'unknown';
    };
    const supaFetchAll = async (baseUrl, serviceKey, pathWithQuery, maxRows = 5000) => {
      const cleanBase = String(baseUrl || '').replace(/\/+$/, '');
      const sep = pathWithQuery.includes('?') ? '&' : '?';
      const out = [];
      const pageSize = 1000;
      for (let offset = 0; offset < maxRows; offset += pageSize) {
        const url = `${cleanBase}${pathWithQuery}${sep}limit=${pageSize}&offset=${offset}`;
        let res = null;
        let lastErr = null;
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            res = await fetch(url, {
              headers: {
                apikey: serviceKey,
                Authorization: `Bearer ${serviceKey}`,
              },
              signal: AbortSignal.timeout(8000),
            });
            lastErr = null;
            if (res.ok || attempt === 1) break;
          } catch (err) {
            lastErr = err;
            res = null;
            if (attempt === 1) break;
          }
          await sleep(250);
        }
        if (lastErr) throw lastErr;
        if (!res || !res.ok) {
          throw new Error(`HTTP ${res ? res.status : 'NO_RESPONSE'} on ${pathWithQuery.split('?')[0]}`);
        }
        const batch = await res.json();
        if (!Array.isArray(batch)) break;
        out.push(...batch);
        if (batch.length < pageSize) break;
      }
      return out;
    };
    const supaFetchAuthUsers = async (baseUrl, serviceKey) => {
      const cleanBase = String(baseUrl || '').replace(/\/+$/, '');
      const out = [];
      for (let page = 1; page <= 5; page++) {
        const res = await fetch(`${cleanBase}/auth/v1/admin/users?per_page=200&page=${page}`, {
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
          },
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} on /auth/v1/admin/users`);
        }
        const json = await res.json();
        const users = Array.isArray(json?.users) ? json.users : (Array.isArray(json) ? json : []);
        out.push(...users);
        if (users.length < 200) break;
      }
      return out;
    };

    // System 1: Stripe Subscriptions & Paid Checkout Summary
    console.log('\n  [System 1: Stripe Subscriptions & Paid Checkouts]');
    try {
      const stripeKey = stripQuotes(process.env.STRIPE_SECRET_KEY || rwEnvLocal.STRIPE_SECRET_KEY || repoEnv.STRIPE_SECRET_KEY || cwEnvLocal.STRIPE_SECRET_KEY || exEnvLocal.STRIPE_SECRET_KEY);
      if (!stripeKey) {
        console.log('    Skipped: STRIPE_SECRET_KEY not configured.');
      } else {
        const sHeaders = { Authorization: `Bearer ${stripeKey}` };
        const [subsRes, sessRes] = await Promise.all([
          fetch('https://api.stripe.com/v1/subscriptions?status=all&limit=50', { headers: sHeaders, signal: AbortSignal.timeout(8000) }).then(r => r.json()),
          fetch('https://api.stripe.com/v1/checkout/sessions?limit=50', { headers: sHeaders, signal: AbortSignal.timeout(8000) }).then(r => r.json()),
        ]);
        if (subsRes.error) throw new Error(subsRes.error.message || 'Stripe subscriptions error');
        if (sessRes.error) throw new Error(sessRes.error.message || 'Stripe sessions error');
        const subs = subsRes.data || [];
        const sessions = sessRes.data || [];
        const statusCounts = {};
        let activeMrrCents = 0;
        for (const sub of subs) {
          const st = sub.status || 'unknown';
          statusCounts[st] = (statusCounts[st] || 0) + 1;
          if (st === 'active' || st === 'trialing') {
            for (const item of sub.items?.data || []) {
              const unit = item.price?.unit_amount || 0;
              const qty = item.quantity || 1;
              const interval = item.price?.recurring?.interval || 'month';
              activeMrrCents += interval === 'year' ? Math.round((unit * qty) / 12) : unit * qty;
            }
          }
        }
        const paidSessions = sessions.filter(s => s.payment_status === 'paid');
        const paidTotalUsd = paidSessions.reduce((acc, s) => acc + (s.amount_total || 0), 0) / 100;
        const statusStr = Object.entries(statusCounts).map(([k, v]) => `${k}: ${v}`).join(' | ') || 'none';
        console.log(`    Subscriptions    : ${subs.length} total (${statusStr}) | Est Active MRR: $${(activeMrrCents / 100).toFixed(2)}`);
        console.log(`    Paid Checkouts   : ${paidSessions.length} paid of ${sessions.length} recent sessions | Total Paid: $${paidTotalUsd.toFixed(2)}`);
        for (const sub of subs.slice(0, 10)) {
          const amt = (sub.items?.data || []).reduce((a, it) => a + (it.price?.unit_amount || 0) * (it.quantity || 1), 0) / 100;
          console.log(`      - Sub ${sub.id} | status: ${sub.status} | $${amt.toFixed(2)} | created: ${fmtDate(sub.created)}`);
        }
        for (const ps of paidSessions.slice(0, 5)) {
          const email = ps.customer_details?.email || ps.customer_email || 'guest';
          console.log(`      - Paid Checkout | ${email} | $${((ps.amount_total || 0) / 100).toFixed(2)} ${(ps.currency || 'usd').toUpperCase()} | ${fmtDate(ps.created)}`);
        }
      }
    } catch (e) {
      console.log(`    Stripe lifecycle error: ${e.message}`);
    }

    // System 2: Exogram Supabase
    console.log('\n  [System 2: Exogram (Supabase Auth + Usage Lifecycle)]');
    try {
      const exUrl = stripQuotes(exEnvLocal.SUPABASE_URL || exEnvLocal.NEXT_PUBLIC_SUPABASE_URL);
      const exKey = stripQuotes(exEnvLocal.SUPABASE_SERVICE_ROLE_KEY || exEnvLocal.SUPABASE_SERVICE_KEY);
      if (!exUrl || !exKey) {
        console.log('    Skipped: Exogram Supabase credentials not found in mnemosyne-app/.env.local.');
      } else {
        const safeTable = async (label, q) => {
          try {
            return await supaFetchAll(exUrl, exKey, q, 5000);
          } catch (err) {
            console.log(`    [Warning] Exogram table ${label}: ${err.message}`);
            return [];
          }
        };
        const [authUsers, profileRows, memories, conversations, convMsgs, ledgerRows, apiKeys, apiUsage, oauthTokens] = await Promise.all([
          supaFetchAuthUsers(exUrl, exKey),
          safeTable('users', '/rest/v1/users?select=id,subscription_tier'),
          safeTable('memories', '/rest/v1/memories?select=user_id,created_at&order=created_at.desc'),
          safeTable('conversations', '/rest/v1/conversations?select=id,user_id'),
          safeTable('conversation_messages', '/rest/v1/conversation_messages?select=conversation_id,role,created_at&role=eq.user&order=created_at.desc'),
          safeTable('ledger_entries', '/rest/v1/ledger_entries?select=user_id,created_at&order=created_at.desc'),
          safeTable('api_keys', '/rest/v1/api_keys?select=user_id,last_used_at,created_at&order=created_at.desc'),
          safeTable('api_usage', '/rest/v1/api_usage?select=user_id,created_at&order=created_at.desc'),
          safeTable('oauth_refresh_tokens', '/rest/v1/oauth_refresh_tokens?select=user_id,created_at&order=created_at.desc'),
        ]);

        const isFamilyVipExogram = email => String(email || '').trim().toLowerCase() === 'khendz15@gmail.com';
        const isExcludedExogram = email => {
          const e = String(email || '').toLowerCase();
          return (
            e.endsWith('@exogram.ai') ||
            e === 'richardewing1@gmail.com' ||
            e.includes('@example.com') ||
            e.includes('@mailinator.com') ||
            e.includes('pentest') ||
            e.includes('victim') ||
            e.includes('prober')
          );
        };

        const tierByUid = new Map();
        for (const p of profileRows) tierByUid.set(String(p.id), p.subscription_tier || 'free');

        const convOwner = new Map();
        for (const c of conversations) {
          if (c.id != null && c.user_id != null) convOwner.set(String(c.id), String(c.user_id));
        }

        const statsByUid = new Map();
        const ensure = uid => {
          const k = String(uid);
          if (!statsByUid.has(k)) {
            statsByUid.set(k, { msgs: 0, mems: 0, ledger: 0, api: 0, oauth: 0, latestMs: 0 });
          }
          return statsByUid.get(k);
        };
        const bump = (uid, field, ts) => {
          if (uid == null) return;
          const st = ensure(uid);
          st[field] += 1;
          const ms = toMs(ts);
          if (ms > st.latestMs) st.latestMs = ms;
        };

        for (const m of convMsgs) {
          const uid = convOwner.get(String(m.conversation_id));
          if (uid) bump(uid, 'msgs', m.created_at);
        }
        for (const m of memories) bump(m.user_id, 'mems', m.created_at);
        for (const l of ledgerRows) bump(l.user_id, 'ledger', l.created_at);
        for (const k of apiKeys) bump(k.user_id, 'api', k.last_used_at || k.created_at);
        for (const u of apiUsage) bump(u.user_id, 'api', u.created_at);
        for (const o of oauthTokens) bump(o.user_id, 'oauth', o.created_at);

        let excludedCount = 0;
        const familyVipUsers = [];
        const extUsers = [];
        for (const u of authUsers) {
          if (isExcludedExogram(u.email)) {
            excludedCount++;
            continue;
          }
          const uid = String(u.id);
          const isVip = isFamilyVipExogram(u.email);
          const tier = isVip ? 'family_vip' : String(tierByUid.get(uid) || 'free');
          const isPaid = !isVip && tier.toLowerCase() !== 'free' && tier.toLowerCase() !== 'none' && tier !== '';
          const st = statsByUid.get(uid) || { msgs: 0, mems: 0, ledger: 0, api: 0, oauth: 0, latestMs: 0 };
          const apiTotal = st.api + st.oauth;
          const totalActions = st.msgs + st.mems + st.ledger + apiTotal;
          let status = 'ABANDONED (0 actions)';
          if (totalActions > 0) {
            status = st.latestMs >= cutoff14d ? 'ACTIVE (<14d)' : 'USED & DORMANT (>=14d)';
          }
          const rec = {
            email: u.email || uid,
            createdMs: toMs(u.created_at),
            tier,
            isPaid,
            status,
            msgs: st.msgs,
            mems: st.mems,
            ledger: st.ledger,
            api: apiTotal,
            totalActions,
            latestMs: st.latestMs,
          };
          if (isVip) {
            familyVipUsers.push(rec);
            continue;
          }
          extUsers.push(rec);
        }

        const freeCount = extUsers.filter(u => !u.isPaid).length;
        const paidCount = extUsers.filter(u => u.isPaid).length;
        const activeCount = extUsers.filter(u => u.status === 'ACTIVE (<14d)').length;
        const dormantCount = extUsers.filter(u => u.status === 'USED & DORMANT (>=14d)').length;
        const abandonedCount = extUsers.filter(u => u.status === 'ABANDONED (0 actions)').length;
        console.log(`    Summary          : Total External: ${extUsers.length} (filtered ${excludedCount} internal/synthetic, ${familyVipUsers.length} family_vip) | Free: ${freeCount} | Paid: ${paidCount}`);
        if (familyVipUsers.length > 0) {
          console.log(`    Family VIP       : ${familyVipUsers.map(v => `${v.email} (${tierByUid.get(String(authUsers.find(a => a.email === v.email)?.id || '')) || 'enterprise'})`).join(', ')}`);
        }
        console.log(`    Lifecycle        : ACTIVE (<14d): ${activeCount} | USED & DORMANT (>=14d): ${dormantCount} | ABANDONED (0 actions): ${abandonedCount}`);

        const engaged = extUsers.filter(u => u.totalActions > 0).sort((a, b) => b.latestMs - a.latestMs || b.totalActions - a.totalActions);
        const newest10 = [...extUsers].sort((a, b) => b.createdMs - a.createdMs).slice(0, 10);
        const shownEmails = new Set();
        if (engaged.length > 0) {
          console.log('    Active / Engaged External Users:');
          for (const u of engaged.slice(0, 15)) {
            shownEmails.add(u.email);
            console.log(`      - ${u.email.padEnd(34)} | ${u.tier.padEnd(6)} | ${u.status.padEnd(23)} | msgs:${u.msgs} mems:${u.mems} ledger:${u.ledger} api:${u.api} | joined:${fmtDate(u.createdMs)}`);
          }
        }
        console.log('    Newest 10 External Signups:');
        for (const u of newest10) {
          console.log(`      - ${u.email.padEnd(34)} | ${u.tier.padEnd(6)} | ${u.status.padEnd(23)} | msgs:${u.msgs} mems:${u.mems} ledger:${u.ledger} api:${u.api} | joined:${fmtDate(u.createdMs)}`);
        }
      }
    } catch (e) {
      console.log(`    Exogram Supabase error: ${e.message}`);
    }

    // System 3: CareerWin Supabase
    console.log('\n  [System 3: CareerWin (Supabase Auth + Usage Lifecycle)]');
    try {
      const cwUrl = stripQuotes(cwEnvLocal.NEXT_PUBLIC_SUPABASE_URL || cwEnvLocal.SUPABASE_URL);
      const cwKey = stripQuotes(cwEnvLocal.SUPABASE_SERVICE_ROLE_KEY || cwEnvLocal.SUPABASE_SERVICE_KEY);
      if (!cwUrl || !cwKey) {
        console.log('    Skipped: CareerWin Supabase credentials not found in careerwin-app/.env.local.');
      } else {
        const safeTable = async (label, q) => {
          try {
            return await supaFetchAll(cwUrl, cwKey, q, 5000);
          } catch (err) {
            console.log(`    [Warning] CareerWin table ${label}: ${err.message}`);
            return [];
          }
        };
        const [authUsers, profileRows, betaTrialInvites, assets, jobTargets, reviewRuns, llmLedger, screenerMem] = await Promise.all([
          supaFetchAuthUsers(cwUrl, cwKey),
          safeTable('users', '/rest/v1/users?select=*'),
          safeTable('beta_trial_invites', '/rest/v1/beta_trial_invites?select=invited_email,status,invite_type,created_at'),
          safeTable('assets', '/rest/v1/assets?select=user_id,asset_type,created_at&order=created_at.desc'),
          safeTable('job_targets', '/rest/v1/job_targets?select=user_id,created_at&order=created_at.desc'),
          safeTable('resume_review_runs', '/rest/v1/resume_review_runs?select=user_id,created_at&order=created_at.desc'),
          safeTable('llm_usage_ledger', '/rest/v1/llm_usage_ledger?select=user_id,created_at&order=created_at.desc'),
          safeTable('user_screener_memory', '/rest/v1/user_screener_memory?select=user_id,updated_at&order=updated_at.desc'),
        ]);

        const isFamilyVipCareerWin = email => String(email || '').trim().toLowerCase() === 'khendz15@gmail.com';
        const isExcludedCareerWin = email => {
          const e = String(email || '').toLowerCase();
          return (
            e.includes('richardewing') ||
            e.endsWith('@exogram.ai') ||
            e.endsWith('@careerwin.ai') ||
            e.includes('@example.com')
          );
        };

        const detectCwTier = row => {
          if (!row || typeof row !== 'object') return { tier: 'free', isPaid: false };
          const tierVal = row.subscription_tier || row.plan_tier || row.plan || row.tier || '';
          const subStatus = String(row.subscription_status || row.stripe_subscription_status || '').toLowerCase();
          const tierStr = String(tierVal || '').trim();
          const lowerTier = tierStr.toLowerCase();
          const hasPaidTier = Boolean(lowerTier && !['free', 'none', 'trial', 'basic'].includes(lowerTier));
          const hasActiveSub = subStatus === 'active' || subStatus === 'trialing';
          const isPaidFlag = Boolean(row.is_pro || row.is_paid || hasPaidTier || hasActiveSub);
          return {
            tier: isPaidFlag ? (tierStr || (hasActiveSub ? `paid(${subStatus})` : 'paid')) : (tierStr || 'free'),
            isPaid: isPaidFlag,
          };
        };

        const profileByUid = new Map();
        for (const p of profileRows) {
          const id = p.id || p.user_id;
          if (id != null) profileByUid.set(String(id), p);
        }

        const IGNORED_INVITE_STATUSES = new Set(['revoked', 'expired', 'cancelled', 'canceled']);
        const CLAIMED_INVITE_STATUSES = new Set(['claimed', 'redeemed', 'accepted', 'active']);
        const extBetaInvites = betaTrialInvites.filter(inv => {
          if (isExcludedCareerWin(inv.invited_email)) return false;
          const st = String(inv.status || '').trim().toLowerCase();
          return !IGNORED_INVITE_STATUSES.has(st);
        });
        const betaInviteEmailSet = new Set();
        const betaClaimedInviteEmails = new Set();
        const betaPendingInviteEmails = new Set();
        for (const inv of extBetaInvites) {
          const invEmail = String(inv.invited_email || '').trim().toLowerCase();
          if (!invEmail) continue;
          betaInviteEmailSet.add(invEmail);
          const invStatus = String(inv.status || '').trim().toLowerCase();
          if (CLAIMED_INVITE_STATUSES.has(invStatus)) {
            betaClaimedInviteEmails.add(invEmail);
          } else {
            betaPendingInviteEmails.add(invEmail);
          }
        }
        for (const claimedEmail of betaClaimedInviteEmails) {
          betaPendingInviteEmails.delete(claimedEmail);
        }

        const extractFirstTouchPath = narrative => {
          if (!narrative || typeof narrative !== 'object') return 'none';
          const rawPath = narrative.first_touch_attribution?.first_touch_path || narrative.first_touch_path || '';
          if (typeof rawPath !== 'string') return 'none';
          const cleaned = rawPath.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 64);
          return cleaned || 'none';
        };

        const statsByUid = new Map();
        const ensure = uid => {
          const k = String(uid);
          if (!statsByUid.has(k)) {
            statsByUid.set(k, { kits: 0, prepAssets: 0, jobs: 0, aiRuns: 0, screeners: 0, latestMs: 0 });
          }
          return statsByUid.get(k);
        };
        const bump = (uid, field, ts, updateLatest = true) => {
          if (uid == null) return;
          const st = ensure(uid);
          st[field] += 1;
          if (updateLatest) {
            const ms = toMs(ts);
            if (ms > st.latestMs) st.latestMs = ms;
          }
        };

        for (const a of assets) {
          if (a.asset_type === 'tailored_resume') {
            bump(a.user_id, 'kits', a.created_at, true);
          } else {
            bump(a.user_id, 'prepAssets', a.created_at, false);
          }
        }
        for (const j of jobTargets) bump(j.user_id, 'jobs', j.created_at, false);
        for (const r of reviewRuns) bump(r.user_id, 'aiRuns', r.created_at, true);
        for (const l of llmLedger) bump(l.user_id, 'aiRuns', l.created_at, true);
        for (const s of screenerMem) bump(s.user_id, 'screeners', s.updated_at, true);

        let excludedCount = 0;
        const familyVipUsers = [];
        const extUsers = [];
        for (const u of authUsers) {
          if (isExcludedCareerWin(u.email)) {
            excludedCount++;
            continue;
          }
          const uid = String(u.id);
          const prof = profileByUid.get(uid) || {};
          const isVip = isFamilyVipCareerWin(u.email);
          const { tier, isPaid } = detectCwTier(prof);
          const resumeChars = String(prof?.master_resume_text || '').trim().length;
          const resumeWords = resumeChars > 0 ? Math.max(1, Math.round(resumeChars / 6.5)) : 0;
          const wizDone = Boolean(prof?.wizard_completed);
          const firstTouchPath = extractFirstTouchPath(prof?.career_narrative);
          const emailLower = String(u.email || prof?.email || '').trim().toLowerCase();
          const lowerPlan = String(prof?.plan || prof?.subscription_tier || '').trim().toLowerCase();
          const subStatus = String(prof?.subscription_status || prof?.stripe_subscription_status || '').trim().toLowerCase();
          const hasActiveStripeSub = subStatus === 'active';
          const isBetaInvited = Boolean(emailLower && betaInviteEmailSet.has(emailLower));
          const isBetaPlan =
            lowerPlan.includes('beta') ||
            lowerPlan.includes('trial') ||
            (Boolean(prof?.plan_expires_at) && !hasActiveStripeSub);
          const isBetaEntry = firstTouchPath.toLowerCase().startsWith('/beta');
          const isFoundingBeta = !isVip && !hasActiveStripeSub && (isBetaInvited || isBetaPlan || isBetaEntry);
          const isPaidChannel = !isVip && !isFoundingBeta && isPaid;
          const displayTier = isVip ? 'family_vip' : isFoundingBeta ? 'beta' : tier;
          const st = statsByUid.get(uid) || { kits: 0, prepAssets: 0, jobs: 0, aiRuns: 0, screeners: 0, latestMs: 0 };
          let latestMs = st.latestMs;
          if (resumeChars > 0 && latestMs === 0) {
            latestMs = Math.max(toMs(prof?.updated_at), toMs(u.last_sign_in_at), toMs(u.created_at));
          }
          const totalActions = (resumeChars > 0 ? 1 : 0) + st.kits + st.aiRuns + st.screeners;
          let status = 'ABANDONED (0 actions)';
          if (totalActions > 0) {
            status = latestMs >= cutoff14d ? 'ACTIVE (<14d)' : 'USED & DORMANT (>=14d)';
          }
          const rec = {
            email: u.email || uid,
            emailLower,
            createdMs: toMs(u.created_at),
            tier: displayTier,
            rawPlan: tier,
            isPaid: isPaidChannel,
            isFoundingBeta,
            isPaidChannel,
            wizDone,
            firstTouchPath,
            status,
            resumeChars,
            resumeWords,
            kits: st.kits,
            prepAssets: st.prepAssets,
            jobs: st.jobs,
            aiRuns: st.aiRuns,
            screeners: st.screeners,
            totalActions,
            latestMs,
          };
          if (isVip) {
            familyVipUsers.push(rec);
            continue;
          }
          extUsers.push(rec);
        }

        const paidChannelCount = extUsers.filter(u => u.isPaidChannel).length;
        const freeCount = extUsers.length - paidChannelCount;
        const paidCount = paidChannelCount;
        const activeCount = extUsers.filter(u => u.status === 'ACTIVE (<14d)').length;
        const dormantCount = extUsers.filter(u => u.status === 'USED & DORMANT (>=14d)').length;
        const abandonedCount = extUsers.filter(u => u.status === 'ABANDONED (0 actions)').length;
        const standardFreeCount = extUsers.filter(u => !u.isFoundingBeta && !u.isPaidChannel).length;

        const betaClaimedUnifiedEmails = new Set(betaClaimedInviteEmails);
        const signedUpExtEmails = new Set();
        for (const u of extUsers) {
          if (u.emailLower) signedUpExtEmails.add(u.emailLower);
          if (u.isFoundingBeta) {
            betaClaimedUnifiedEmails.add(u.emailLower || u.email);
          }
        }
        const betaPendingUnifiedEmails = new Set();
        for (const pendingEmail of betaPendingInviteEmails) {
          if (!betaClaimedUnifiedEmails.has(pendingEmail) && !signedUpExtEmails.has(pendingEmail)) {
            betaPendingUnifiedEmails.add(pendingEmail);
          }
        }
        const betaClaimedTotal = betaClaimedUnifiedEmails.size;
        const betaPendingInvites = betaPendingUnifiedEmails.size;
        const foundingBetaTotal = betaClaimedTotal + betaPendingInvites;
        console.log(`    Summary          : Total External: ${extUsers.length} (filtered ${excludedCount} internal/synthetic, ${familyVipUsers.length} family_vip) | Free: ${freeCount} | Paid: ${paidCount}`);
        if (familyVipUsers.length > 0) {
          console.log(`    Family VIP       : ${familyVipUsers.map(v => `${v.email} (${v.rawPlan})`).join(', ')}`);
        }
        console.log(`    Lifecycle        : ACTIVE (<14d): ${activeCount} | USED & DORMANT (>=14d): ${dormantCount} | ABANDONED (0 actions): ${abandonedCount}`);
        console.log(`    Channel Split : Standard Free: ${standardFreeCount} | Founding Beta (/beta): ${foundingBetaTotal} (claimed: ${betaClaimedTotal}, pending: ${betaPendingInvites}) | Paid: ${paidChannelCount}`);

        const engaged = extUsers.filter(u => u.totalActions > 0).sort((a, b) => b.latestMs - a.latestMs || b.totalActions - a.totalActions);
        const newest10 = [...extUsers].sort((a, b) => b.createdMs - a.createdMs).slice(0, 10);
        if (engaged.length > 0) {
          console.log('    Active / Engaged External Users:');
          for (const u of engaged.slice(0, 15)) {
            console.log(`      - ${u.email.padEnd(34)} | ${u.tier.padEnd(6)} | ${u.status.padEnd(23)} | resume:${u.resumeWords} words kits:${u.kits} prep:${u.prepAssets} ai:${u.aiRuns} scr:${u.screeners} | wiz:${u.wizDone ? 'done' : 'open'} entry:${u.firstTouchPath} | joined:${fmtDate(u.createdMs)}`);
          }
        }
        console.log('    Newest 10 External Signups:');
        for (const u of newest10) {
          console.log(`      - ${u.email.padEnd(34)} | ${u.tier.padEnd(6)} | ${u.status.padEnd(23)} | resume:${u.resumeWords} words kits:${u.kits} prep:${u.prepAssets} ai:${u.aiRuns} scr:${u.screeners} | wiz:${u.wizDone ? 'done' : 'open'} entry:${u.firstTouchPath} | joined:${fmtDate(u.createdMs)}`);
        }
      }
    } catch (e) {
      console.log(`    CareerWin Supabase error: ${e.message}`);
    }

    // System 4: richardewing.io Clerk
    console.log('\n  [System 4: richardewing.io (Clerk Auth + Entitlements)]');
    try {
      const clerkKey = stripQuotes(process.env.CLERK_SECRET_KEY || rwEnvLocal.CLERK_SECRET_KEY || repoEnv.CLERK_SECRET_KEY);
      if (!clerkKey) {
        console.log('    Skipped: CLERK_SECRET_KEY not configured.');
      } else {
        const list = [];
        for (let page = 0; page < 20; page++) {
          const offset = page * 100;
          const res = await fetch(`https://api.clerk.com/v1/users?limit=100&offset=${offset}`, {
            headers: { Authorization: `Bearer ${clerkKey}` },
            signal: AbortSignal.timeout(8000),
          });
          if (!res.ok) throw new Error(`HTTP ${res.status} from Clerk API`);
          const batch = await res.json();
          if (!Array.isArray(batch)) break;
          list.push(...batch);
          if (batch.length < 100) break;
        }
        let excludedCount = 0;
        const extUsers = [];
        for (const u of list) {
          const emails = (u.email_addresses || []).map(e => String(e.email_address || ''));
          const primaryEmail = emails[0] || u.id;
          if (emails.some(e => e.toLowerCase().includes('richardewing'))) {
            excludedCount++;
            continue;
          }
          const pm = u.public_metadata && typeof u.public_metadata === 'object' ? u.public_metadata : {};
          const entKeys = Object.keys(pm).filter(k => {
            const v = pm[k];
            if (v == null || v === false || v === '' || v === 'free' || v === 'none') return false;
            if (Array.isArray(v) && v.length === 0) return false;
            return true;
          });
          const isPaid = entKeys.some(k => /(paid|pro|tier|plan|entitle|purchase|product|stripe|access|sprint|kit|playbook|academy|member|sub)/i.test(k));
          const tier = isPaid ? `paid(${entKeys.slice(0, 2).join(',')})` : 'free';
          const createdMs = toMs(u.created_at);
          const lastSeenMs = Math.max(toMs(u.last_active_at), toMs(u.last_sign_in_at));
          const returnedAfterSignup = lastSeenMs > 0 && (lastSeenMs - createdMs) >= 10 * 60 * 1000;
          let status = 'ABANDONED / SINGLE-SESSION';
          if (returnedAfterSignup) {
            status = lastSeenMs >= cutoff14d ? 'ACTIVE (<14d)' : 'USED & DORMANT (>=14d)';
          }
          extUsers.push({
            email: primaryEmail,
            createdMs,
            lastSeenMs,
            tier,
            isPaid,
            status,
          });
        }
        const freeCount = extUsers.filter(u => !u.isPaid).length;
        const paidCount = extUsers.filter(u => u.isPaid).length;
        const activeCount = extUsers.filter(u => u.status === 'ACTIVE (<14d)').length;
        const dormantCount = extUsers.filter(u => u.status === 'USED & DORMANT (>=14d)').length;
        const abandonedCount = extUsers.filter(u => u.status === 'ABANDONED / SINGLE-SESSION').length;
        console.log(`    Summary          : Total External: ${extUsers.length} (filtered ${excludedCount} internal) | Free: ${freeCount} | Paid: ${paidCount}`);
        console.log(`    Lifecycle        : ACTIVE (<14d): ${activeCount} | USED & DORMANT (>=14d): ${dormantCount} | ABANDONED / SINGLE-SESSION: ${abandonedCount}`);
        const newest10 = [...extUsers].sort((a, b) => b.createdMs - a.createdMs).slice(0, 10);
        for (const u of newest10) {
          console.log(`      - ${u.email.padEnd(34)} | ${u.tier.padEnd(14)} | ${u.status.padEnd(26)} | joined:${fmtDate(u.createdMs)} last:${fmtDate(u.lastSeenMs)}`);
        }
      }
    } catch (e) {
      console.log(`    Clerk error: ${e.message}`);
    }

    // System 5: richardewing.io Beehiiv Newsletter
    console.log('\n  [System 5: richardewing.io (Beehiiv Subscribers & Reader Engagement)]');
    try {
      const bhKey = stripQuotes(process.env.BEEHIIV_API_KEY || rwEnvLocal.BEEHIIV_API_KEY || repoEnv.BEEHIIV_API_KEY);
      const bhPub = stripQuotes(process.env.BEEHIIV_PUBLICATION_ID || rwEnvLocal.BEEHIIV_PUBLICATION_ID || repoEnv.BEEHIIV_PUBLICATION_ID);
      if (!bhKey || !bhPub) {
        console.log('    Skipped: BEEHIIV_API_KEY or BEEHIIV_PUBLICATION_ID not configured.');
      } else {
        const subs = [];
        let totalResults = 0;
        let totalPages = 1;
        for (let page = 1; page <= 5 && page <= totalPages; page++) {
          const url = `https://api.beehiiv.com/v2/publications/${encodeURIComponent(bhPub)}/subscriptions?limit=100&expand[]=stats&page=${page}`;
          const res = await fetch(url, {
            headers: { Authorization: `Bearer ${bhKey}` },
            signal: AbortSignal.timeout(8000),
          });
          if (!res.ok) throw new Error(`HTTP ${res.status} from Beehiiv API`);
          const json = await res.json();
          const batch = Array.isArray(json?.data) ? json.data : [];
          subs.push(...batch);
          if (typeof json?.total_results === 'number') totalResults = json.total_results;
          if (typeof json?.total_pages === 'number') totalPages = json.total_pages;
          if (batch.length < 100) break;
        }
        const total = totalResults || subs.length;
        let activeCnt = 0;
        let pendingCnt = 0;
        let inactiveCnt = 0;
        let paidCnt = 0;
        let activeReadersCnt = 0;
        let dormantReadersCnt = 0;
        for (const s of subs) {
          const st = String(s.status || '').toLowerCase();
          if (st === 'active') activeCnt++;
          else if (st === 'pending' || st === 'validating') pendingCnt++;
          else inactiveCnt++;
          const tier = String(s.subscription_tier || 'free').toLowerCase();
          if (tier !== 'free' && tier !== '') paidCnt++;
          const stats = s.stats || {};
          const sent = Number(stats.total_sent ?? stats.total_received ?? stats.emails_received ?? stats.emails_sent ?? 0);
          const opens = Number(stats.total_unique_opened ?? stats.unique_opened ?? stats.opens ?? 0);
          const openRate = Number(stats.open_rate ?? 0);
          if (opens >= 1 || openRate > 0) activeReadersCnt++;
          else if (sent > 0 && opens === 0) dormantReadersCnt++;
        }
        console.log(`    Summary          : Total: ${total} (inspected ${subs.length}) | Active: ${activeCnt} | Pending (abandoned confirm): ${pendingCnt} | Inactive: ${inactiveCnt} | Paid Tier: ${paidCnt}`);
        console.log(`    Reader Lifecycle : Active Readers (>=1 open): ${activeReadersCnt} | Dormant (sent>0, 0 opens): ${dormantReadersCnt}`);
        const newest10 = [...subs].sort((a, b) => toMs(b.created) - toMs(a.created)).slice(0, 10);
        console.log('    Newest 10 Subscribers:');
        for (const s of newest10) {
          const stats = s.stats || {};
          const opens = Number(stats.total_unique_opened ?? stats.unique_opened ?? stats.opens ?? 0);
          const clicks = Number(stats.total_unique_clicked ?? stats.unique_clicked ?? stats.clicks ?? 0);
          console.log(`      - ${String(s.email || s.id).padEnd(34)} | ${String(s.status || '-').padEnd(10)} | ${String(s.subscription_tier || 'free').padEnd(7)} | opens:${opens} clicks:${clicks} | joined:${fmtDate(s.created)}`);
        }
      }
    } catch (e) {
      console.log(`    Beehiiv error: ${e.message}`);
    }

    // Pillar 8C: CareerWin Job Pipeline Health (G8 Read-Only Summary)
    console.log('\n--- PILLAR 8C: CAREERWIN JOB PIPELINE HEALTH (G8 READ-ONLY) ---');
    try {
      const cwUrl = stripQuotes(cwEnvLocal.NEXT_PUBLIC_SUPABASE_URL || cwEnvLocal.SUPABASE_URL);
      const cwKey = stripQuotes(cwEnvLocal.SUPABASE_SERVICE_ROLE_KEY || cwEnvLocal.SUPABASE_SERVICE_KEY);
      if (!cwUrl || !cwKey) {
        console.log('  Skipped: CareerWin Supabase credentials not found in careerwin-app/.env.local.');
      } else {
        const cleanCwBase = cwUrl.replace(/\/+$/, '');
        const cwRestHeaders = {
          apikey: cwKey,
          Authorization: `Bearer ${cwKey}`,
        };
        const supaCount = async (restPath) => {
          const res = await fetch(`${cleanCwBase}${restPath}`, {
            method: 'HEAD',
            headers: { ...cwRestHeaders, Prefer: 'count=exact' },
            signal: AbortSignal.timeout(8000),
          });
          if (!res.ok) return null;
          const cr = res.headers.get('content-range') || '';
          const slashIdx = cr.lastIndexOf('/');
          if (slashIdx < 0) return null;
          const parsed = Number.parseInt(cr.slice(slashIdx + 1), 10);
          return Number.isFinite(parsed) ? parsed : null;
        };
        const supaJson = async (restPath) => {
          const res = await fetch(`${cleanCwBase}${restPath}`, {
            headers: cwRestHeaders,
            signal: AbortSignal.timeout(8000),
          });
          if (!res.ok) return [];
          const data = await res.json().catch(() => []);
          return Array.isArray(data) ? data : [];
        };

        const nowMs8c = Date.now();
        const iso30d8c = new Date(nowMs8c - 30 * 86400 * 1000).toISOString();
        const iso45d8c = new Date(nowMs8c - 45 * 86400 * 1000).toISOString();
        const iso7d8c = new Date(nowMs8c - 7 * 86400 * 1000).toISOString();

        const [
          activeBoards8c,
          totalJobs8c,
          liveJobs8c,
          embeddedJobs8c,
          deadHttpJobs8c,
          staleJobs45d8c,
          deadOrStaleUnion8c,
          freshestRows8c,
          notifs7d8c,
          clicks7d8c,
          completedUsers8c,
          recentTargets8c,
        ] = await Promise.all([
          supaCount('/rest/v1/company_registries?select=id&status=eq.active'),
          supaCount('/rest/v1/job_postings?select=id'),
          supaCount(`/rest/v1/job_postings?select=id&last_seen_at=gte.${encodeURIComponent(iso30d8c)}&or=(last_http_status.is.null,last_http_status.lt.400)`),
          supaCount('/rest/v1/job_postings?select=id&embedding=not.is.null'),
          supaCount('/rest/v1/job_postings?select=id&last_http_status=in.(404,410)'),
          supaCount(`/rest/v1/job_postings?select=id&last_seen_at=lt.${encodeURIComponent(iso45d8c)}`),
          supaCount(`/rest/v1/job_postings?select=id&or=(last_http_status.in.(404,410),last_seen_at.lt.${encodeURIComponent(iso45d8c)})`),
          supaJson('/rest/v1/job_postings?select=last_seen_at&order=last_seen_at.desc&limit=1'),
          supaJson(`/rest/v1/notifications?select=id,user_id,email,role,status,resend_id,created_at&created_at=gte.${encodeURIComponent(iso7d8c)}&limit=1000`),
          supaJson(`/rest/v1/product_events?select=user_id,surface,created_at&event_name=eq.match_email_job_clicked&created_at=gte.${encodeURIComponent(iso7d8c)}&limit=1000`),
          supaJson('/rest/v1/users?select=id,email,plan,plan_expires_at,application_defaults,wizard_completed,target_roles&wizard_completed=eq.true&target_roles=not.is.null&limit=250'),
          supaJson(`/rest/v1/job_targets?select=user_id,company,role,match_score,fit_verdict,status&created_at=gte.${encodeURIComponent(iso30d8c)}&limit=2000`),
        ]);

        const embPct8c = totalJobs8c > 0 && embeddedJobs8c !== null
          ? ((embeddedJobs8c / totalJobs8c) * 100).toFixed(1)
          : '0.0';
        const deadTotal8c = deadOrStaleUnion8c !== null
          ? deadOrStaleUnion8c
          : Math.min(totalJobs8c || 0, (deadHttpJobs8c || 0) + (staleJobs45d8c || 0));
        const deadPct8c = totalJobs8c > 0 ? ((deadTotal8c / totalJobs8c) * 100).toFixed(2) : '0.00';
        const freshestIso8c = freshestRows8c[0]?.last_seen_at || null;
        const freshAgeH8c = freshestIso8c ? ((nowMs8c - Date.parse(freshestIso8c)) / 3600000).toFixed(1) : 'n/a';

        const syntheticIds8c = new Set();
        const syntheticEmailRx8c = /(?:\.invalid$|\.test$|@example\.(?:com|org|net)$)/i;
        const hasTargetRoles8c = (rawRoles) => {
          if (Array.isArray(rawRoles)) return rawRoles.some(r => String(r || '').trim().length > 0);
          if (typeof rawRoles === 'string') {
            const t = rawRoles.trim();
            if (!t || t === '[]') return false;
            try {
              const parsed = JSON.parse(t);
              if (Array.isArray(parsed)) return parsed.some(r => String(r || '').trim().length > 0);
            } catch {}
            return true;
          }
          return false;
        };
        const realCompleted8c = completedUsers8c.filter(u => {
          const em = String(u.email || '').toLowerCase();
          if (syntheticEmailRx8c.test(em)) {
            if (u.id) syntheticIds8c.add(u.id);
            return false;
          }
          return hasTargetRoles8c(u.target_roles);
        });
        const PAST_DUE_GRACE_MS_8C = 3 * 24 * 60 * 60 * 1000;
        const PAID_ACTIVE_PLANS_8C = new Set([
          'founding_member',
          'founding-member',
          'personal',
          'pro',
          'professional',
          'executive',
          'enterprise',
        ]);
        const isPaidActivePlan8c = (u) => {
          const p = String(u?.plan || 'free').toLowerCase().trim();
          if (!PAID_ACTIVE_PLANS_8C.has(p)) return false;
          const billingMeta =
            u?.application_defaults && typeof u.application_defaults === 'object'
              ? u.application_defaults.billing || {}
              : {};
          const billingStatus = String(billingMeta?.status || '').toLowerCase();
          if (billingStatus === 'past_due' && billingMeta?.past_due_since) {
            const pastDueMs = Date.parse(String(billingMeta.past_due_since));
            if (Number.isFinite(pastDueMs) && pastDueMs + PAST_DUE_GRACE_MS_8C <= nowMs8c) {
              return false;
            }
          }
          if (u?.plan_expires_at) {
            const expiresMs = Date.parse(String(u.plan_expires_at));
            if (Number.isFinite(expiresMs)) {
              const effectiveDeadlineMs =
                billingStatus === 'past_due' ? expiresMs + PAST_DUE_GRACE_MS_8C : expiresMs;
              if (effectiveDeadlineMs <= nowMs8c) return false;
            }
          }
          return true;
        };
        const paidSet8c = new Set(
          realCompleted8c
            .filter(isPaidActivePlan8c)
            .map(u => u.id)
        );
        const targetKeysByUser8c = new Map();
        for (const jt of recentTargets8c) {
          const st = String(jt.status || '').toUpperCase();
          if (st === 'FAILED' || st === 'ARCHIVED') continue;
          if (String(jt.fit_verdict || '').toUpperCase() === 'SKIP') continue;
          if (Number(jt.match_score) < 70) continue;
          if (!targetKeysByUser8c.has(jt.user_id)) targetKeysByUser8c.set(jt.user_id, new Set());
          targetKeysByUser8c.get(jt.user_id).add(
            `${String(jt.company || '').toLowerCase().trim()}::${String(jt.role || '').toLowerCase().trim()}`
          );
        }
        const usersWith10PlusTargets8c = realCompleted8c.filter(
          u => (targetKeysByUser8c.get(u.id)?.size || 0) >= 10
        ).length;

        const matchNotifs8c = notifs7d8c.filter(n => {
          const emL = String(n.email || '').toLowerCase();
          if (syntheticEmailRx8c.test(emL)) {
            if (n.user_id) syntheticIds8c.add(n.user_id);
            return false;
          }
          if (n.user_id && syntheticIds8c.has(n.user_id)) return false;
          const idL = String(n.id || '').toLowerCase();
          const rL = String(n.role || '').toLowerCase();
          const sL = String(n.status || '').toLowerCase();
          const isMatch = rL === 'morning_digest' || rL === 'inbound_alert_batch' || rL === 'post_step5_bridge' || idL.startsWith('digest-') || idL.startsWith('alertbatch-') || idL.startsWith('notif-kit-');
          const wasSent = Boolean(n.resend_id) || ['sent', 'sent_read', 'delivered', 'opened', 'clicked', 'bounced'].includes(sL);
          return isMatch && wasSent;
        });
        const realClicks7d8c = clicks7d8c.filter(c => !c.user_id || !syntheticIds8c.has(c.user_id));
        const paidEmails7d8c = matchNotifs8c.filter(n => paidSet8c.has(n.user_id)).length;
        const opened7d8c = matchNotifs8c.filter(n => ['opened', 'clicked'].includes(String(n.status || '').toLowerCase())).length;
        const clicked7d8c = matchNotifs8c.filter(n => String(n.status || '').toLowerCase() === 'clicked').length;
        const uniqueClickers8c = new Set(realClicks7d8c.map(c => c.user_id).filter(Boolean)).size;

        console.log(`  Active ATS Boards        : ${activeBoards8c !== null ? activeBoards8c.toLocaleString() : 'n/a'} (target >= 5,000)`);
        console.log(`  Live Indexed Jobs (30d)  : ${liveJobs8c !== null ? liveJobs8c.toLocaleString() : 'n/a'} (total: ${totalJobs8c !== null ? totalJobs8c.toLocaleString() : 'n/a'} | 768d embedded: ${embeddedJobs8c !== null ? embeddedJobs8c.toLocaleString() : 'n/a'} / ${embPct8c}%)`);
        console.log(`  Freshness & Dead Links   : freshest ${freshAgeH8c}h ago | dead/stale rate: ${deadPct8c}% (404/410: ${deadHttpJobs8c ?? 'n/a'}, >45d: ${staleJobs45d8c ?? 'n/a'} | target < 2%)`);
        console.log(`  Completed User Coverage  : ${realCompleted8c.length} completed users (${paidSet8c.size} paid) | ${usersWith10PlusTargets8c} with 10+ saved targets (run report-job-pipeline-health.mjs --full for full shared-index coverage)`);
        console.log(`  Match Emails Sent (7d)   : ${matchNotifs8c.length} total (${paidEmails7d8c} paid) | Resend opens: ${opened7d8c} | Resend clicks: ${clicked7d8c}`);
        console.log(`  Signed Job Clicks (7d)   : ${realClicks7d8c.length} clicks across ${uniqueClickers8c} unique users (event: match_email_job_clicked)`);
        console.log('  Worker CPU Readiness     : Off-Worker GitHub Actions harvest active | Worker per-user external crawls: 0 | Cap: 1.00M ms/day');
      }
    } catch (e) {
      console.log(`  CareerWin Job Pipeline Health error: ${e.message}`);
    }
  }

  console.log('\n--- PILLAR 9A: CPU SHIELD VERIFICATION (7 PROBES) ---');
  const shieldProbes = [
    { label: 'careerwin.ai/api/profile', url: 'https://careerwin.ai/api/profile', headers: { 'User-Agent': 'RE-Audit/1.0' } },
    { label: 'exogram.ai/mcp [HTML]', url: 'https://exogram.ai/mcp', headers: { Accept: 'text/html', 'User-Agent': 'Mozilla/5.0' } },
    { label: 'exogram.ai/mcp [JSON]', url: 'https://exogram.ai/mcp', headers: { Accept: 'application/json', 'User-Agent': 'RE-Audit/1.0' } },
    { label: 'richardewing.io/api/og', url: 'https://www.richardewing.io/api/og?title=Audit', headers: { 'User-Agent': 'RE-Audit/1.0' } },
    { label: 'careerwin.ai/api/og', url: 'https://careerwin.ai/api/og?title=Audit', headers: { 'User-Agent': 'RE-Audit/1.0' } },
    { label: 'richardewing.io/.env', url: 'https://www.richardewing.io/.env', headers: { 'User-Agent': 'RE-Audit/1.0' } },
    { label: 'GPTBot WAF Block', url: 'https://www.richardewing.io/', headers: { 'User-Agent': 'Mozilla/5.0 (compatible; GPTBot/1.0; +https://openai.com/gptbot)' } },
  ];
  await Promise.all(shieldProbes.map(async p => {
    const t0 = Date.now();
    try {
      const r = await fetch(p.url, { redirect: 'manual', headers: p.headers, signal: AbortSignal.timeout(10000) });
      const ms = Date.now() - t0;
      const cf = (r.headers.get('cf-cache-status') || '').toUpperCase();
      const rawWk = r.headers.get('x-rw-edge-cache') || r.headers.get('x-cw-edge-cache') || r.headers.get('x-exogram-edge-cache') || '';
      const wk = ['HIT', 'STALE', 'REVALIDATED'].includes(cf) && (!rawWk || rawWk.toUpperCase() === 'MISS') ? 'CF-HIT' : (rawWk || cf || '-');
      console.log(`  ${p.label.padEnd(28)} -> Status: ${r.status} | Time: ${ms}ms | Result: ${wk}`);
    } catch (e) {
      console.log(`  ${p.label.padEnd(28)} -> Error: ${e.message}`);
    }
  }));

  console.log('\n--- PILLAR 9B: LIVE ENDPOINT HEALTH & LATENCY TEST (22 ROUTES, BATCHED) ---');
  const endpoints = [
    { url: 'https://www.richardewing.io/', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/reality-check', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/contact', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/schedule', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/tools/pdi', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/tools/aueb', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/roi-calculator', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/ai-unit-economics', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/glossary/calculating-roai', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/articles/frameworks/technical-insolvency-date', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/articles/frameworks/vibe-coding-debt', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/for-cfos', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/for-ctos', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/pricing-sprints', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/advisory', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/tools', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://www.richardewing.io/blog', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://careerwin.ai/', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://exogram.ai/', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://exogram.ai/how-to', accept: 'text/html,application/xhtml+xml' },
    { url: 'https://exogram.ai/mcp', accept: 'text/html,application/xhtml+xml', label: 'https://exogram.ai/mcp [HTML]' },
    { url: 'https://exogram.ai/mcp', accept: 'application/json', label: 'https://exogram.ai/mcp [JSON]' },
  ];

  for (let i = 0; i < endpoints.length; i += 7) {
    const batch = endpoints.slice(i, i + 7);
    await Promise.all(batch.map(async ep => {
      const start = Date.now();
      const label = ep.label || ep.url;
      try {
        const res = await fetch(ep.url, {
          redirect: 'manual',
          headers: { Accept: ep.accept },
          signal: AbortSignal.timeout(10000),
        });
        const duration = Date.now() - start;
        const cfCache = res.headers.get('cf-cache-status') || '-';
        const wkCache = res.headers.get('x-rw-edge-cache') || res.headers.get('x-cw-edge-cache') || res.headers.get('x-exogram-edge-cache') || '-';
        console.log(`  ${label.padEnd(68)} -> Status: ${res.status} | Time: ${duration}ms | CF: ${cfCache} | WK: ${wkCache}`);
      } catch (e) {
        console.log(`  ${label.padEnd(68)} -> Error: ${e.message}`);
      }
    }));
  }

  console.log('\n--- PILLAR 10 (MANDATORY IN EVERY REPORT RESPONSE WITHOUT ASKING): APPEND 4-PART STRATEGIC SYNTHESIS: a) Needs Attention | b) Needs Action | c) Really Pay Close Attention To | d) Intuitions, Ideas & What You Missed ---');
  process.exit(hasDegradedCloudflareAuth ? 2 : 0);
}

runAudit().catch(err => {
  console.error(err);
  process.exit(1);
});
