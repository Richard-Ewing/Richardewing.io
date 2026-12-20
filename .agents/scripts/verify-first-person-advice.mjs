#!/usr/bin/env node
/**
 * Cross-Domain First-Person Educational Advice & Anti-Slop Verifier (ADR-0027)
 * Runs deterministic checks across richardewing.io, careerwin.ai, and exogram.ai.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const RW_ROOT = process.env.RW_ROOT || path.resolve(__dirname, '../../');
const DEFAULT_CW_MAIN = 'D:/Antigravity_CareerWin/careerwin-app';
const DEFAULT_CW_WT = 'D:/Antigravity_CareerWin/.wt-seo-bing-chatgpt';
const CW_ROOT =
  process.env.CW_ROOT ||
  (fs.existsSync(path.join(DEFAULT_CW_MAIN, 'package.json')) ? DEFAULT_CW_MAIN : DEFAULT_CW_WT);
const EX_ROOT = process.env.EX_ROOT || 'D:/Antigravity_MNEMOSYNE/mnemosyne-app';
const IS_ISOLATED_CI = Boolean(process.env.GITHUB_ACTIONS || process.env.CI);
const HAS_CW = Boolean(CW_ROOT && fs.existsSync(path.join(CW_ROOT, 'package.json')));
const HAS_EX = Boolean(EX_ROOT && fs.existsSync(path.join(EX_ROOT, 'package.json')));

const SLOP_RE =
  /\b(seamless|seamlessly|robust|leverage|leveraging|unlock|unlocking|delve|foster|game-changer|revolutionary|transformative|navigate the landscape|at the end of the day|the bottom line|production-ready|missing layer|missing piece|empower|empowering|let that sink in|read that again|full stop|here is the thing|here's the thing)\b/gi;
const DASH_RE = /[\u2013\u2014]|\\u201[34]|&mdash;|&ndash;|&#8212;|&#8211;/gi;
const FIRST_PERSON_RE = /\b(I|I've|I'd|I'm|my)\b/;
const BRIDGE_STARTER_RE = /(?:^|[.\n]\s+)(?:However|Moreover|Furthermore|That said),/;
const SYMMETRY_CLICHE_RE = /\b(?:it's not|it is not)\s+[^,.]{2,35},\s*(?:it's|it is)\b/i;

function checkNoBridgeOrSymmetry(label, items, getter) {
  const hits = [];
  for (const [key, val] of items) {
    const text = String(getter(val) || '');
    if (BRIDGE_STARTER_RE.test(text)) {
      hits.push(`${key}: AI bridge starter`);
    }
    if (SYMMETRY_CLICHE_RE.test(text)) {
      hits.push(`${key}: symmetry cliche`);
    }
  }
  if (hits.length === 0) {
    pass(`${label}: 0 AI bridge starters & 0 symmetry cliches across ${items.length} entries`);
  } else {
    fail(`${label}: ${hits.length} style violation(s) -> ${hits.slice(0, 5).join('; ')}`);
  }
}

let errors = 0;
let passed = 0;
let skipped = 0;

function pass(msg) {
  passed++;
  console.log(`  PASS  ${msg}`);
}

function skip(msg) {
  skipped++;
  console.log(`  SKIP  ${msg}`);
}

function fail(msg) {
  errors++;
  console.error(`  FAIL  ${msg}`);
}

function isUnmountedSiblingRepo(repo) {
  return (repo === CW_ROOT && !HAS_CW) || (repo === EX_ROOT && !HAS_EX);
}

function readTargetFile(root, rel) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    fail(`Missing target file: ${full}`);
    return null;
  }
  return fs.readFileSync(full, 'utf8');
}

function fiveWordOpener(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[`*_"'()]/g, '')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .slice(0, 5)
    .join(' ');
}

function checkUniqueOpeners(label, items, getter) {
  const seen = new Map();
  const dups = [];
  for (const [key, val] of items) {
    const opener = fiveWordOpener(getter(val));
    if (!opener || opener.split(/\s+/).length < 3) {
      dups.push(`${key}: missing/too-short opener ("${opener}")`);
      continue;
    }
    if (seen.has(opener)) {
      dups.push(`${key} shares "${opener}" with ${seen.get(opener)}`);
    } else {
      seen.set(opener, key);
    }
  }
  if (dups.length === 0) {
    pass(`${label}: ${items.length}/${items.length} unique 5-word openings`);
  } else {
    fail(`${label}: ${dups.length} duplicate/missing openers -> ${dups.slice(0, 5).join('; ')}`);
  }
}

console.log('=== Cross-Domain First-Person Advice & Anti-Slop Verifier (ADR-0027) ===');

// 1. Frozen homepage guard across all 3 repos
const homepageChecks = [
  ['richardewing.io', RW_ROOT, 'app/page.tsx'],
  ['careerwin.ai page.js', CW_ROOT, 'app/page.js'],
  ['careerwin.ai HomePageClient.js', CW_ROOT, 'app/HomePageClient.js'],
  ['exogram.ai', EX_ROOT, 'src/app/page.tsx'],
];

for (const [label, repo, rel] of homepageChecks) {
  if (isUnmountedSiblingRepo(repo)) {
    if (!IS_ISOLATED_CI) {
      fail(`Missing repo directory for ${label}: ${repo}`);
    }
    continue;
  }
  if (!fs.existsSync(repo)) {
    fail(`Missing repo directory for ${label}: ${repo}`);
    continue;
  }
  try {
    const out = execSync(`git diff -- "${rel}"`, { cwd: repo, encoding: 'utf8' }).trim();
    if (out.length > 0) {
      fail(`Homepage modified on ${label} (${rel})!`);
    } else {
      pass(`Homepage untouched on ${label} (${rel})`);
    }
  } catch (e) {
    fail(`Git diff check failed on ${label}: ${e.message}`);
  }
}

// 2. Zero dashes & zero HWS slop across all target files
const scopedFiles = [
  [RW_ROOT, 'app/compare/cursor-problems/page.tsx'],
  [RW_ROOT, 'app/compare/ai-coding-agents/page.tsx'],
  [RW_ROOT, 'app/compare/why-anthropic-bills-spike-with-tool-use/page.tsx'],
  [RW_ROOT, 'app/compare/claude-md-is-not-governance/page.tsx'],
  [RW_ROOT, 'app/compare/why-cfos-are-shutting-down-ai-pilots/page.tsx'],
  [RW_ROOT, 'app/glossary/[slug]/page.tsx'],
  [RW_ROOT, 'app/glossary/auto-enrich.ts'],
  [RW_ROOT, 'app/glossary/terms.ts'],
  [RW_ROOT, 'app/lib/spoke-data.ts'],
  [RW_ROOT, 'app/lib/seo-links.ts'],
  [CW_ROOT, 'lib/atsData.js'],
  [CW_ROOT, 'app/ats-screening/[system]/page.js'],
  [CW_ROOT, 'app/lib/competitorData.js'],
  [CW_ROOT, 'app/compare/[slug]/page.js'],
  [CW_ROOT, 'app/why-not-chatgpt/page.js'],
  [CW_ROOT, 'app/resume-examples/[role]/page.js'],
  [EX_ROOT, 'src/app/compare/[slug]/data.ts'],
  [EX_ROOT, 'src/app/compare/[slug]/page.tsx'],
  [EX_ROOT, 'src/app/use-cases/[slug]/data.ts'],
  [EX_ROOT, 'src/app/use-cases/[slug]/page.tsx'],
  [EX_ROOT, 'src/app/blog/claude-vs-chatgpt-vs-gemini-memory-comparison-2026/page.tsx'],
  [EX_ROOT, 'src/components/diagrams/ExogramEditorialDiagrams.tsx'],
];

for (const [root, rel] of scopedFiles) {
  if (IS_ISOLATED_CI && isUnmountedSiblingRepo(root)) {
    continue;
  }
  const src = readTargetFile(root, rel);
  if (src === null) {
    continue;
  }
  const sanitizedForDash = src.replace(/\/\[[^\]]*\\u201[34][^\]]*\]\/[gi]*/g, '');
  const dashes = sanitizedForDash.match(DASH_RE) || [];
  if (dashes.length > 0) {
    fail(`Found ${dashes.length} illegal en/em-dash(es) in ${rel}`);
  } else {
    pass(`Zero dashes in ${rel}`);
  }

  const sanitizedForSlop = src.replace(/ROBUST INTELLIGENCE|exogram-vs-robust-intelligence/g, '');
  const slopMatches = sanitizedForSlop.match(SLOP_RE) || [];
  if (slopMatches.length > 0) {
    fail(`Found ${slopMatches.length} banned slop word(s) in ${rel}: [${[...new Set(slopMatches.map(m => m.toLowerCase()))].join(', ')}]`);
  } else {
    pass(`Zero banned slop words in ${rel}`);
  }
}

