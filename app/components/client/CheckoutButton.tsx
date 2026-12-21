'use client';

import React, { useState } from 'react';
import { FileText, Key, Lock } from 'lucide-react';
import { PRODUCTS } from '@/lib/products';

interface CheckoutButtonProps {
    productId: string;
    label?: string;
    icon?: 'file' | 'key' | 'lock' | 'none';
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    moduleId?: string;
    source?: string;
}

export default function CheckoutButton({
    productId,
    label,
    icon = 'file',
    variant = 'primary',
    moduleId,
    source,
}: CheckoutButtonProps) {
    const [loading, setLoading] = useState<boolean>(false);

    const handleCheckout = async (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!e.isTrusted || (typeof navigator !== 'undefined' && navigator.webdriver) || loading) {
            return;
        }
        if (typeof window === 'undefined' || !productId) return;

        setLoading(true);
        const sanitizeSeg = (val: string, fallback: string, maxLen: number) =>
            val
                .replace(/--+/g, '-')
                .replace(/[^a-zA-Z0-9_-]/g, '')
                .replace(/^-+|-+$/g, '')
                .slice(0, maxLen) || fallback;
        const rawPath = window.location.pathname
            .replace(/^\/+|\/+$/g, '')
            .replace(/\//g, '_');
        const safeSource = sanitizeSeg(source || rawPath || 'button', 'button', 40);
        const safeModuleId =
            productId === 'single_module' && moduleId
                ? sanitizeSeg(moduleId, 'mod', 40)
                : '';
        const moduleQuery = safeModuleId ? `&moduleId=${encodeURIComponent(safeModuleId)}` : '';
        const buyUrl = `/api/buy/${encodeURIComponent(productId)}?source=${encodeURIComponent(safeSource)}${moduleQuery}`;
        const proof =
            e.detail === 0
                ? 'kbd'
                : `click_${Math.min(999999, Math.max(1, Math.round(e.timeStamp || Date.now() % 100000)))}`;

        try {
            const res = await fetch(buyUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                credentials: 'same-origin',
                body: JSON.stringify({
                    humanProof: proof,
                    cancelPath: window.location.pathname || '/pricing-sprints',
                }),
            });
            const data = (await res.json().catch(() => null)) as { ok?: boolean; url?: string } | null;
            if (res.ok && data?.url && /^https?:\/\//i.test(data.url)) {
                window.location.assign(data.url);
                return;
            }
        } catch {
            // Fall through to GET gate fallback
        } finally {
            setTimeout(() => setLoading(false), 1200);
        }
        window.location.assign(buyUrl);
    };

    const IconComponent = icon === 'key' ? Key : icon === 'lock' ? Lock : FileText;

    let baseClass =
        'flex items-center justify-center gap-2 w-full py-4 rounded-xl font-bold text-sm transition-opacity cursor-pointer ';
    if (variant === 'primary') {
        baseClass += 'bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:opacity-90 shadow-lg';
    } else if (variant === 'secondary') {
        baseClass += 'bg-emerald-600 text-white hover:bg-emerald-500';
    } else if (variant === 'ghost') {
        baseClass =
            'block w-full py-3 mt-4 text-center text-xs font-bold font-mono uppercase tracking-widest rounded bg-zinc-100 text-zinc-900 hover:bg-zinc-200 transition-colors cursor-pointer';
    } else {
        baseClass += 'border border-zinc-500 text-zinc-950 font-bold hover:bg-zinc-50';
    }

    const defaultLabel = `Get Access - $${PRODUCTS[productId]?.price ? PRODUCTS[productId].price / 100 : 29}`;

    return (
        <button
            type="button"
            onClick={handleCheckout}
            disabled={loading}
            aria-busy={loading ? 'true' : undefined}
            className={baseClass}
        >
            {icon !== 'none' && <IconComponent className="w-4 h-4 inline-block mr-2" />}
            {loading ? 'Opening Secure Stripe Checkout...' : label || defaultLabel}
        </button>
    );
}
