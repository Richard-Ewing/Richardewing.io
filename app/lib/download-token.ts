export type DownloadScope = 'kit29' | 'kit79' | 'ai_starter' | 'all';

export const SCOPE_RANK: Record<DownloadScope, number> = {
    kit29: 1,
    kit79: 2,
    ai_starter: 3,
    all: 4,
};

export const PUBLIC_LEAD_MAGNET_DOWNLOADS = new Set([
    '/downloads/deterministic-control-layer-board.pdf',
    '/downloads/agentic-drift-matrix.xlsx',
    '/downloads/ai-unit-economics-audit.xlsx',
]);

export const DIRECT_TOOLKIT_PRODUCT_IDS = new Set([
    'premium_guide_29',
    'operating_kit_standard',
    'premium_guide_79',
    'operating_kit_complete',
    'premium_guide_99',
    'premium_guide_129',
    'premium_guide_149',
    'premium_bundle_ultimate',
]);

export const KIT79_OR_HIGHER_IDS = new Set([
    'premium_guide_79',
    'operating_kit_complete',
    'premium_bundle_ultimate',
    'premium_guide_99',
    'premium_guide_129',
    'premium_guide_149',
]);

export const BUY_POST_PROOF_RE = /^(?:kbd|p[1-9]\d{0,4}|click_[1-9]\d{0,6})$/;

export function isDirectToolkitFulfillmentProduct(productId: string | null | undefined): boolean {
    const id = String(productId || '').trim();
    if (!id) return false;
    return (
        DIRECT_TOOLKIT_PRODUCT_IDS.has(id) ||
        id.startsWith('guide_') ||
        id.startsWith('skill_')
    );
}

export function resolveDigitalProductDownloadScope(
    productId: string | null | undefined,
    amountCents = 0
): DownloadScope | null {
    const id = String(productId || '').trim();
    if (
        id === 'ai_integration_complete' ||
        id === 'all_access_pass' ||
        id === 'full_curriculum' ||
        id === 'team_license_pass'
    ) {
        return 'all';
    }
    if (id === 'ai_integration_starter') {
        return 'ai_starter';
    }
    if (KIT79_OR_HIGHER_IDS.has(id) || id.startsWith('skill_')) {
        return 'kit79';
    }
    if (
        id === 'premium_guide_29' ||
        id === 'operating_kit_standard' ||
        id.startsWith('guide_')
    ) {
        return amountCents >= 7900 ? 'kit79' : 'kit29';
    }
    return null;
}

export function resolveClerkUserDownloadScope(publicMetadata: Record<string, unknown> | null | undefined): DownloadScope | null {
    if (!publicMetadata || typeof publicMetadata !== 'object') return null;
    const hasSub = publicMetadata.has_yearly_subscription === true;
    const hasPrem = publicMetadata.has_premium_guide_access === true;
    const items = Array.isArray(publicMetadata.unlocked_items)
        ? (publicMetadata.unlocked_items as string[])
        : [];
    const assets = Array.isArray(publicMetadata.unlocked_assets)
        ? (publicMetadata.unlocked_assets as string[])
        : [];

    if (
        hasSub ||
        items.includes('ai_integration_complete') ||
        assets.includes('ai_integration_complete') ||
        items.includes('all_access_pass') ||
        items.includes('full_curriculum') ||
        items.includes('team_license_pass')
    ) {
        return 'all';
    }
    if (items.includes('ai_integration_starter') || assets.includes('ai_integration_starter')) {
        return 'ai_starter';
    }
    if (
        assets.length > 0 ||
        items.some((id) => KIT79_OR_HIGHER_IDS.has(id) || id.startsWith('skill_'))
    ) {
        return 'kit79';
    }
    if (
        hasPrem ||
        items.some((id) => id === 'premium_guide_29' || id === 'operating_kit_standard' || id.startsWith('guide_'))
    ) {
        return 'kit29';
    }
    return null;
}

export function sanitizeCancelPath(rawPath: string | null | undefined, fallback: string): string {
    if (typeof rawPath !== 'string') return fallback;
    const trimmed = rawPath.trim();
    if (
        !trimmed ||
        !trimmed.startsWith('/') ||
        trimmed.startsWith('//') ||
        /[\r\n\t\s]/.test(trimmed) ||
        trimmed.length > 160
    ) {
        return fallback;
    }
    const clean = trimmed.split('#')[0].split('?')[0];
    if (!/^\/[a-zA-Z0-9/_-]*$/.test(clean)) return fallback;
    return clean || fallback;
}

