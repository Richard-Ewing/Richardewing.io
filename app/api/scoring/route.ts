import { NextResponse } from 'next/server';
import { client, GEMINI_MODEL, hasGeminiApiKey } from '@/app/lib/gemini';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const MAX_PAYLOAD_BYTES = 16_384;
const ipScoringTracker = new Map<string, { count: number; expiresAt: number }>();

function isScoringRateLimited(ip: string): boolean {
    const now = Date.now();
    const record = ipScoringTracker.get(ip);

    if (!record || now > record.expiresAt) {
        if (record) ipScoringTracker.delete(ip);
        if (ipScoringTracker.size >= 2000) {
            const oldestKey = ipScoringTracker.keys().next().value;
            if (oldestKey) ipScoringTracker.delete(oldestKey);
        }
        ipScoringTracker.set(ip, { count: 1, expiresAt: now + 10 * 60 * 1000 });
        return false;
    }

    if (record.count >= 15) {
        return true;
    }

    record.count += 1;
    return false;
}

// Schema for input validation
const ScoreRequestSchema = z.object({
    role: z.enum(['engineering', 'pm']),
    scores: z.object({
        verification_depth: z.number().min(0).max(3),
        architectural_reasoning: z.number().min(0).max(3),
        economic_awareness: z.number().min(0).max(3),
        ai_interrogation: z.number().min(0).max(3),
    }),
    observations: z.array(z.string()),
    outcome: z.string(),
    rationale: z.string(),
});

export async function POST(req: Request) {
    try {
        const ip =
            req.headers.get('cf-connecting-ip')?.trim() ||
            req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
            '127.0.0.1';

        if (isScoringRateLimited(ip)) {
            return NextResponse.json(
                { error: 'Rate limit reached. Please wait a few minutes and try again.' },
                { status: 429 }
            );
        }

        const rawBody = await req.text();
        if (Buffer.byteLength(rawBody, 'utf8') > MAX_PAYLOAD_BYTES) {
            return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
        }

        let body: unknown;
        try {
            body = JSON.parse(rawBody);
        } catch {
            return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
        }

        // Validate input
        const validated = ScoreRequestSchema.safeParse(body);
        if (!validated.success) {
            return NextResponse.json(
                { error: 'Invalid input', details: validated.error.issues },
                { status: 400 }
            );
        }

        const { role, scores, observations, outcome, rationale } = validated.data;

        if (!hasGeminiApiKey()) {
            console.error('Configuration Error: GOOGLE_API_KEY / GEMINI_API_KEY is missing');
            return NextResponse.json(
                { error: 'Server configuration error: API Key is missing.' },
                { status: 500 }
            );
        }

        const prompt = `
System: You are a high-agency executive advisor.

Act as 'The AI Economist'. Write a hiring defense memo for a ${role} candidate.

SCORES (0-3 scale):
- Verification Depth: ${scores.verification_depth}
- Architectural Reasoning: ${scores.architectural_reasoning}
- Economic Awareness: ${scores.economic_awareness}
- AI Interrogation: ${scores.ai_interrogation}

VERDICT: ${outcome}
RATIONALE: ${rationale}

INTERVIEWER NOTES:
${observations.join("; ")}

INSTRUCTIONS:
Write a concise, 4-sentence paragraph explaining the hiring decision.
Use terms like "Capital Risk," "Use," "Technical Insolvency," and "Judgment."
Do not use HR fluff. Be ruthless and direct.
`;

        const interaction = await client.interactions.create({
            model: GEMINI_MODEL,
            input: prompt,
            generation_config: { thinking_level: 'low' },
        });
        const memo = interaction.output_text || '';

        return NextResponse.json({ memo });

    } catch (error) {
        console.error('Audit Engine Error:', error);
        return NextResponse.json(
            { error: 'Failed to generate memo', message: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        );
    }
}