// 3. RichardEwing.io checks
{
  const glossaryPage = readTargetFile(RW_ROOT, 'app/glossary/[slug]/page.tsx');
  const autoEnrich = readTargetFile(RW_ROOT, 'app/glossary/auto-enrich.ts');
  if (glossaryPage !== null && autoEnrich !== null) {
    const mckinseyRe = /Assess your organization's current|Identify quick wins for|Create a 90-day/;
    if (mckinseyRe.test(glossaryPage) || mckinseyRe.test(autoEnrich)) {
      fail('RW glossary still contains generic McKinsey consulting template strings');
    } else {
      pass('RW glossary stripped generic consulting template boilerplate');
    }

    if (!FIRST_PERSON_RE.test(glossaryPage) || !glossaryPage.includes('**Step 1:') || !glossaryPage.includes('**Step 5:')) {
      fail('RW glossary/[slug]/page.tsx missing first-person operator steps or **Step 1..5 HowTo structure');
    } else {
      pass('RW glossary/[slug]/page.tsx has first-person operator steps + HowTo structure');
    }
  }

  const rwCompareFiles = [
    'app/compare/cursor-problems/page.tsx',
    'app/compare/ai-coding-agents/page.tsx',
    'app/compare/why-anthropic-bills-spike-with-tool-use/page.tsx',
    'app/compare/claude-md-is-not-governance/page.tsx',
    'app/compare/why-cfos-are-shutting-down-ai-pilots/page.tsx',
  ];
  for (const rel of rwCompareFiles) {
    const s = readTargetFile(RW_ROOT, rel);
    if (s === null) continue;
    const bodyMarker = s.includes('export default function') ? s.slice(s.indexOf('export default function')) : s;
    if (/What I |How I |What Happened When My|Why I Tell|I Tell |I've |I'd /.test(s) && FIRST_PERSON_RE.test(bodyMarker)) {
      pass(`RW comparison ${rel} contains first-person educational advice`);
    } else {
      fail(`RW comparison ${rel} missing first-person educational advice block`);
    }
  }
}

