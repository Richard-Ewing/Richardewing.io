import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { clerkClient } from '@clerk/nextjs/server';
import {
    getMinimumExpectedCents,
    isPaidOrValidCouponSession,
    parseCheckoutClientReference,
    provisionPaidSessionForClerkUser,
    resolveUnambiguousProductFromPaymentLink,
} from '@/app/lib/stripe-entitlements';

export const dynamic = 'force-dynamic';

const VALID_CLERK_USER_ID_RE = /^user_[a-zA-Z0-9]+$/;

export async function POST(req: Request) {
    const stripeKey = process.env.STRIPE_SECRET_KEY?.trim();
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
    if (!stripeKey || !webhookSecret || webhookSecret.length < 16) {
        console.error('Webhook fail-closed: missing Stripe secret configuration.');
        return new NextResponse('Server configuration error', { status: 503 });
    }

    const stripe = new Stripe(stripeKey, {
        httpClient: Stripe.createFetchHttpClient(),
    });
    const body = await req.text();
    const signature = (await headers()).get('Stripe-Signature');
    if (!signature) {
        return new NextResponse('Missing Stripe-Signature header', { status: 400 });
    }

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch {
        console.error('Webhook signature verification failed.');
        return new NextResponse('Webhook signature verification failed', { status: 400 });
    }

    const session = event.data.object as Stripe.Checkout.Session;

    // Handle successful checkouts (authenticated Clerk users and guest buyers)
    if (event.type === 'checkout.session.completed') {
        if (!isPaidOrValidCouponSession(session)) {
            console.warn(
                `Checkout session ${session.id} completed with status ${session.payment_status}; skipping entitlement grant.`
            );
            return new NextResponse('Awaiting payment settlement', { status: 200 });
        }

        const parsedRef = parseCheckoutClientReference(session.client_reference_id);

        try {
            const client = await clerkClient();
            let targetUserId: string | null =
                parsedRef.clerkUserId && VALID_CLERK_USER_ID_RE.test(parsedRef.clerkUserId)
                    ? parsedRef.clerkUserId
                    : null;

            if (!targetUserId) {
                const buyerEmail =
                    session.customer_details?.email?.trim().toLowerCase() ||
                    session.customer_email?.trim().toLowerCase() ||
                    '';

                if (buyerEmail) {
                    const userList = await client.users.getUserList({
                        emailAddress: [buyerEmail],
                        limit: 5,
                    });
                    const verifiedMatch = (userList.data || []).find(
                        (candidate) =>
                            VALID_CLERK_USER_ID_RE.test(candidate.id) &&
                            (candidate.emailAddresses || []).some(
                                (entry) =>
                                    entry.emailAddress?.trim().toLowerCase() === buyerEmail &&
                                    entry.verification?.status === 'verified'
                            )
                    );
                    if (verifiedMatch?.id) {
                        targetUserId = verifiedMatch.id;
                    }
                }
            }

            if (!targetUserId) {
                console.log(
                    `Checkout session ${session.id} settled without a matching Clerk user (ref kind: ${parsedRef.kind}); queued for claim-on-login.`
                );
                return new NextResponse('Queued for claim-on-login', { status: 200 });
            }

            const specificItemId =
                parsedRef.specificItemId ??
                (await resolveUnambiguousProductFromPaymentLink(session.payment_link, stripe));

            const effectivePaidCents = Math.max(
                session.amount_total ?? 0,
                session.amount_subtotal ?? 0
            );
            if (specificItemId && effectivePaidCents < getMinimumExpectedCents(specificItemId)) {
                console.warn(
                    `Webhook price-floor guard flagged ${specificItemId} on session ${session.id} (${effectivePaidCents}c paid).`
                );
            }

            const result = await provisionPaidSessionForClerkUser({
                client,
                userId: targetUserId,
                session,
                specificItemId,
                stripe,
            });

            if (result.alreadyClaimed) {
                console.log(
                    `Checkout session ${session.id} already claimed for Clerk User: ${targetUserId}; skipped duplicate grant.`
                );
            } else {
                console.log(
                    `Successfully provisioned access for Clerk User: ${targetUserId} (Item: ${specificItemId || 'Subscription'}, Session: ${session.id})`
                );
            }
        } catch (error) {
            console.error('Failed to update Clerk user metadata:', error);
            return new NextResponse('Error updating user metadata', { status: 500 });
        }
    }

    // Handle subscription cancellations unconditionally
    if (event.type === 'customer.subscription.deleted') {
        const subscription = event.data.object as Stripe.Subscription;
        const clerkUserId = subscription.metadata?.clerkUserId;

        if (clerkUserId) {
            try {
                const client = await clerkClient();
                const adminUser = await client.users.getUser(clerkUserId);
                const claimedMembers = Array.isArray(adminUser.publicMetadata?.team_members_claimed)
                    ? (adminUser.publicMetadata.team_members_claimed as string[])
                    : [];

                await client.users.updateUserMetadata(clerkUserId, {
                    publicMetadata: {
                        has_yearly_subscription: false,
                        has_ai_advisor_access: false,
                        is_team_admin: false,
                        team_invite_code: null,
                        subscription_status: 'canceled',
                    },
                });

                for (const memberId of claimedMembers) {
                    try {
                        const member = await client.users.getUser(memberId);
                        if (member.publicMetadata?.claimed_via_team_admin === clerkUserId) {
                            await client.users.updateUserMetadata(memberId, {
                                publicMetadata: {
                                    has_yearly_subscription: false,
                                    subscription_status: 'canceled',
                                },
                            });
                        }
                    } catch (memberErr) {
                        console.error(`Failed to revoke seat for team member ${memberId}`, memberErr);
                    }
                }

                console.log(`Access definitively revoked for Clerk User: ${clerkUserId}`);
            } catch (error) {
                console.error('Failed to enforce subscription revocation on Clerk metadata', error);
            }
        } else {
            console.log(`Subscription ${subscription.id} deleted, but no clerkUserId metadata was found.`);
        }
    }

    return new NextResponse('Webhook processed successfully', { status: 200 });
}
