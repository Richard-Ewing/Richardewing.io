'use client';

import { useEffect, useRef } from 'react';
import VaultPurchaseClaimer from './VaultPurchaseClaimer';

interface ToolkitPassActivatorProps {
    dlToken: string;
    sessionId?: string;
    hasClerkUser?: boolean;
}

export default function ToolkitPassActivator({
    dlToken,
    sessionId,
    hasClerkUser = false,
}: ToolkitPassActivatorProps) {
    const activatedRef = useRef<string>('');

    useEffect(() => {
        if (!dlToken || activatedRef.current === dlToken) return;
        activatedRef.current = dlToken;
        fetch('/api/toolkit/activate-pass', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ dl: dlToken }),
            credentials: 'same-origin',
        }).catch(() => {});
    }, [dlToken]);

    if (hasClerkUser && sessionId) {
        return <VaultPurchaseClaimer sessionId={sessionId} showSuccessBanner={false} />;
    }

    return null;
}
