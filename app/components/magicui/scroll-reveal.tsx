'use client';

import { ReactNode } from 'react';

interface ScrollRevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export function ScrollReveal({ children, className = '' }: ScrollRevealProps) {
    // Always render visible in SSR HTML and initial client paint so Googlebot
    // and below-the-fold readers never encounter opacity-0 hidden content.
    return (
        <div className={`opacity-100 translate-y-0 transition-opacity duration-300 ${className}`}>
            {children}
        </div>
    );
}
