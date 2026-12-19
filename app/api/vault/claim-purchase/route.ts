import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { clerkClient, currentUser } from '@clerk/nextjs/server';
import {
    isPaidOrValidCouponSession,
    parseCheckoutClientReference,
    provisionPaidSessionForClerkUser,
    resolveUnambiguousProductFromPaymentLink,
} from '@/app/lib/stripe-entitlements';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
    'Cache-Control': 'private, no-store',
    'Cloudflare-CDN-Cache-Control': 'no-store',
    'CDN-Cache-Control': 'no-store',
};

export async function POST() {
    const user = await currentUser();
    if (!user) {
        return NextResponse.json(
            { error: 'Authentication required' },
            { status: 401, headers: NO_STORE_HEADERS }
        );
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY?.trim();
    if (!stripeKey) {
        console.error('Claim-purchase fail-closed: missing STRIPE_SECRET_KEY.');
        return NextResponse.json(
            { error: 'Payment verification unavailable' },
            { status: 503, headers: NO_STORE_HEADERS }
        );
    }

    const existingUnlockedItems = Array.isArray(user.publicMetadata?.unlocked_items)
        ? (user.publicMetadata.unlocked_items as string[])
        : [];

    const verifiedEmails = Array.from(
        new Set(
            (user.emailAddresses || [])
                .filter(
                    (entry) =>
                        entry.verification?.status === 'verified' &&
                        Boolean(entry.emailAddress?.trim())
                )
                .map((entry) => entry.emailAddress.trim().toLowerCase())
        )
    );

    if (verifiedEmails.length === 0) {
        return NextResponse.json(
            { claimed: 0, unlockedItems: existingUnlockedItems },
            { status: 200, headers: NO_STORE_HEADERS }
        );
    }

    const stripe = new Stripe(stripeKey, {
        httpClient: Stripe.createFetchHttpClient(),
    });

    try {
        const client = await clerkClient();
        const seenSessionIds = new Set<string>();
        let claimed = 0;
        let unlockedItems = [...existingUnlockedItems];

        for (const email of verifiedEmails) {
            const sessionsPage = await stripe.checkout.sessions.list({
                customer_details: { email },
                limit: 20,
                expand: ['data.payment_link', 'data.subscription'],
            });

            for (const session of sessionsPage.data || []) {
                if (!session.id || seenSessionIds.has(session.id)) {
                    continue;
                }
                seenSessionIds.add(session.id);

                if (!isPaidOrValidCouponSession(session)) {
                    continue;
                }

                const parsedRef = parseCheckoutClientReference(session.client_reference_id);
                if (parsedRef.clerkUserId && parsedRef.clerkUserId !== user.id) {
                    continue;
                }

                const specificItemId =
                    parsedRef.specificItemId ??
                    (await resolveUnambiguousProductFromPaymentLink(session.payment_link, stripe));

                const provisionResult = await provisionPaidSessionForClerkUser({
                    client,
                    userId: user.id,
                    session,
                    specificItemId,
                    stripe,
                });

                if (provisionResult.claimed) {
                    claimed += 1;
                    unlockedItems = provisionResult.unlockedItems;
                }
            }
        }

        return NextResponse.json(
            { claimed, unlockedItems },
            { status: 200, headers: NO_STORE_HEADERS }
        );
    } catch (error) {
        console.error('Failed to claim guest Stripe purchases for Clerk user:', error);
        return NextResponse.json(
            { error: 'Unable to verify prior purchases right now' },
            { status: 500, headers: NO_STORE_HEADERS }
        );
    }
}
