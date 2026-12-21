'use client';

import React, { useState } from 'react';

interface BuyRedirectButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'> {
  href: string;
  children: React.ReactNode;
}

export default function BuyRedirectButton({
  href,
  children,
  className = '',
  disabled,
  ...rest
}: BuyRedirectButtonProps) {
  const [opening, setOpening] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!e.isTrusted || (typeof navigator !== 'undefined' && navigator.webdriver) || opening) {
      return;
    }

    if (href.startsWith('/api/buy/')) {
      setOpening(true);
      const proof =
        e.detail === 0
          ? 'kbd'
          : `click_${Math.min(999999, Math.max(1, Math.round(e.timeStamp || Date.now() % 100000)))}`;
      try {
        const res = await fetch(href, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          credentials: 'same-origin',
          body: JSON.stringify({
            humanProof: proof,
            cancelPath: typeof window !== 'undefined' ? window.location.pathname : '/pricing-sprints',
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
        setTimeout(() => setOpening(false), 1200);
      }
      window.location.assign(href);
      return;
    }

    window.open(href, '_blank', 'noopener,noreferrer');
  };

  const mergedClassName = className.includes('cursor-pointer')
    ? className
    : `${className} cursor-pointer`.trim();

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={Boolean(disabled || opening)}
      aria-busy={opening ? 'true' : undefined}
      className={mergedClassName}
      {...rest}
    >
      {opening ? 'Opening Secure Stripe Checkout...' : children}
    </button>
  );
}
