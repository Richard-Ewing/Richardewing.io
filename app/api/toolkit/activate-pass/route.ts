import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
    isAllowedBuyOrigin,
    SCOPE_RANK,
    verifyDownloadToken,
} from '@/app/lib/download-token';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
    'Cache-Control': 'private, no-store',
    'Cloudflare-CDN-Cache-Control': 'no-store',
    'CDN-Cache-Control': 'no-store',
};

export async function POST(request: Request) {
    try {
        if (!isAllowedBuyOrigin(request.headers.get('origin'), request.url)) {
            return NextResponse.json(
                { ok: false, error: 'Invalid request origin.' },
                { status: 403, headers: NO_STORE_HEADERS }
            );
        }

        const body = (await request.json().catch(() => null)) as { dl?: string } | null;
        const dl = typeof body?.dl === 'string' ? body.dl.trim() : '';
        const verified = await verifyDownloadToken(dl);
        if (!verified.valid || !verified.scope) {
            return NextResponse.json(
                { ok: false, error: 'Invalid or expired download token.' },
                { status: 403, headers: NO_STORE_HEADERS }
            );
        }

        // Prevent overwriting a stronger existing download pass cookie with a weaker scope
        try {
            const cookieStore = await cookies();
            const existingRaw = cookieStore.get('rw_dl_pass')?.value || '';
            if (existingRaw) {
                const existing = await verifyDownloadToken(existingRaw);
                if (
                    existing.valid &&
                    existing.scope &&
                    SCOPE_RANK[existing.scope] > SCOPE_RANK[verified.scope]
                ) {
                    return NextResponse.json(
                        { ok: true, scope: existing.scope, preservedStrongerScope: true },
                        { status: 200, headers: NO_STORE_HEADERS }
                    );
                }
            }
        } catch {}

        const nowSec = Math.floor(Date.now() / 1000);
        const maxAge = Math.max(60, Math.min(30 * 86400, verified.expUnixSec - nowSec));
        const res = NextResponse.json(
            { ok: true, scope: verified.scope },
            { status: 200, headers: NO_STORE_HEADERS }
        );
        res.cookies.set('rw_dl_pass', dl, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge,
        });
        return res;
    } catch {
        return NextResponse.json(
            { ok: false, error: 'Could not activate download pass.' },
            { status: 500, headers: NO_STORE_HEADERS }
        );
    }
}
