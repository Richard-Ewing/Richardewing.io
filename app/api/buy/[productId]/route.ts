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

export const dynamic = 'force-dynamic';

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

    if (!product || !product.paymentLink) {
        const pendingRes = NextResponse.redirect(new URL('/checkout-pending', request.url), 307);
        pendingRes.headers.set('Cache-Control', 'private, no-store');
        pendingRes.headers.set('Cloudflare-CDN-Cache-Control', 'no-store');
        pendingRes.headers.set('CDN-Cache-Control', 'no-store');
        pendingRes.headers.set('X-Robots-Tag', 'noindex, follow');
        return pendingRes;
    }

    const reqUrl = new URL(request.url);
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

    const stripeUrl = new URL(product.paymentLink, request.url);
    const isStripeTarget = stripeUrl.hostname.endsWith('stripe.com');
    const cookieHeader = (request.headers.get('cookie') || '').toLowerCase();
    const hasClerkCookie =
        cookieHeader.includes('__session') ||
        cookieHeader.includes('__clerk') ||
        /__client_uat=(?!0(?:;|$))[^;]+/.test(cookieHeader);

    if (isStripeTarget && hasClerkCookie) {
        try {
            const authResult = await Promise.race([
                auth(),
                new Promise<{ userId: null }>((resolve) =>
                    setTimeout(() => resolve({ userId: null }), 1200)
                ),
            ]);
            if (authResult?.userId) {
                const referenceId =
                    productId === 'single_module' && safeModuleId
                        ? `${authResult.userId}--module_${safeModuleId}`
                        : `${authResult.userId}--${safeProductId}`;
                stripeUrl.searchParams.set('client_reference_id', referenceId.slice(0, 200));
            }
        } catch {
            // Proceed directly to Stripe guest checkout if Clerk lookup errors
        }
    }

    if (isStripeTarget && !stripeUrl.searchParams.has('client_reference_id')) {
        const guestItem =
            productId === 'single_module' && safeModuleId
                ? `module_${safeModuleId}`
                : safeProductId;
        stripeUrl.searchParams.set(
            'client_reference_id',
            `guest--${rawSource}--${guestItem}`.slice(0, 200)
        );
    }

    const redirectRes = NextResponse.redirect(stripeUrl, 307);
    redirectRes.headers.set('Cache-Control', 'private, no-store');
    redirectRes.headers.set('Cloudflare-CDN-Cache-Control', 'no-store');
    redirectRes.headers.set('CDN-Cache-Control', 'no-store');
    redirectRes.headers.set('X-Robots-Tag', 'noindex, follow');
    redirectRes.headers.set('X-RW-Buy-Shield', 'NEXT-307');
    return redirectRes;
}
