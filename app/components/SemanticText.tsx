import React from 'react';
import Link from 'next/link';
import { allGlossaryTerms } from '@/app/glossary/terms/index';
import { KEEP_TERMS, CATEGORY_MAP } from '@/app/glossary/pillarsMapping';

const KEEP_SET = new Set<string>(KEEP_TERMS);

function getCanonicalGlossaryHref(slug: string, category?: string): string {
    if (KEEP_SET.has(slug)) return `/glossary/${slug}`;
    // Matches app/glossary/pillars/[slug]/page.tsx default pillar fallback exactly
    const pillarSlug = (category && CATEGORY_MAP[category]) || 'cloud-infrastructure-finops';
    return `/glossary/pillars/${pillarSlug}#${slug}`;
}

// Module-scoped precompiled regex list to avoid compiling 600+ RegExp objects per render (Worker CPU safe)
const TERM_REGEXES = [...allGlossaryTerms]
    .sort((a, b) => b.title.length - a.title.length)
    .map(t => ({
        id: t.slug,
        href: getCanonicalGlossaryHref(t.slug, t.category),
        regex: new RegExp(`\\b(${t.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'i')
    }));

export default function SemanticText({ text }: { text: string }) {
    if (!text) return null;

    // Single render-local set and monotonic counter prevent duplicate links or React key collisions across branches
    const usedIds = new Set<string>();
    let keySeq = 0;

    const parseText = (tText: string): React.ReactNode[] => {
        if (!tText) return [];
        for (const meta of TERM_REGEXES) {
            if (usedIds.has(meta.id)) continue;

            const match = tText.match(meta.regex);
            if (match && match.index !== undefined) {
                const before = tText.substring(0, match.index);
                const matchedText = match[0];
                const after = tText.substring(match.index + matchedText.length);

                usedIds.add(meta.id);
                const linkKey = `${meta.id}-${keySeq++}`;

                return [
                    ...parseText(before),
                    <Link key={linkKey} href={meta.href} className="text-cyan-900/90 font-medium hover:text-cyan-900 font-extrabold font-semibold border-b border-cyan-500/30 hover:border-cyan-400 transition-colors">
                        {matchedText}
                    </Link>,
                    ...parseText(after)
                ];
            }
        }

        return [tText];
    };

    return <>{parseText(text)}</>;
}
