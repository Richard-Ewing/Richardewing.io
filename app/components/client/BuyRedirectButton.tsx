'use client';

import React from 'react';

interface BuyRedirectButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type'> {
  href: string;
  children: React.ReactNode;
}

export default function BuyRedirectButton({
  href,
  children,
  className = '',
  ...rest
}: BuyRedirectButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!e.isTrusted || (typeof navigator !== 'undefined' && navigator.webdriver)) {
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
      className={mergedClassName}
      {...rest}
    >
      {children}
    </button>
  );
}
