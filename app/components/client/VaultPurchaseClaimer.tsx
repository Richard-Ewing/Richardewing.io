'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

interface ClaimOutcome {
    ok: boolean;
    claimed: number;
}

const pendingClaimByKey = new Map<string, Promise<ClaimOutcome>>();
const completedClaimKeys = new Set<string>();

function runClaimOnce(sessionId?: string): Promise<ClaimOutcome> {
    const claimKey = sessionId || '__email_sweep__';
    if (completedClaimKeys.has(claimKey)) {
        return Promise.resolve({ ok: true, claimed: 0 });
    }
    const existing = pendingClaimByKey.get(claimKey);
    if (existing) {
        return existing;
    }
    const reqPromise = fetch('/api/vault/claim-purchase', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(sessionId ? { sessionId } : {}),
        cache: 'no-store',
    })
        .then(async (res): Promise<ClaimOutcome> => {
            if (!res.ok) {
                return { ok: false, claimed: 0 };
            }
            const data = (await res.json().catch(() => null)) as
                | { claimed?: number; unlockedItems?: string[] }
                | null;
            completedClaimKeys.add(claimKey);
            return {
                ok: true,
                claimed: typeof data?.claimed === 'number' ? data.claimed : 0,
            };
        })
        .catch((): ClaimOutcome => ({ ok: false, claimed: 0 }))
        .finally(() => {
            pendingClaimByKey.delete(claimKey);
        });
    pendingClaimByKey.set(claimKey, reqPromise);
    return reqPromise;
}

export default function VaultPurchaseClaimer({
    sessionId,
    showSuccessBanner = false,
}: {
    sessionId?: string;
    showSuccessBanner?: boolean;
}) {
    const router = useRouter();
    const [status, setStatus] = useState<'checking' | 'claimed' | 'ready' | 'error'>('checking');

    useEffect(() => {
        let active = true;

        void runClaimOnce(sessionId).then((outcome) => {
            if (!active) return;
            if (!outcome.ok) {
                setStatus('error');
            } else if (outcome.claimed > 0) {
                setStatus('claimed');
                router.refresh();
            } else {
                setStatus('ready');
            }
        });

        return () => {
            active = false;
        };
    }, [router, sessionId]);

    if (!showSuccessBanner) {
        return null;
    }

    if (status === 'error') {
        return (
            <div
                role="alert"
                className="max-w-5xl mx-auto mb-6 rounded-xl border border-amber-700/30 bg-amber-50/90 px-4 py-3 text-sm text-amber-950 flex items-center gap-3 shadow-xs"
            >
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>
                    We could not sync your Stripe receipt automatically. Refresh this page in a moment or email richardewing@exogram.ai with your receipt.
                </span>
            </div>
        );
    }

    return (
        <div
            role="status"
            aria-live="polite"
            className="max-w-5xl mx-auto mb-6 rounded-xl border border-emerald-700/30 bg-emerald-50/90 px-4 py-3 text-sm text-emerald-950 flex items-center gap-3 shadow-xs"
        >
            {status === 'checking' ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-700 shrink-0" />
                    <span>
                        Payment received. Activating your Stripe purchase inside your Vault now...
                    </span>
                </>
            ) : (
                <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                        {status === 'claimed'
                            ? 'Purchase activated and added to your Vault.'
                            : 'Payment confirmed. Your Vault access is synced to this verified email.'}
                    </span>
                </>
            )}
        </div>
    );
}
