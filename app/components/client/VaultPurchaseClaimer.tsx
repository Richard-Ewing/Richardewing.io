'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

let pendingClaimRequest: Promise<number> | null = null;
let hasCompletedClaim = false;

function runClaimOnce(): Promise<number> {
    if (hasCompletedClaim) {
        return Promise.resolve(0);
    }
    if (!pendingClaimRequest) {
        pendingClaimRequest = fetch('/api/vault/claim-purchase', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            cache: 'no-store',
        })
            .then(async (res) => {
                if (!res.ok) return 0;
                const data = (await res.json().catch(() => null)) as
                    | { claimed?: number; unlockedItems?: string[] }
                    | null;
                return typeof data?.claimed === 'number' ? data.claimed : 0;
            })
            .catch(() => 0)
            .finally(() => {
                hasCompletedClaim = true;
                pendingClaimRequest = null;
            });
    }
    return pendingClaimRequest;
}

export default function VaultPurchaseClaimer() {
    const router = useRouter();

    useEffect(() => {
        let active = true;

        void runClaimOnce().then((claimedCount) => {
            if (active && claimedCount > 0) {
                router.refresh();
            }
        });

        return () => {
            active = false;
        };
    }, [router]);

    return null;
}
