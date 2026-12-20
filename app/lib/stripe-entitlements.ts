import type Stripe from 'stripe';
import { supabaseAdmin } from '@/lib/supabase';
import { PRODUCTS, NAMED_TRACK_NUMBER_MAP } from '@/lib/products';

export const AI_ADVISOR_PRICE_IDS = new Set([
    'price_1Tb4CF5swlCTzLiTNiK2Tsoh',
    'price_1Tb4CF5swlCTzLiTwEzkPBTO',
]);

const VALID_CLERK_USER_ID_RE = /^user_[a-zA-Z0-9]+$/;
const VALID_ITEM_ID_RE = /^[a-zA-Z0-9_-]{1,80}$/;
const MAX_CLAIMED_SESSIONS = 50;

export interface ParsedCheckoutReference {
    kind: 'clerk' | 'hmac_guest' | 'legacy_guest' | 'none';
    clerkUserId: string | null;
    source: string | null;
    specificItemId: string | null;
    isHmacGuest: boolean;
}

export interface ClerkMetadataUser {
    id?: string;
    publicMetadata?: Record<string, unknown> | null;
    privateMetadata?: Record<string, unknown> | null;
}

export interface ClerkUsersClientLike {
    users: {
        getUser(userId: string): Promise<ClerkMetadataUser>;
        updateUserMetadata(
            userId: string,
            params: {
                publicMetadata?: Record<string, unknown>;
                privateMetadata?: Record<string, unknown>;
            }
        ): Promise<unknown>;
    };
}

export interface ProvisionPaidSessionParams {
    client: ClerkUsersClientLike;
    userId: string;
    session: Stripe.Checkout.Session;
    specificItemId: string | null;
    stripe?: Stripe;
}

export interface ProvisionPaidSessionResult {
    claimed: boolean;
    alreadyClaimed: boolean;
    unlockedItems: string[];
    unlockedAssets: string[];
    verifiedSpecificItemId: string | null;
    claimedSessionsCount: number;
}

