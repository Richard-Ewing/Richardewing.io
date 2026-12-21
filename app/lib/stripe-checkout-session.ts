import type { Product } from '@/lib/products';
import {
    isDirectToolkitFulfillmentProduct,
    sanitizeCancelPath,
} from '@/app/lib/download-token';

export const AI_ADVISOR_STRIPE_PRICES: Record<string, string> = {
    ai_advisor_monthly: 'price_1Tb4CF5swlCTzLiTNiK2Tsoh',
    ai_advisor_yearly: 'price_1Tb4CF5swlCTzLiTwEzkPBTO',
};

export interface CreateEphemeralCheckoutParams {
    stripeSecretKey: string;
    productId: string;
    product: Product;
    clientReferenceId: string;
    specificItemId: string;
    source: string;
    moduleId?: string;
    isEnterprise?: boolean;
    canonicalOrigin: string;
    cancelPath?: string;
    customerEmail?: string | null;
}

export interface EphemeralCheckoutResult {
    url: string;
    sessionId: string;
}

export function isInternalProductRoute(paymentLink: string | null | undefined): boolean {
    if (typeof paymentLink !== 'string') return false;
    const trimmed = paymentLink.trim();
    return trimmed.startsWith('/') && !trimmed.startsWith('//');
}

export async function createEphemeralStripeCheckoutSession(
    params: CreateEphemeralCheckoutParams
): Promise<EphemeralCheckoutResult | null> {
    const key = (params.stripeSecretKey || '').trim();
    if (!key) {
        return null;
    }

    const {
        productId,
        product,
        clientReferenceId,
        specificItemId,
        source,
        moduleId,
        isEnterprise = false,
        canonicalOrigin,
        cancelPath: rawCancelPath,
        customerEmail,
    } = params;

    const cleanOrigin = canonicalOrigin.replace(/\/+$/, '');
    const isToolkitProduct = !isEnterprise && isDirectToolkitFulfillmentProduct(productId);
    const successUrl = isToolkitProduct
        ? `${cleanOrigin}/toolkit-success?checkout=success&product_id=${encodeURIComponent(productId)}&session_id={CHECKOUT_SESSION_ID}`
        : `${cleanOrigin}/vault?checkout=success&welcome=true&session_id={CHECKOUT_SESSION_ID}`;
    const defaultCancelPath = isEnterprise ? '/vault/curriculum/tracks' : '/pricing-sprints';
    const cancelPath = sanitizeCancelPath(rawCancelPath, defaultCancelPath);
    const cancelUrl = `${cleanOrigin}${cancelPath}?checkout=cancelled`;
    const expiresAt = Math.floor(Date.now() / 1000) + 2100; // 35 minutes (>= 30m Stripe minimum)

    const form = new URLSearchParams();
    form.set('mode', product.mode === 'subscription' ? 'subscription' : 'payment');
    form.set('allow_promotion_codes', 'true');
    form.set('expires_at', String(expiresAt));
    form.set('client_reference_id', clientReferenceId.slice(0, 200));
    form.set('success_url', successUrl);
    form.set('cancel_url', cancelUrl);

    const fixedPriceId =
        product.mode === 'subscription' && Object.prototype.hasOwnProperty.call(AI_ADVISOR_STRIPE_PRICES, productId)
            ? AI_ADVISOR_STRIPE_PRICES[productId]
            : null;

    form.set('line_items[0][quantity]', '1');
    if (fixedPriceId) {
        form.set('line_items[0][price]', fixedPriceId);
    } else {
        form.set('line_items[0][price_data][currency]', 'usd');
        form.set('line_items[0][price_data][unit_amount]', String(Math.round(product.price)));
        form.set('line_items[0][price_data][product_data][name]', product.name.slice(0, 240));
        form.set(
            'line_items[0][price_data][product_data][description]',
            (product.description || product.name).slice(0, 450)
        );
        if (product.mode === 'subscription') {
            form.set('line_items[0][price_data][recurring][interval]', product.interval || 'month');
        }
    }

    form.set('metadata[product_id]', productId.slice(0, 80));
    form.set('metadata[specific_item_id]', specificItemId.slice(0, 80));
    form.set('metadata[source]', source.slice(0, 60));
    form.set('metadata[is_enterprise]', isEnterprise ? 'true' : 'false');
    if (moduleId) {
        form.set('metadata[module_id]', moduleId.slice(0, 60));
    }
    if (customerEmail && customerEmail.includes('@')) {
        form.set('customer_email', customerEmail.trim().slice(0, 200));
    }

    try {
        const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${key}`,
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: form.toString(),
            signal: AbortSignal.timeout(8000),
        });
        const json = (await res.json().catch(() => null)) as
            | { id?: string; url?: string; error?: { message?: string } }
            | null;

        if (!res.ok || !json || typeof json.url !== 'string' || !json.url.startsWith('https://checkout.stripe.com/')) {
            console.error(
                `Stripe ephemeral checkout creation failed for ${productId}: HTTP ${res.status} ${json?.error?.message || 'unknown error'}`
            );
            return null;
        }

        return {
            url: json.url,
            sessionId: typeof json.id === 'string' ? json.id : '',
        };
    } catch (err) {
        console.error(`Stripe ephemeral checkout network failure for ${productId}:`, err);
        return null;
    }
}
