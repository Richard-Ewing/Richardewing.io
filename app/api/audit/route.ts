import { NextResponse } from 'next/server';
import { client, GEMINI_MODEL, hasGeminiApiKey } from '@/app/lib/gemini';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const MAX_PAYLOAD_BYTES = 32_768;
const MAX_TICKETS = 100;
const ipAuditTracker = new Map<string, { count: number; expiresAt: number }>();

function isAuditRateLimited(ip: string): boolean {
    const now = Date.now();
    const record = ipAuditTracker.get(ip);

    if (!record || now > record.expiresAt) {
        if (record) ipAuditTracker.delete(ip);
        if (ipAuditTracker.size >= 2000) {
            const oldestKey = ipAuditTracker.keys().next().value;
            if (oldestKey) ipAuditTracker.delete(oldestKey);
        }
        ipAuditTracker.set(ip, { count: 1, expiresAt: now + 10 * 60 * 1000 });
        return false;
    }

    if (record.count >= 15) {
        return true;
    }

    record.count += 1;
    return false;
}

// Zod Schema for strict typing
const TicketSchema = z.object({
    ticket: z.string(),
    category: z.enum(['Maintenance', 'Retention', 'Growth']),
    reasoning: z.string(),
});

const ResponseSchema = z.object({
    categorized: z.array(TicketSchema),
    qpep_roadmap: z.array(z.object({
        month: z.number(),
        focus: z.string(),
        action_items: z.array(z.string()),
    })).min(1).max(5),
});

// THE "RUTHLESS" PERSONA
const SYSTEM_PROMPT = `
You are The AI Economist, a ruthless forensic auditor for private equity firms. 
Your job is to classify engineering tasks into three capital buckets to detect insolvency.

CLASSIFICATION RULES (IMMUTABLE):
1. MAINTENANCE (The Bad - "Variable Yield Asset Decay"):
   - Keywords: fix, bug, refactor, debt, migration, compliance, security, patch, update, meeting, admin, prep, investigation, research, stability, infrastructure, chore, cleanup.
   - Logic: If it keeps the lights on but adds no new revenue, it is Maintenance. "Refactoring" is ALWAYS Maintenance.

2. RETENTION (The Necessary - "Churn Prevention"):
   - Keywords: performance, latency, uptime, churn reduction, customer request, support ticket, enterprise requirement, sso, rbac, gdpr.
   - Logic: If it stops a customer from leaving but doesn't attract a new one, it is Retention.

3. GROWTH (The Good - "Net New ARR"):
   - Keywords: new feature, launch, market expansion, upsell, pricing tier, viral, acquisition, onboarding, revenue, experiment.
   - Logic: If it directly drives Net New ARR, it is Growth.

4. Q-PEP REMEDIATION (The Cure):
   - You MUST analyze the specific 'Maintenance' tickets identified.
   - You MUST generate a 3-month Quarterly Product Execution Plan (Q-PEP) to eliminate this debt.
   - Month 1 is aggressive triage. Month 2 is structural refactor. Month 3 is CI/CD & Automation.
   - Provide 3 highly tactical action items per month based specifically on the user's backlog.

OUTPUT INSTRUCTION:
Return ONLY a valid JSON object matching this exact schema:
{
  "categorized": [
    {
      "ticket": "string (the original ticket text)",
      "category": "string (must be EXACTLY one of: 'Maintenance', 'Retention', 'Growth')",
      "reasoning": "string (1 short sentence)"
    }
  ],
  "qpep_roadmap": [
    {
      "month": number (1, 2, or 3),
      "focus": "string (the strategic theme)",
      "action_items": ["string", "string", "string"]
    }
  ]
}
`;

export async function POST(req: Request) {
    try {
        const ip =
            req.headers.get('cf-connecting-ip')?.trim() ||
            req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
            '127.0.0.1';

        if (isAuditRateLimited(ip)) {
            return NextResponse.json(
                { error: 'Rate limit reached. Please wait a few minutes and try again.' },
                { status: 429 }
            );
        }

        const rawBody = await req.text();
        if (Buffer.byteLength(rawBody, 'utf8') > MAX_PAYLOAD_BYTES) {
            return NextResponse.json({ error: 'Payload too large' }, { status: 413 });
        }

        let parsedBody: unknown;
        try {
            parsedBody = JSON.parse(rawBody);
        } catch {
            return NextResponse.json({ error: 'Invalid JSON request body' }, { status: 400 });
        }

        if (!parsedBody || typeof parsedBody !== 'object' || Array.isArray(parsedBody)) {
            return NextResponse.json({ error: 'Invalid JSON object request body' }, { status: 400 });
        }

        const { tickets } = parsedBody as { tickets?: unknown };

        if (!hasGeminiApiKey()) {
            console.error('Configuration Error: GOOGLE_API_KEY / GEMINI_API_KEY is missing');
            return NextResponse.json(
                { error: 'Server configuration error: API Key is missing. Please check environment variables.' },
                { status: 500 }
            );
        }

        if (!tickets || !Array.isArray(tickets) || tickets.length === 0 || tickets.length > MAX_TICKETS) {
            return NextResponse.json(
                { error: 'Invalid input: tickets array (1 to 100 items) required' },
                { status: 400 }
            );
        }

        const safeTickets = tickets
            .map((t) => String(t ?? '').trim().slice(0, 500))
            .filter((t) => t.length > 0);

        if (safeTickets.length === 0) {
            return NextResponse.json(
                { error: 'Invalid input: at least one non-empty ticket required' },
                { status: 400 }
            );
        }

        const interaction = await client.interactions.create({
            model: GEMINI_MODEL,
            input: `AUDIT THIS BACKLOG:\n${safeTickets.join('\n')}`,
            system_instruction: SYSTEM_PROMPT,
            generation_config: { thinking_level: 'low' },
        });

        const rawResponse = interaction.output_text || '';

        if (!rawResponse) {
            throw new Error('Empty response from Gemini');
        }

        // Strip markdown formatting if the LLM wrapped the JSON
        const cleanJson = rawResponse.replace(/```json/gi, '').replace(/```/gi, '').trim();

        // Parse and validate response
        const parsed = JSON.parse(cleanJson);
        const validated = ResponseSchema.parse(parsed);

        // Calculate category counts
        const categories = {
            maintenance: validated.categorized.filter(t => t.category === 'Maintenance').length,
            retention: validated.categorized.filter(t => t.category === 'Retention').length,
            growth: validated.categorized.filter(t => t.category === 'Growth').length,
        };

        return NextResponse.json({
            categorized: validated.categorized,
            qpep_roadmap: validated.qpep_roadmap,
            categories,
            total: validated.categorized.length,
        });

    } catch (error: any) {
        console.error('PDI Analysis Error:', error);

        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: `Invalid response format from AI: ${JSON.stringify(error.issues)}` },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { error: error?.message || 'Unknown server error during analysis' },
            { status: 500 }
        );
    }
}
