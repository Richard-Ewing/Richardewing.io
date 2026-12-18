import { NextResponse } from 'next/server';

export const SEARCH_CRAWLER_RE =
    /\b(googlebot|googleother|google-extended|google-cloudvertexbot|google-notebooklm|adsbot-google|mediapartners-google|bingbot|adidxbot|applebot|applebot-extended|duckduckbot|duckassistbot|yandexbot|bravebot|slurp|oai-searchbot|chatgpt-user|gptbot|claude-searchbot|claude-user|claudebot|anthropic-ai|perplexitybot|perplexity-user|amzn-searchbot|amzn-user|amazonbot|youbot|exasearchbot|meta-externalagent|meta-webindexer|facebookexternalhit|facebookbot|facebot|linkedinbot|twitterbot|slackbot|discordbot|whatsapp|telegrambot|pinterestbot|bytespider|tiktokspider|ccbot|petalbot|semrushbot|ahrefsbot|mj12bot|dotbot|awariobot|barkrowler|dataforseobot|blexbot|serpstatbot|headlesschrome|phantomjs|playwright|puppeteer|curl|python|go-http-client|axios|node-fetch|wget|scrapy|httpclient|undici)\b/i;

export function isBuyPrefetchOrCrawler(request: Request): boolean {
    const ua = request.headers.get('user-agent') || '';
    const purpose = (request.headers.get('purpose') || '').toLowerCase();
    const secPurpose = (request.headers.get('sec-purpose') || '').toLowerCase();
    const isPrefetchOrRsc =
        purpose.includes('prefetch') ||
        secPurpose.includes('prefetch') ||
        request.headers.get('rsc') === '1' ||
        request.headers.has('next-router-prefetch') ||
        request.headers.has('next-router-segment-prefetch');
    return isPrefetchOrRsc || SEARCH_CRAWLER_RE.test(ua);
}