export function isAllowedBuyOrigin(
    originHeader: string | null | undefined,
    requestUrl?: URL | string
): boolean {
    const raw = String(originHeader || '').trim().toLowerCase();
    if (!raw) return false;
    try {
        const parsedOrigin = new URL(raw);
        let reqParsed: URL | null = null;
        if (requestUrl) {
            reqParsed = typeof requestUrl === 'string' ? new URL(requestUrl) : requestUrl;
        }
        const reqHost = reqParsed ? reqParsed.hostname.toLowerCase() : 'www.richardewing.io';
        const isReqLocal = reqHost === 'localhost' || reqHost === '127.0.0.1';
        const isReqWorkersPreview = reqHost.endsWith('.workers.dev');

        if (isReqLocal || isReqWorkersPreview) {
            return Boolean(reqParsed && parsedOrigin.origin.toLowerCase() === reqParsed.origin.toLowerCase());
        }
        return (
            parsedOrigin.protocol === 'https:' &&
            (parsedOrigin.hostname === 'www.richardewing.io' || parsedOrigin.hostname === 'richardewing.io')
        );
    } catch {
        return false;
    }
}

export function getDownloadTokenSecret(overrideSecret?: string): string | null {
    const base = (
        overrideSecret ||
        process.env.STRIPE_WEBHOOK_SECRET ||
        process.env.CLERK_SECRET_KEY ||
        ''
    ).trim();
    if (!base) {
        return null;
    }
    return `rw-dl-v1:${base}`;
}

function timingSafeHexEqual(a: string, b: string): boolean {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
        diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
}

async function signDownloadPayload(
    expUnixSec: number,
    scope: DownloadScope,
    secretOverride?: string
): Promise<string | null> {
    const secret = getDownloadTokenSecret(secretOverride);
    if (!secret) return null;
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
        'raw',
        enc.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
    );
    const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(`${expUnixSec}|${scope}`));
    return Array.from(new Uint8Array(sigBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 32);
}

export async function mintDownloadToken(
    scope: DownloadScope = 'kit29',
    ttlSeconds = 30 * 86400,
    nowSec = Math.floor(Date.now() / 1000),
    secretOverride?: string
): Promise<string> {
    const expUnixSec = Math.trunc(nowSec + ttlSeconds);
    const sig = await signDownloadPayload(expUnixSec, scope, secretOverride);
    if (!sig) return '';
    return `${expUnixSec}.${scope}.${sig}`;
}

export async function verifyDownloadToken(
    rawToken: string | null | undefined,
    nowSec = Math.floor(Date.now() / 1000),
    secretOverride?: string
): Promise<{ valid: boolean; scope: DownloadScope | null; expUnixSec: number }> {
    if (typeof rawToken !== 'string' || !rawToken) {
        return { valid: false, scope: null, expUnixSec: 0 };
    }
    const parts = rawToken.trim().split('.');
    if (parts.length !== 3) {
        return { valid: false, scope: null, expUnixSec: 0 };
    }
    const [expStr, rawScope, sigHex] = parts;
    if (
        !/^\d{9,12}$/.test(expStr) ||
        (rawScope !== 'kit29' && rawScope !== 'kit79' && rawScope !== 'ai_starter' && rawScope !== 'all') ||
        !/^[0-9a-f]{32}$/.test(sigHex)
    ) {
        return { valid: false, scope: null, expUnixSec: 0 };
    }
    const expUnixSec = Number(expStr);
    if (!Number.isSafeInteger(expUnixSec) || expUnixSec <= nowSec) {
        return { valid: false, scope: null, expUnixSec: 0 };
    }
    const expectedSig = await signDownloadPayload(expUnixSec, rawScope, secretOverride);
    if (!expectedSig || !timingSafeHexEqual(sigHex, expectedSig)) {
        return { valid: false, scope: null, expUnixSec: 0 };
    }
    return { valid: true, scope: rawScope, expUnixSec };
}
