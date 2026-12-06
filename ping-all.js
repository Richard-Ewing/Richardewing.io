#!/usr/bin/env node
'use strict';

/**
 * Legacy compatibility shim for ping-all.js
 *
 * Full-sitemap bulk IndexNow POST submissions are permanently disabled because
 * re-submitting 1,200+ unchanged URLs triggers Bing Webmaster Tools ruleId=120
 * ("IndexNow is in batch mode") and wastes Cloudflare Worker crawl CPU.
 *
 * This wrapper delegates directly to diff-only single-URL Streaming Mode in
 * ping-indexnow.js (--git-diff).
 */

const path = require('path');
const { execFileSync } = require('child_process');

console.log(
  'Notice: Full-sitemap batch IndexNow pings are disabled (prevents Bing ruleId=120 "IndexNow is in batch mode").'
);
console.log('Delegating to diff-only Streaming Mode via ping-indexnow.js --git-diff...');

const forwardArgs = process.argv.slice(2);
const args = [path.join(__dirname, 'ping-indexnow.js'), '--git-diff', ...forwardArgs];

try {
  execFileSync(process.execPath, args, { stdio: 'inherit', cwd: __dirname });
  process.exit(0);
} catch (err) {
  process.exit(typeof err.status === 'number' ? err.status : 1);
}
