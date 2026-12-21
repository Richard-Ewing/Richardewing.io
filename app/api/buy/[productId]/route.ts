import { NextResponse } from 'next/server';
import { PRODUCTS } from '@/lib/products';
import { auth } from '@clerk/nextjs/server';
import {
    buildBuyGateResponse,
    buildBuyStubResponse,
    isBuyPrefetchOrCrawler,
    mintBuyGateTokenParts,
    sanitizeBuySeg,
    verifyBuyGateToken,
} from '@/app/lib/buy-shield';
import {
    createEphemeralStripeCheckoutSession,
    isInternalProductRoute,
} from '@/app/lib/stripe-checkout-session';
import {
    BUY_POST_PROOF_RE,
    isAllowedBuyOrigin,
    sanitizeCancelPath,
} from '@/app/lib/download-token';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
    'Cache-Control': 'private, no-store',
    'Cloudflare-CDN-Cache-Control': 'no-store',
    'CDN-Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, follow',
};

export async function GET(
    request: Request,
    { params }: { params: Promise<{ productId: string }> }
) {
    if (isBuyPrefetchOrCrawler(request)) {
        return buildBuyStubResponse('Checkout Endpoint');
    }

    const { productId } = await params;
    const product = Object.prototype.hasOwnProperty.call(PRODUCTS, productId)
        ? PRODUCTS[productId]
        : undefined;

    const reqUrl = new URL(request.url);
    const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(reqUrl.host);
    const isPreview = reqUrl.hostname.endsWith('.workers.dev');
    const canonicalOrigin = isLocal || isPreview ? reqUrl.origin : 'https://www.richardewing.io';

    if (!product || !product.paymentLink) {
        return NextResponse.redirect(new URL('/checkout-pending', canonicalOrigin), {
            status: 307,
            headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'MISSING-307' },
        });
    }

    const rawSource = sanitizeBuySeg(reqUrl.searchParams.get('source') || 'direct', 'direct', 40);
    const safeProductId = sanitizeBuySeg(productId, 'item', 60);
    const moduleId = productId === 'single_module' ? reqUrl.searchParams.get('moduleId') : null;
    const safeModuleId = moduleId ? sanitizeBuySeg(moduleId, 'mod', 40) : '';

    const userAgent = request.headers.get('user-agent') || '';
    const gateCtx = {
        isEnterprise: false,
        productId,
        source: rawSource,
        moduleId: safeModuleId,
        userAgent,
    };

    const isValidGate = await verifyBuyGateToken(reqUrl.searchParams.get('gt'), gateCtx);
    if (!isValidGate) {
        const moduleQuery = safeModuleId ? `&moduleId=${encodeURIComponent(safeModuleId)}` : '';
        const baseHref = `/api/buy/${encodeURIComponent(productId)}?source=${encodeURIComponent(rawSource)}${moduleQuery}`;
        const { tsMs, sig } = await mintBuyGateTokenParts(gateCtx);
        return buildBuyGateResponse(baseHref, tsMs, sig);
    }

    if (isInternalProductRoute(product.paymentLink)) {
        return NextResponse.redirect(new URL(product.paymentLink, canonicalOrigin), {
            status: 307,
            headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'INTERNAL-307' },
        });
    }

    if (request.method.toUpperCase() === 'HEAD') {
        return new NextResponse(null, {
            status: 204,
            headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'HEAD-204' },
        });
    }

    const specificItemId =
        productId === 'single_module' && safeModuleId
            ? `module_${safeModuleId}`
            : safeProductId;

    let clerkUserId: string | null = null;
    const cookieHeader = (request.headers.get('cookie') || '').toLowerCase();
    const hasClerkCookie =
        cookieHeader.includes('__session') ||
        cookieHeader.includes('__clerk') ||
        /__client_uat=(?!0(?:;|$))[^;]+/.test(cookieHeader);

    if (hasClerkCookie) {
        try {
            const authResult = await Promise.race([
                auth(),
                new Promise<{ userId: null }>((resolve) =>
                    setTimeout(() => resolve({ userId: null }), 1200)
                ),
            ]);
            if (authResult?.userId) {
                clerkUserId = authResult.userId;
            }
        } catch {
            // Proceed to guest checkout if Clerk lookup errors
        }
    }

    const clientReferenceId = clerkUserId
        ? `${clerkUserId}--${specificItemId}`.slice(0, 200)
        : `hg--${rawSource}--${specificItemId}`.slice(0, 200);

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY?.trim() || '';
    const session = await createEphemeralStripeCheckoutSession({
        stripeSecretKey,
        productId,
        product,
        clientReferenceId,
        specificItemId,
        source: rawSource,
        moduleId: safeModuleId || undefined,
        isEnterprise: false,
        canonicalOrigin,
    });

    if (!session) {
        return NextResponse.redirect(new URL('/checkout-pending', canonicalOrigin), {
            status: 307,
            headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'SESSION-ERR-307' },
        });
    }

    return NextResponse.redirect(session.url, {
        status: 303,
        headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'NEXT-SESSION-303' },
    });
}