// 4. CareerWin.ai checks
async function verifyCareerWin() {
  if (!HAS_CW) {
    if (IS_ISOLATED_CI) {
      skip('CareerWin checks skipped in isolated single-repo CI');
    } else {
      fail(`Missing CareerWin repository at ${CW_ROOT}`);
    }
    return;
  }
  const cwResume = fs.readFileSync(path.join(CW_ROOT, 'app/resume-examples/[role]/page.js'), 'utf8');
  const in2026Count = (cwResume.match(/"In 2026,/g) || []).length;
  if (in2026Count > 0) {
    fail(`CW resume-examples still has ${in2026Count} repetitive "In 2026," openings`);
  } else {
    pass('CW resume-examples has 0 repetitive "In 2026," openings');
  }
  if (!cwResume.includes('What I Look For First on a')) {
    fail('CW resume-examples missing "What I Look For First on a {name} Resume" heading');
  } else {
    pass('CW resume-examples uses first-person hiring insider section heading');
  }

  const atsMod = await import(pathToFileURL(path.join(CW_ROOT, 'lib/atsData.js')).href);
  const atsEntries = Object.entries(atsMod.atsData || {});
  const missingAts = atsEntries.filter(([, v]) => !v.insiderAdvice || !v.twoMinuteFix || !FIRST_PERSON_RE.test(v.insiderAdvice));
  if (missingAts.length > 0) {
    fail(`CW atsData missing first-person insiderAdvice/twoMinuteFix on: ${missingAts.map(([k]) => k).join(', ')}`);
  } else {
    pass(`CW atsData has first-person insiderAdvice + twoMinuteFix across all ${atsEntries.length} systems`);
    checkUniqueOpeners('CW atsData insiderAdvice', atsEntries, (v) => v.insiderAdvice);
    checkNoBridgeOrSymmetry('CW atsData advice blocks', atsEntries, (v) => `${v.insiderAdvice}\n${v.twoMinuteFix}`);
  }

  const atsPage = fs.readFileSync(path.join(CW_ROOT, 'app/ats-screening/[system]/page.js'), 'utf8');
  if (atsPage.includes("'Organization'") && atsPage.includes("'CareerWin'") && !atsPage.includes('Richard Ewing') && atsPage.includes('insiderAdvice') && atsPage.includes('twoMinuteFix')) {
    pass('CW ats-screening page isolates author to CareerWin (Organization) and renders insiderAdvice + twoMinuteFix');
  } else {
    fail('CW ats-screening page missing CareerWin Organization schema isolation or insiderAdvice/twoMinuteFix rendering');
  }

  const compMod = await import(pathToFileURL(path.join(CW_ROOT, 'app/lib/competitorData.js')).href);
  const compEntries = Object.entries(compMod.competitorData || {});
  const compIn2026 = compEntries.filter(([, v]) => JSON.stringify(v).includes('In 2026,'));
  if (compIn2026.length > 0) {
    fail(`CW competitorData still contains "In 2026," on: ${compIn2026.map(([k]) => k).join(', ')}`);
  } else {
    pass('CW competitorData has 0 "In 2026," formula openings');
  }
  const completeCompEntries = compEntries.filter(([, v]) => Boolean(v.myInsiderTake && v.whenCompetitorFits));
  const firstPersonCompEntries = completeCompEntries.filter(([, v]) => FIRST_PERSON_RE.test(v.myInsiderTake));
  if (completeCompEntries.length < compEntries.length || firstPersonCompEntries.length < 60) {
    fail(`CW competitorData missing myInsiderTake/whenCompetitorFits (complete=${completeCompEntries.length}/${compEntries.length}, firstPerson=${firstPersonCompEntries.length})`);
  } else {
    pass(`CW competitorData has myInsiderTake + whenCompetitorFits across ${completeCompEntries.length}/${compEntries.length} competitors (${firstPersonCompEntries.length} first-person)`);
    checkUniqueOpeners('CW competitorData myInsiderTake', firstPersonCompEntries, (v) => v.myInsiderTake);
    checkNoBridgeOrSymmetry('CW competitorData advice blocks', completeCompEntries, (v) => `${v.myInsiderTake}\n${v.whenCompetitorFits}`);
  }

  const cwComparePage = fs.readFileSync(path.join(CW_ROOT, 'app/compare/[slug]/page.js'), 'utf8');
  if (cwComparePage.includes('data.myInsiderTake') && cwComparePage.includes('data.whenCompetitorFits') && cwComparePage.includes('Richard Ewing')) {
    pass('CW compare/[slug]/page.js renders myInsiderTake + whenCompetitorFits + Person author');
  } else {
    fail('CW compare/[slug]/page.js not wired to myInsiderTake / whenCompetitorFits / Richard Ewing author');
  }

  const cwWhyNot = fs.readFileSync(path.join(CW_ROOT, 'app/why-not-chatgpt/page.js'), 'utf8');
  if (cwWhyNot.includes("'Person'") && cwWhyNot.includes('Richard Ewing') && /How I Use (?:\$20\/mo Chat Projects|ChatGPT) Myself/.test(cwWhyNot)) {
    pass('CW why-not-chatgpt credits Richard Ewing (Person) and teaches first-person workflow');
  } else {
    fail('CW why-not-chatgpt missing Person attribution or first-person workflow block');
  }
}

// 5. Exogram.ai checks
function verifyExogram() {
  if (!HAS_EX) {
    if (IS_ISOLATED_CI) {
      skip('Exogram checks skipped in isolated single-repo CI');
    } else {
      fail(`Missing Exogram repository at ${EX_ROOT}`);
    }
    return;
  }
  const exCompareData = fs.readFileSync(path.join(EX_ROOT, 'src/app/compare/[slug]/data.ts'), 'utf8');
  const exComparePage = fs.readFileSync(path.join(EX_ROOT, 'src/app/compare/[slug]/page.tsx'), 'utf8');
  const flagshipMatch = exCompareData.match(/export const FLAGSHIP_COMPARISON_SLUGS = \[([\s\S]*?)\] as const;/);
  const flagshipSlugs = flagshipMatch ? [...flagshipMatch[1].matchAll(/"([^"]+)"/g)].map(m => m[1]) : [];
  const noticedMatches = [...exCompareData.matchAll(/whatINoticed:\s*(?:"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)/g)];
  const honestAdviceMatches = [...exCompareData.matchAll(/"?honestAdvice"?\s*:\s*\{/g)];
  const totalCovered = noticedMatches.length + honestAdviceMatches.length;
  const builderBlocks = [...exCompareData.matchAll(/builderFieldNote:\s*\{([\s\S]*?)\n\s*\}/g)];
  if (flagshipSlugs.length >= 50 && totalCovered >= flagshipSlugs.length) {
    pass(`EX compare data has ${noticedMatches.length} builderFieldNote + ${honestAdviceMatches.length} conversationalExperience blocks covering ${flagshipSlugs.length} flagship slugs`);
    checkUniqueOpeners(
      'EX compare whatINoticed',
      noticedMatches.map((m, idx) => [`comp_${idx}`, m[1] || m[2]]),
      (v) => v
    );
    checkNoBridgeOrSymmetry(
      'EX compare builderFieldNote blocks',
      builderBlocks.map((m, idx) => [`comp_${idx}`, m[1]]),
      (v) => v
    );
  } else {
    fail(`EX compare data missing builderFieldNote/conversationalExperience across flagship slugs (flagship=${flagshipSlugs.length}, covered=${totalCovered})`);
  }
  if (!exComparePage.includes('builderFieldNote') || !exComparePage.includes('Builder Field Note')) {
    fail('EX compare/[slug]/page.tsx does not render builderFieldNote');
  } else {
    pass('EX compare/[slug]/page.tsx renders builderFieldNote');
  }

  const exUseData = fs.readFileSync(path.join(EX_ROOT, 'src/app/use-cases/[slug]/data.ts'), 'utf8');
  const exUsePage = fs.readFileSync(path.join(EX_ROOT, 'src/app/use-cases/[slug]/page.tsx'), 'utf8');
  const brokeMatches = [...exUseData.matchAll(/whatBrokeFirst:\s*(?:"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)/g)];
  const adviceBlocks = [...exUseData.matchAll(/founderAdvice:\s*\{([\s\S]*?)\n\s*\}/g)];
  const diagTypeMatches = [...exUseData.matchAll(/diagramType:\s*['"](sentinel|dual-engine|portable-graph|living-graph)['"]/g)];
  if (brokeMatches.length >= 17 && diagTypeMatches.length >= 17) {
    pass(`EX use-cases data has ${brokeMatches.length} founderAdvice blocks and ${diagTypeMatches.length} diagramType entries`);
    checkUniqueOpeners(
      'EX use-cases whatBrokeFirst',
      brokeMatches.map((m, idx) => [`uc_${idx}`, m[1] || m[2]]),
      (v) => v
    );
    checkNoBridgeOrSymmetry(
      'EX use-cases founderAdvice blocks',
      adviceBlocks.map((m, idx) => [`uc_${idx}`, m[1]]),
      (v) => v
    );
  } else {
    fail(`EX use-cases missing founderAdvice or diagramType across 17 flagships (whatBrokeFirst=${brokeMatches.length}, diagramType=${diagTypeMatches.length})`);
  }

  const hasAll4Diagrams =
    exUsePage.includes('DualEngineArchitectureDiagram') &&
    exUsePage.includes('SiloedMemoryVsPortableGraphDiagram') &&
    exUsePage.includes('FastMcpSentinelDiagram') &&
    exUsePage.includes('LivingGraphTopologyDiagram') &&
    exUsePage.includes('founderAdvice');
  if (!hasAll4Diagrams) {
    fail('EX use-cases/[slug]/page.tsx missing all 4 architecture diagrams or founderAdvice rendering');
  } else {
    pass('EX use-cases/[slug]/page.tsx wires all 4 SVG diagrams (17/17 coverage) and founderAdvice');
  }

  const exBlog = fs.readFileSync(path.join(EX_ROOT, 'src/app/blog/claude-vs-chatgpt-vs-gemini-memory-comparison-2026/page.tsx'), 'utf8');
  if (exBlog.includes('SiloedMemoryVsPortableGraphDiagram') && FIRST_PERSON_RE.test(exBlog) && exBlog.includes('How I Split')) {
    pass('EX multi-model memory blog teaches first-person split and embeds SVG diagram');
  } else {
    fail('EX multi-model memory blog missing SiloedMemoryVsPortableGraphDiagram or first-person workflow teaching');
  }
}

// 6. Cite-YES Train-NO Cross-Domain Parity Gate
function verifyCiteYesTrainNoParity() {
  const expectedSignal = 'ai-train=no, search=yes, ai-input=yes';

  const rwRobots = fs.readFileSync(path.join(RW_ROOT, 'app/robots.ts'), 'utf8');
  const rwMw = fs.readFileSync(path.join(RW_ROOT, 'middleware.ts'), 'utf8');
  const rwPatch = fs.readFileSync(path.join(RW_ROOT, 'scripts/patch-worker.mjs'), 'utf8');
  if (
    ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'].every((b) => rwRobots.includes(b)) &&
    rwMw.includes(expectedSignal) &&
    rwPatch.includes(expectedSignal)
  ) {
    pass('RW enforces Cite-YES Train-NO across robots.ts, middleware.ts, and patch-worker.mjs');
  } else {
    fail('RW missing Cite-YES Train-NO training bot disallows or Content-Signal parity');
  }

  if (!HAS_CW) {
    if (!IS_ISOLATED_CI) {
      fail(`CW parity check skipped: missing ${CW_ROOT}`);
    }
  } else {
    const cwRobots = fs.readFileSync(path.join(CW_ROOT, 'app/robots.js'), 'utf8');
    const cwMw = fs.readFileSync(path.join(CW_ROOT, 'middleware.js'), 'utf8');
    const cwPatch = fs.readFileSync(path.join(CW_ROOT, 'scripts/patch-worker.cjs'), 'utf8');
    const cwNext = fs.readFileSync(path.join(CW_ROOT, 'next.config.mjs'), 'utf8');
    if (
      ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'].every((b) => cwRobots.includes(b)) &&
      cwMw.includes(expectedSignal) &&
      cwPatch.includes(expectedSignal) &&
      !/noai/i.test(cwNext)
    ) {
      pass('CW enforces Cite-YES Train-NO across robots.js, middleware.js, patch-worker.cjs, and zero global noai');
    } else {
      fail('CW missing Cite-YES Train-NO training bot disallows, Content-Signal, or has noai header leak');
    }
  }

  if (!HAS_EX) {
    if (!IS_ISOLATED_CI) {
      fail(`EX parity check skipped: missing ${EX_ROOT}`);
    }
  } else {
    const exRobots = fs.readFileSync(path.join(EX_ROOT, 'public/robots.txt'), 'utf8');
    const exDisallowSlice = exRobots.includes('DISALLOWED AI MODEL TRAINING')
      ? exRobots.slice(exRobots.indexOf('DISALLOWED AI MODEL TRAINING'))
      : '';
    const exWorker = fs.readFileSync(path.join(EX_ROOT, 'worker-wrapper.ts'), 'utf8');
    if (
      ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'GrokBot', 'DeepSeekBot'].every((b) =>
        exDisallowSlice.includes(b)
      ) &&
      exWorker.includes(expectedSignal)
    ) {
      pass('EX enforces Cite-YES Train-NO across public/robots.txt and worker-wrapper.ts');
    } else {
      fail('EX missing Cite-YES Train-NO training bot disallows in robots.txt or Content-Signal in worker-wrapper.ts');
    }
  }
}

await verifyCareerWin();
verifyExogram();
verifyCiteYesTrainNoParity();

console.log(`\nSUMMARY: ${passed} passed, ${skipped} skipped, ${errors} failed.`);
process.exit(errors === 0 ? 0 : 1);