function generateSecureHex(byteLength = 6): string {
    const bytes = new Uint8Array(byteLength);
    globalThis.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function validateSpecificItemId(rawItem: string | null | undefined): string | null {
    const trimmed = typeof rawItem === 'string' ? rawItem.trim() : '';
    return trimmed && VALID_ITEM_ID_RE.test(trimmed) ? trimmed : null;
}

export function parseCheckoutClientReference(rawRef: string | null | undefined): ParsedCheckoutReference {
    const empty: ParsedCheckoutReference = {
        kind: 'none',
        clerkUserId: null,
        source: null,
        specificItemId: null,
        isHmacGuest: false,
    };

    if (typeof rawRef !== 'string') return empty;
    const trimmed = rawRef.trim();
    if (!trimmed) return empty;

    // 1. Authenticated Clerk reference: user_<alnum>--<item> or user_<alnum>::<item> or user_<alnum>
    const clerkMatch = trimmed.match(/^(user_[a-zA-Z0-9]+)(?:(?:--|::)(.+))?$/);
    if (clerkMatch) {
        const clerkUserId = clerkMatch[1];
        const specificItemId = validateSpecificItemId(clerkMatch[2]);
        return {
            kind: 'clerk',
            clerkUserId,
            source: null,
            specificItemId,
            isHmacGuest: false,
        };
    }

    // 2. Guest references: hg--<source>--<item> (verified HMAC gate) or guest--<source>--<item> (legacy)
    const parts = trimmed.split('--');
    const prefix = parts[0]?.trim();

    if (prefix === 'hg') {
        const source = parts.length >= 2 ? parts[1].trim() || null : null;
        const rawItem = parts.length >= 3 ? parts.slice(2).join('--').trim() : null;
        return {
            kind: 'hmac_guest',
            clerkUserId: null,
            source,
            specificItemId: validateSpecificItemId(rawItem),
            isHmacGuest: true,
        };
    }

    if (prefix === 'guest') {
        const source = parts.length >= 2 ? parts[1].trim() || null : null;
        const rawItem = parts.length >= 3 ? parts.slice(2).join('--').trim() : null;
        return {
            kind: 'legacy_guest',
            clerkUserId: null,
            source,
            specificItemId: validateSpecificItemId(rawItem),
            isHmacGuest: false,
        };
    }

    return empty;
}

export function getMinimumExpectedCents(specificItemId: string): number {
    if (!specificItemId || typeof specificItemId !== 'string') {
        return Number.POSITIVE_INFINITY;
    }
    if (Object.prototype.hasOwnProperty.call(PRODUCTS, specificItemId)) {
        return PRODUCTS[specificItemId].price;
    }
    if (specificItemId.startsWith('enterprise_')) {
        const baseId = specificItemId.replace(/^enterprise_/, '');
        if (Object.prototype.hasOwnProperty.call(PRODUCTS, baseId)) {
            return PRODUCTS[baseId].price;
        }
        return Number.POSITIVE_INFINITY;
    }
    if (/^module_\d+-\d+$/.test(specificItemId)) {
        return 2900;
    }
    if (/^module_track_\d+$/.test(specificItemId)) {
        return 14900;
    }
    return Number.POSITIVE_INFINITY;
}

export function isPaidOrValidCouponSession(session: Stripe.Checkout.Session): boolean {
    if (session.status === 'open' || session.status === 'expired') {
        return false;
    }
    const hasValidCouponZero =
        session.payment_status === 'no_payment_required' &&
        (session.total_details?.amount_discount ?? 0) > 0;
    return session.payment_status === 'paid' || hasValidCouponZero;
}

export async function resolveUnambiguousProductFromPaymentLink(
    paymentLink: string | Stripe.PaymentLink | null | undefined,
    stripe?: Stripe
): Promise<string | null> {
    if (!paymentLink) return null;

    let linkUrl: string | null = null;
    if (typeof paymentLink === 'object' && 'url' in paymentLink && typeof paymentLink.url === 'string') {
        linkUrl = paymentLink.url.trim();
    } else if (typeof paymentLink === 'string') {
        const trimmed = paymentLink.trim();
        if (trimmed.startsWith('https://')) {
            linkUrl = trimmed;
        } else if (trimmed.startsWith('plink_') && stripe) {
            try {
                const retrieved = await stripe.paymentLinks.retrieve(trimmed);
                linkUrl = retrieved?.url?.trim() || null;
            } catch {
                return null;
            }
        }
    }

    if (!linkUrl) return null;
    const normalizedUrl = linkUrl.replace(/\/+$/, '');
    const matchingProductIds: string[] = [];

    for (const [productId, product] of Object.entries(PRODUCTS)) {
        if (product?.paymentLink && product.paymentLink.trim().replace(/\/+$/, '') === normalizedUrl) {
            matchingProductIds.push(productId);
        }
    }

    return matchingProductIds.length === 1 ? matchingProductIds[0] : null;
}

export async function resolveSpecificItemFromSession(
    session: Stripe.Checkout.Session,
    stripe?: Stripe
): Promise<string | null> {
    const metaSpecific = validateSpecificItemId(session.metadata?.specific_item_id);
    if (metaSpecific) return metaSpecific;

    const metaProduct = validateSpecificItemId(session.metadata?.product_id);
    if (metaProduct) return metaProduct;

    const parsedRef = parseCheckoutClientReference(session.client_reference_id);
    if (parsedRef.specificItemId) return parsedRef.specificItemId;

    return resolveUnambiguousProductFromPaymentLink(session.payment_link, stripe);
}

export async function provisionPaidSessionForClerkUser({
    client,
    userId,
    session,
    specificItemId,
    stripe,
}: ProvisionPaidSessionParams): Promise<ProvisionPaidSessionResult> {
    if (!userId || !VALID_CLERK_USER_ID_RE.test(userId)) {
        throw new Error('Invalid Clerk userId provided to provisionPaidSessionForClerkUser.');
    }

    const userObj = await client.users.getUser(userId);
    const publicMeta = (userObj.publicMetadata || {}) as Record<string, unknown>;
    const privateMeta = (userObj.privateMetadata || {}) as Record<string, unknown>;

    const existingClaimedSessions = Array.isArray(privateMeta.claimed_stripe_sessions)
        ? (privateMeta.claimed_stripe_sessions as unknown[]).filter(
              (id): id is string => typeof id === 'string' && id.startsWith('cs_')
          )
        : [];

    const existingUnlockedItems = Array.isArray(publicMeta.unlocked_items)
        ? (publicMeta.unlocked_items as string[])
        : [];
    const existingUnlockedAssets = Array.isArray(publicMeta.unlocked_assets)
        ? (publicMeta.unlocked_assets as string[])
        : [];

    // Fail-closed cross-user guard: never allow one Clerk user to claim a session bound to another Clerk userId
    const parsedSessionRef = parseCheckoutClientReference(session.client_reference_id);
    if (parsedSessionRef.clerkUserId && parsedSessionRef.clerkUserId !== userId) {
        console.warn(
            `Blocked cross-user Stripe session claim for ${userId}: session ${session.id} is bound to ${parsedSessionRef.clerkUserId}.`
        );
        return {
            claimed: false,
            alreadyClaimed: false,
            unlockedItems: existingUnlockedItems,
            unlockedAssets: existingUnlockedAssets,
            verifiedSpecificItemId: null,
            claimedSessionsCount: existingClaimedSessions.length,
        };
    }

    const sessionId = typeof session.id === 'string' ? session.id.trim() : '';
    if (sessionId && existingClaimedSessions.includes(sessionId)) {
        return {
            claimed: false,
            alreadyClaimed: true,
            unlockedItems: existingUnlockedItems,
            unlockedAssets: existingUnlockedAssets,
            verifiedSpecificItemId: null,
            claimedSessionsCount: existingClaimedSessions.length,
        };
    }

    const nextClaimedSessions = sessionId && sessionId.startsWith('cs_')
        ? [...existingClaimedSessions, sessionId].slice(-MAX_CLAIMED_SESSIONS)
        : existingClaimedSessions.slice(-MAX_CLAIMED_SESSIONS);

    const isSubscription = session.mode === 'subscription';

    if (isSubscription) {
        // Fail-closed live subscription status guard: prevent resurrecting canceled/unpaid subscriptions
        const rawSub = session.subscription;
        let subId: string | null = null;
        let subStatus: string | null = null;

        if (rawSub && typeof rawSub === 'object' && 'id' in rawSub) {
            subId = typeof rawSub.id === 'string' ? rawSub.id.trim() : null;
            subStatus = typeof rawSub.status === 'string' ? rawSub.status : null;
        } else if (typeof rawSub === 'string' && rawSub.trim()) {
            subId = rawSub.trim();
        }

        if (!subId) {
            console.warn(
                `Blocked subscription entitlement for ${userId}: session ${sessionId} has no subscription ID.`
            );
            return {
                claimed: false,
                alreadyClaimed: false,
                unlockedItems: existingUnlockedItems,
                unlockedAssets: existingUnlockedAssets,
                verifiedSpecificItemId: null,
                claimedSessionsCount: existingClaimedSessions.length,
            };
        }

        if (!subStatus) {
            if (!stripe) {
                console.warn(
                    `Blocked subscription entitlement for ${userId}: unable to verify live status for ${subId} without Stripe client.`
                );
                return {
                    claimed: false,
                    alreadyClaimed: false,
                    unlockedItems: existingUnlockedItems,
                    unlockedAssets: existingUnlockedAssets,
                    verifiedSpecificItemId: null,
                    claimedSessionsCount: existingClaimedSessions.length,
                };
            }
            try {
                const liveSub = await stripe.subscriptions.retrieve(subId);
                subStatus = liveSub?.status ?? null;
            } catch (e) {
                console.error(`Failed to retrieve Stripe subscription ${subId} for live status verification`, e);
                return {
                    claimed: false,
                    alreadyClaimed: false,
                    unlockedItems: existingUnlockedItems,
                    unlockedAssets: existingUnlockedAssets,
                    verifiedSpecificItemId: null,
                    claimedSessionsCount: existingClaimedSessions.length,
                };
            }
        }

        if (!subStatus || !['active', 'trialing'].includes(subStatus)) {
            console.warn(
                `Blocked subscription entitlement for ${userId}: subscription ${subId} status is ${subStatus || 'unknown'}.`
            );
            return {
                claimed: false,
                alreadyClaimed: false,
                unlockedItems: existingUnlockedItems,
                unlockedAssets: existingUnlockedAssets,
                verifiedSpecificItemId: null,
                claimedSessionsCount: existingClaimedSessions.length,
            };
        }

        let lineItemData: Stripe.LineItem[] = [];
        if (stripe && sessionId) {
            const lineItems = await stripe.checkout.sessions.listLineItems(sessionId);
            lineItemData = lineItems.data || [];
        }

        const quantity = lineItemData.reduce((total, item) => total + (item.quantity || 1), 0) || 1;
        const isTeamPurchase = quantity > 1;

        if (stripe && subId) {
            try {
                await stripe.subscriptions.update(subId, {
                    metadata: { clerkUserId: userId },
                });
            } catch (e) {
                console.error('Failed to attach metadata to Stripe Subscription', e);
            }
        }

        // Derive AI Advisor entitlement exclusively from authoritative Stripe line items when available
        let hasAiAdvisorItem = false;
        let hasVaultOrRetainerItem = false;

        const isAdvisorMeta =
            session.metadata?.product_id === 'ai_advisor_monthly' ||
            session.metadata?.product_id === 'ai_advisor_yearly';
        const isAdvisorMetaOrItem =
            isAdvisorMeta ||
            specificItemId === 'ai_advisor_monthly' ||
            specificItemId === 'ai_advisor_yearly';

        if (lineItemData.length > 0) {
            for (const item of lineItemData) {
                const isAdvisorLine =
                    isAdvisorMeta ||
                    (item.price?.id && AI_ADVISOR_PRICE_IDS.has(item.price.id)) ||
                    Boolean(item.description?.toLowerCase().includes('ai integration advisor'));
                if (isAdvisorLine) {
                    hasAiAdvisorItem = true;
                } else {
                    hasVaultOrRetainerItem = true;
                }
            }
        } else {
            hasAiAdvisorItem = isAdvisorMetaOrItem;
        }

        const metadataPayload: Record<string, unknown> = {
            subscription_status: 'active',
        };

        if (hasVaultOrRetainerItem || !hasAiAdvisorItem) {
            metadataPayload.has_yearly_subscription = true;
        }

        if (hasAiAdvisorItem) {
            metadataPayload.has_ai_advisor_access = true;
            console.log(`AI Advisor access granted to ${userId}`);
        }

        if (isTeamPurchase && (hasVaultOrRetainerItem || !hasAiAdvisorItem)) {
            const uniqueSuffix = generateSecureHex(6);
            const inviteCode = `REQ-${userId}-${uniqueSuffix}`;

            metadataPayload.is_team_admin = true;
            metadataPayload.team_seats_total = quantity;
            metadataPayload.team_invite_code = inviteCode;
            metadataPayload.team_members_claimed = Array.isArray(publicMeta.team_members_claimed)
                ? publicMeta.team_members_claimed
                : [];

            console.log(`Enterprise B2B License activated: ${quantity} seats granted to ${userId}`);
        }

        await client.users.updateUserMetadata(userId, {
            publicMetadata: metadataPayload,
            privateMetadata: {
                claimed_stripe_sessions: nextClaimedSessions,
            },
        });

        return {
            claimed: true,
            alreadyClaimed: false,
            unlockedItems: existingUnlockedItems,
            unlockedAssets: existingUnlockedAssets,
            verifiedSpecificItemId: specificItemId,
            claimedSessionsCount: nextClaimedSessions.length,
        };
    }

    // One-off purchase handling (Guides / Diagnostics / Modules / Tracks / Skills / Passes)
    const updatedUnlockedItems = [...existingUnlockedItems];
    const updatedUnlockedAssets = [...existingUnlockedAssets];

    const effectivePaidCents = Math.max(
        session.amount_total ?? 0,
        session.amount_subtotal ?? 0
    );

    let verifiedSpecificItemId: string | null = null;
    if (specificItemId) {
        const minRequiredCents = getMinimumExpectedCents(specificItemId);
        if (effectivePaidCents >= minRequiredCents) {
            verifiedSpecificItemId = specificItemId;
        } else {
            console.warn(
                `Blocked client_reference_id price mismatch for ${userId}: claimed ${specificItemId} (min ${minRequiredCents}c) on ${effectivePaidCents}c checkout.`
            );
        }
    }

    if (verifiedSpecificItemId) {
        if (verifiedSpecificItemId.startsWith('skill_')) {
            const assetSlug = verifiedSpecificItemId.replace(/^skill_/, '');
            if (assetSlug && !updatedUnlockedAssets.includes(assetSlug)) {
                updatedUnlockedAssets.push(assetSlug);
            }
        } else if (!updatedUnlockedItems.includes(verifiedSpecificItemId)) {
            updatedUnlockedItems.push(verifiedSpecificItemId);
        }

        if (Object.prototype.hasOwnProperty.call(NAMED_TRACK_NUMBER_MAP, verifiedSpecificItemId)) {
            const canonicalTrackKey = `module_track_${NAMED_TRACK_NUMBER_MAP[verifiedSpecificItemId]}`;
            if (!updatedUnlockedItems.includes(canonicalTrackKey)) {
                updatedUnlockedItems.push(canonicalTrackKey);
            }
        }

        if (verifiedSpecificItemId === 'module_bundle_3') {
            for (const trackKey of ['module_track_1', 'module_track_2', 'module_track_3']) {
                if (!updatedUnlockedItems.includes(trackKey)) {
                    updatedUnlockedItems.push(trackKey);
                }
            }
        }
    }

    const oneOffMetadata: Record<string, unknown> = {
        unlocked_items: updatedUnlockedItems,
        unlocked_assets: updatedUnlockedAssets,
    };

    const payToRevealSku = session.metadata?.payToRevealSku?.trim();
    const isPayToRevealSku = Boolean(
        payToRevealSku ||
        (verifiedSpecificItemId &&
            ['vibe_scan_29', 'vibe_scan_49', 'dept_playbook_39', 'dept_playbook_79'].includes(
                verifiedSpecificItemId
            ))
    );

    if (effectivePaidCents >= 2900 && !isPayToRevealSku) {
        oneOffMetadata.has_premium_guide_access = true;
    }

    if (
        verifiedSpecificItemId === 'all_access_pass' ||
        verifiedSpecificItemId === 'full_curriculum'
    ) {
        oneOffMetadata.has_yearly_subscription = true;
        oneOffMetadata.subscription_status = 'active';
    }

    if (
        verifiedSpecificItemId === 'team_license_pass' ||
        verifiedSpecificItemId === 'enterprise_team_license_pass' ||
        verifiedSpecificItemId === 'enterprise_curriculum_license' ||
        verifiedSpecificItemId === 'enterprise_enterprise_curriculum_license'
    ) {
        const uniqueSuffix = generateSecureHex(6);
        oneOffMetadata.has_yearly_subscription = true;
        oneOffMetadata.subscription_status = 'active';
        oneOffMetadata.is_team_admin = true;
        oneOffMetadata.team_seats_total = 10;
        oneOffMetadata.team_invite_code = `REQ-${userId}-${uniqueSuffix}`;
        oneOffMetadata.team_members_claimed = Array.isArray(publicMeta.team_members_claimed)
            ? publicMeta.team_members_claimed
            : [];
    }

    await client.users.updateUserMetadata(userId, {
        publicMetadata: oneOffMetadata,
        privateMetadata: {
            claimed_stripe_sessions: nextClaimedSessions,
        },
    });

    // Auto-Queue Curriculum in Vault
    if (verifiedSpecificItemId) {
        let startModule: string | null = null;

        if (Object.prototype.hasOwnProperty.call(NAMED_TRACK_NUMBER_MAP, verifiedSpecificItemId)) {
            startModule = `${NAMED_TRACK_NUMBER_MAP[verifiedSpecificItemId]}-1`;
        } else if (
            verifiedSpecificItemId === 'module_bundle_3' ||
            verifiedSpecificItemId === 'practitioner_certification' ||
            verifiedSpecificItemId === 'full_curriculum' ||
            verifiedSpecificItemId === 'all_access_pass'
        ) {
            startModule = '1-1';
        } else if (verifiedSpecificItemId.startsWith('module_track_')) {
            const trackNum = verifiedSpecificItemId.replace('module_track_', '');
            if (/^\d+$/.test(trackNum)) startModule = `${trackNum}-1`;
        } else if (verifiedSpecificItemId.startsWith('module_')) {
            const trackNum = verifiedSpecificItemId.replace('module_', '');
            if (/^\d+$/.test(trackNum)) startModule = `${trackNum}-1`;
            else if (/^\d+-\d+$/.test(trackNum)) startModule = trackNum;
        }

        if (startModule) {
            try {
                await supabaseAdmin.from('user_content_progress').upsert(
                    {
                        user_id: userId,
                        content_id: startModule,
                        content_type: 'module',
                        progress_percentage: 0,
                        is_completed: false,
                        last_accessed: new Date().toISOString(),
                    },
                    {
                        onConflict: 'user_id,content_id',
                    }
                );
                console.log(`Auto-queued module ${startModule} for user ${userId} in Vault.`);
            } catch (error) {
                console.error('Failed to auto-queue curriculum progress in Supabase:', error);
            }
        }
    }

    return {
        claimed: true,
        alreadyClaimed: false,
        unlockedItems: updatedUnlockedItems,
        unlockedAssets: updatedUnlockedAssets,
        verifiedSpecificItemId,
        claimedSessionsCount: nextClaimedSessions.length,
    };
}