export async function POST(
    request: Request,
    { params }: { params: Promise<{ productId: string }> }
) {
    if (isBuyPrefetchOrCrawler(request)) {
        return NextResponse.json(
            { ok: false, error: 'Automated checkout requests are blocked.' },
            { status: 403, headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'POST-DENIED-403' } }
        );
    }

    const originHeader = request.headers.get('origin');
    if (!isAllowedBuyOrigin(originHeader, request.url)) {
        return NextResponse.json(
            { ok: false, error: 'Invalid checkout origin.' },
            { status: 403, headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'POST-DENIED-403' } }
        );
    }

    let humanProof = '';
    let rawCancelPath = '';
    const contentType = (request.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('application/json')) {
        const body = (await request.json().catch(() => null)) as {
            humanProof?: string;
            cancelPath?: string;
        } | null;
        humanProof = typeof body?.humanProof === 'string' ? body.humanProof.trim() : '';
        rawCancelPath = typeof body?.cancelPath === 'string' ? body.cancelPath.trim() : '';
    } else {
        const formData = await request.formData().catch(() => null);
        humanProof = String(formData?.get('humanProof') || '').trim();
        rawCancelPath = String(formData?.get('cancelPath') || '').trim();
    }

    if (!BUY_POST_PROOF_RE.test(humanProof)) {
        return NextResponse.json(
            { ok: false, error: 'Human interaction proof required.' },
            { status: 403, headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'POST-DENIED-403' } }
        );
    }

    const { productId } = await params;
    const product = Object.prototype.hasOwnProperty.call(PRODUCTS, productId)
        ? PRODUCTS[productId]
        : undefined;

    const reqUrl = new URL(request.url);
    const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(reqUrl.host);
    const isPreview = reqUrl.hostname.endsWith('.workers.dev');
    const canonicalOrigin = isLocal || isPreview ? reqUrl.origin : 'https://www.richardewing.io';
    const wantsJson = (request.headers.get('accept') || '').toLowerCase().includes('application/json');

    if (!product || !product.paymentLink) {
        if (wantsJson) {
            return NextResponse.json(
                { ok: false, error: 'Product not found.' },
                { status: 404, headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'MISSING-404' } }
            );
        }
        return NextResponse.redirect(new URL('/checkout-pending', canonicalOrigin), {
            status: 303,
            headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'MISSING-307' },
        });
    }

    if (isInternalProductRoute(product.paymentLink)) {
        const destUrl = new URL(product.paymentLink, canonicalOrigin).toString();
        if (wantsJson) {
            return NextResponse.json(
                { ok: true, url: destUrl },
                { status: 200, headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'INTERNAL-JSON-200' } }
            );
        }
        return NextResponse.redirect(destUrl, {
            status: 303,
            headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'INTERNAL-307' },
        });
    }

    const rawSource = sanitizeBuySeg(reqUrl.searchParams.get('source') || 'direct', 'direct', 40);
    const safeProductId = sanitizeBuySeg(productId, 'item', 60);
    const moduleId = productId === 'single_module' ? reqUrl.searchParams.get('moduleId') : null;
    const safeModuleId = moduleId ? sanitizeBuySeg(moduleId, 'mod', 40) : '';
    const specificItemId =
        productId === 'single_module' && safeModuleId
            ? `module_${safeModuleId}`
            : safeProductId;

    let clerkUserId: string | null = null;
    const cookieHeader = (request.headers.get('cookie') || '').toLowerCase();
    const hasClerkCookie =
        cookieHeader.includes('__session') ||
        cookieHeader.includes('__clerk') ||
        /__client_uat=(?!0(?:;|$))[^;]+/.test(cookieHeader);

    if (hasClerkCookie) {
        try {
            const authResult = await Promise.race([
                auth(),
                new Promise<{ userId: null }>((resolve) =>
                    setTimeout(() => resolve({ userId: null }), 1200)
                ),
            ]);
            if (authResult?.userId) {
                clerkUserId = authResult.userId;
            }
        } catch {
            // Proceed to guest checkout if Clerk lookup errors
        }
    }

    const clientReferenceId = clerkUserId
        ? `${clerkUserId}--${specificItemId}`.slice(0, 200)
        : `hg--${rawSource}--${specificItemId}`.slice(0, 200);

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY?.trim() || '';
    const session = await createEphemeralStripeCheckoutSession({
        stripeSecretKey,
        productId,
        product,
        clientReferenceId,
        specificItemId,
        source: rawSource,
        moduleId: safeModuleId || undefined,
        isEnterprise: false,
        canonicalOrigin,
        cancelPath: sanitizeCancelPath(rawCancelPath, '/pricing-sprints'),
    });

    if (!session) {
        if (wantsJson) {
            return NextResponse.json(
                { ok: false, error: 'Unable to start checkout session right now.' },
                { status: 502, headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'SESSION-ERR-502' } }
            );
        }
        return NextResponse.redirect(new URL('/checkout-pending', canonicalOrigin), {
            status: 303,
            headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'SESSION-ERR-307' },
        });
    }

    if (wantsJson) {
        return NextResponse.json(
            { ok: true, url: session.url, sessionId: session.sessionId },
            { status: 200, headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'NEXT-POST-JSON-200' } }
        );
    }

    return NextResponse.redirect(session.url, {
        status: 303,
        headers: { ...NO_STORE_HEADERS, 'X-RW-Buy-Shield': 'NEXT-POST-SESSION-303' },
    });
}
