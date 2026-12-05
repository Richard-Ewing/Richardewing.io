import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const dynamic = 'force-dynamic';

const ipSubscribeTracker = new Map<string, { count: number; expiresAt: number }>();

function isSubscribeRateLimited(ip: string): boolean {
    const now = Date.now();
    const record = ipSubscribeTracker.get(ip);

    if (!record || now > record.expiresAt) {
        if (!record && ipSubscribeTracker.size >= 2000) {
            const oldestKey = ipSubscribeTracker.keys().next().value;
            if (oldestKey) ipSubscribeTracker.delete(oldestKey);
        }
        ipSubscribeTracker.set(ip, { count: 1, expiresAt: now + 60 * 60 * 1000 });
        return false;
    }

    if (record.count >= 10) {
        return true;
    }

    record.count += 1;
    return false;
}

async function sendResendBackupAlert(params: {
    email: string;
    name: string;
    source: string;
    status: string;
}) {
    if (!process.env.RESEND_API_KEY) {
        return;
    }
    try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const emailResponse = await resend.emails.send({
            from: 'Lead Capture <leads@updates.richardewing.io>',
            to: ['richardewing@exogram.ai'],
            subject: `New Briefing Signup (${params.source}): ${params.name || params.email}`,
            text: [
                `Email: ${params.email}`,
                `Name: ${params.name || 'N/A'}`,
                `Source: ${params.source}`,
                `Beehiiv Status: ${params.status}`,
                `Timestamp: ${new Date().toISOString()}`,
            ].join('\n'),
        });

        if (emailResponse.error) {
            console.error('[Beehiiv API] Resend backup alert error:', emailResponse.error);
        }
    } catch (emailErr) {
        console.error('[Beehiiv API] Resend backup alert exception:', emailErr);
    }
}

export async function POST(request: Request) {
    try {
        const ip =
            request.headers.get('cf-connecting-ip')?.trim() ||
            request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
            '127.0.0.1';

        if (isSubscribeRateLimited(ip)) {
            return NextResponse.json(
                { error: 'Too many submissions. Please try again later.' },
                { status: 429 }
            );
        }

        const rawBody = await request.text();
        if (rawBody.length > 8192) {
            return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
        }

        let payload: Record<string, unknown>;
        try {
            payload = JSON.parse(rawBody);
        } catch {
            return NextResponse.json({ error: 'Malformed JSON payload' }, { status: 400 });
        }

        if (!payload || typeof payload !== 'object') {
            return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
        }

        const trimmedEmail =
            typeof payload.email === 'string'
                ? payload.email.replace(/[\r\n]/g, '').trim().slice(0, 254)
                : '';
        const safeName =
            typeof payload.name === 'string'
                ? payload.name.replace(/[\r\n]/g, ' ').trim().slice(0, 120)
                : '';
        const safeSource =
            (typeof payload.source === 'string'
                ? payload.source.replace(/[\r\n]/g, ' ').trim().slice(0, 120)
                : '') || 'tool_gate';

        if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
        }

        const apiKey = process.env.BEEHIIV_API_KEY;
        const publicationId = process.env.BEEHIIV_PUBLICATION_ID;

        if (!apiKey || !publicationId) {
            console.warn('Beehiiv credentials not configured. Skipping auto-subscribe.');
            await sendResendBackupAlert({
                email: trimmedEmail,
                name: safeName,
                source: safeSource,
                status: 'beehiiv_not_configured',
            });
            return NextResponse.json({ skipped: true, reason: 'Beehiiv not configured' });
        }

        const utmSource = safeSource
            ? safeSource.toLowerCase().replace(/[^a-z0-9]+/g, '_')
            : 'tool_gate';

        const bodyPayload: Record<string, unknown> = {
            email: trimmedEmail,
            reactivate_existing: true,
            send_welcome_email: true,
            utm_source: utmSource,
            utm_medium: safeSource || 'tool',
            referring_site: 'richardewing.io',
        };

        if (safeName) {
            bodyPayload.custom_fields = [
                { name: 'First Name', value: safeName.split(' ')[0] },
                { name: 'Full Name', value: safeName },
            ];
        }

        let res = await fetch(
            `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                },
                body: JSON.stringify(bodyPayload),
            }
        );

        // If Beehiiv rejects custom_fields schema, fallback to basic payload
        if (!res.ok && bodyPayload.custom_fields) {
            delete bodyPayload.custom_fields;
            res = await fetch(
                `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`,
                    },
                    body: JSON.stringify(bodyPayload),
                }
            );
        }

        if (!res.ok) {
            const errorText = await res.text();
            console.error('Beehiiv API error:', res.status, errorText);
            await sendResendBackupAlert({
                email: trimmedEmail,
                name: safeName,
                source: safeSource,
                status: `beehiiv_http_${res.status}`,
            });
            return NextResponse.json({ error: 'Beehiiv subscription failed' }, { status: 500 });
        }

        const data = await res.json().catch(() => null);
        const subStatus =
            typeof data?.data?.status === 'string' ? data.data.status : 'submitted';

        await sendResendBackupAlert({
            email: trimmedEmail,
            name: safeName,
            source: safeSource,
            status: subStatus,
        });

        return NextResponse.json({ success: true, id: data?.data?.id });
    } catch (error) {
        console.error('Beehiiv subscription error:', error);
        return NextResponse.json({ error: 'Internal error' }, { status: 500 });
    }
}
