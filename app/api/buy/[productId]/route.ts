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