export function buildBuyStubResponse(title = 'Checkout Endpoint'): NextResponse {
    const safeTitle = title.replace(/[<>&"']/g, '');
    return new NextResponse(
        `<!doctype html><html><head><meta name="robots" content="noindex, nofollow"><title>${safeTitle}</title></head><body></body></html>`,
        {
            status: 200,
            headers: {
                'Content-Type': 'text/html; charset=utf-8',
                'X-Robots-Tag': 'noindex, nofollow',
                'Cache-Control': 'private, no-store',
                'Cloudflare-CDN-Cache-Control': 'no-store',
                'CDN-Cache-Control': 'no-store',
                'X-RW-Buy-Shield': 'STUB-200',
            },
        }
    );
}

export function sanitizeBuySeg(val: string, fallback: string, maxLen: number): string {
    return (
        val
            .replace(/--+/g, '-')
            .replace(/[^a-zA-Z0-9_-]/g, '')
            .replace(/^-+|-+$/g, '')
            .slice(0, maxLen) || fallback
    );
}

export const BUY_GATE_DEFAULT_SECRET = 'rw-buy-gate-v2-2026-12';
export const BUY_GATE_MIN_DWELL_MS = 250;
export const BUY_GATE_TTL_MS = 300_000;
export const BUY_GATE_PROOF_RE = /^(?:kbd|p[1-9]\d{0,4})$/;

export interface BuyGateContext {
    isEnterprise: boolean;
    productId: string;
    source: string;
    moduleId?: string;
    userAgent: string;
    secret?: string;
}

export function getBuyGateSecret(overrideSecret?: string): string {
    const base =
        overrideSecret ||
        process.env.CLERK_SECRET_KEY ||
        process.env.STRIPE_WEBHOOK_SECRET ||
        BUY_GATE_DEFAULT_SECRET;
    return `rw-buy-gate-v2:${base}`;
}

function timingSafeHexEqual(a: string, b: string): boolean {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
}

export async function computeBuyGateSignature(
    ctx: BuyGateContext,
    tsMs: number
): Promise<string> {
    const secret = getBuyGateSecret(ctx.secret);
    const uaSlice = (ctx.userAgent || '').slice(0, 80);
    const safeModuleId = ctx.moduleId || '';
    const message = `${ctx.isEnterprise ? 'ent' : 'std'}|${ctx.productId}|${ctx.source}|${safeModuleId}|${tsMs}|${uaSlice}`;
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw',
        enc.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(message));
    return Array.from(new Uint8Array(sigBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 32);
}

export async function mintBuyGateTokenParts(
    ctx: BuyGateContext,
    nowMs = Date.now()
): Promise<{ tsMs: number; sig: string }> {
    const tsMs = Math.trunc(nowMs);
    const sig = await computeBuyGateSignature(ctx, tsMs);
    return { tsMs, sig };
}

export async function verifyBuyGateToken(
    gt: string | null | undefined,
    ctx: BuyGateContext,
    nowMs = Date.now()
): Promise<boolean> {
    if (typeof gt !== 'string' || !gt) return false;
    const parts = gt.split('.');
    if (parts.length !== 3) return false;
    const [tsStr, sigHex, proof] = parts;
    if (
        !/^\d{12,15}$/.test(tsStr) ||
        !/^[0-9a-f]{32}$/.test(sigHex) ||
        !BUY_GATE_PROOF_RE.test(proof)
    ) {
        return false;
    }
    const tsMs = Number(tsStr);
    if (!Number.isSafeInteger(tsMs)) return false;
    const ageMs = nowMs - tsMs;
    if (ageMs < BUY_GATE_MIN_DWELL_MS || ageMs > BUY_GATE_TTL_MS) {
        return false;
    }
    const expectedSig = await computeBuyGateSignature(ctx, tsMs);
    return timingSafeHexEqual(sigHex, expectedSig);
}

function serializeInlineJsValue(value: string): string {
    return JSON.stringify(value)
        .replace(/</g, '\\u003c')
        .replace(/>/g, '\\u003e')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');
}

export function buildBuyGateResponse(
    baseHref: string,
    tsMs: number,
    sig: string
): NextResponse {
    const trimmedUrl = typeof baseHref === 'string' ? baseHref.trim() : '';
    const safeBaseHref =
        trimmedUrl.startsWith('/api/buy/') && !trimmedUrl.startsWith('//')
            ? trimmedUrl.replace(/["'<>]/g, '')
            : '/services';
    const serializedBaseHref = serializeInlineJsValue(safeBaseHref);
    const serializedSig = serializeInlineJsValue(sig);
    const safeTs = String(Math.trunc(tsMs));
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Secure Checkout Verification</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#FAF9F6;color:#1a1a1a;font-family:system-ui,-apple-system,sans-serif;padding:24px}.card{max-width:460px;width:100%;background:#ffffff;border:1px solid #d4d0c5;border-radius:16px;padding:32px;box-shadow:0 8px 30px rgba(30,41,36,0.08)}.eyebrow{font-family:ui-monospace,monospace;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#1f3b2c;margin-bottom:10px}h1{font-size:22px;margin:0 0 10px;line-height:1.25}p{font-size:14px;line-height:1.6;color:#526058;margin:0 0 22px}.btn{display:inline-block;width:100%;box-sizing:border-box;text-align:center;padding:14px 20px;border-radius:10px;background:#1f3b2c;color:#ffffff;font-weight:700;font-size:14px;text-decoration:none;border:0;cursor:pointer;font-family:inherit;transition:opacity .15s ease,background-color .15s ease}.btn:hover:not(:disabled){background:#162e26}.btn:disabled{opacity:.72;cursor:wait}.status{min-height:18px;margin:10px 0 0;font-size:12px;color:#526058;text-align:center}.back{display:block;text-align:center;margin-top:14px;font-size:12px;color:#526058;text-decoration:underline}</style></head><body><main class="card"><div class="eyebrow">Richard Ewing Advisory Checkout</div><h1>Continue to Secure Stripe Checkout</h1><p>Confirm below to open your secure Stripe checkout session.</p><button type="button" class="btn" id="rw-buy-continue" disabled aria-busy="true">Continue to Secure Stripe Checkout -&gt;</button><p class="status" id="rw-buy-status" aria-live="polite"></p><noscript><p style="margin-top:12px;font-size:12px;color:#7f1d1d">Enable JavaScript to continue to secure Stripe checkout.</p></noscript><a class="back" href="/services">Return to Services</a></main><script>(function(){var btn=document.getElementById("rw-buy-continue");if(!btn)return;var st=document.getElementById("rw-buy-status");var baseHref=${serializedBaseHref};var ts=${safeTs};var sig=${serializedSig};var loadedAt=Date.now();var downAt=0,downX=0,downY=0;setTimeout(function(){btn.disabled=false;btn.removeAttribute("aria-busy");},300);window.addEventListener("pageshow",function(ev){if(ev.persisted&&btn){btn.disabled=false;btn.removeAttribute("aria-busy");btn.textContent="Continue to Secure Stripe Checkout ->";if(st)st.textContent="";}});btn.addEventListener("pointerdown",function(e){if(!e.isTrusted)return;var r=btn.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){downAt=Date.now();downX=Math.round(e.clientX);downY=Math.round(e.clientY);}});btn.addEventListener("click",function(e){if(!e.isTrusted||navigator.webdriver)return;var now=Date.now();if(now-loadedAt<260){if(st)st.textContent="Confirming session... click again.";return;}var proof="";if(e.detail===0){proof="kbd";}else if(downAt>0){var holdMs=now-downAt;if(holdMs>=0&&(downX>0||downY>0)){proof="p"+Math.min(9999,Math.max(1,holdMs));}}if(!proof){if(st)st.textContent="Please press and release the button to continue.";return;}btn.disabled=true;btn.textContent="Opening Stripe Checkout...";var sep=baseHref.indexOf("?")>=0?"&":"?";window.location.assign(baseHref+sep+"gt="+ts+"."+sig+"."+proof);});})();</script></body></html>`;
    return new NextResponse(html, {
        status: 200,
        headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'private, no-store',
            'Cloudflare-CDN-Cache-Control': 'no-store',
            'CDN-Cache-Control': 'no-store',
            'X-Frame-Options': 'SAMEORIGIN',
            'X-Content-Type-Options': 'nosniff',
            'X-RW-Buy-Shield': 'GATE-200',
        },
    });
}
