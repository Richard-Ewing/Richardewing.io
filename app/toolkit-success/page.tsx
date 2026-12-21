import Link from 'next/link';
import { cookies } from 'next/headers';
import { currentUser } from '@clerk/nextjs/server';
import {
    Download,
    CheckCircle2,
    FileSpreadsheet,
    Presentation,
    FileText,
    ShieldCheck,
    ArrowRight,
    Sparkles,
    Lock,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import { Footer } from '../components/footer';
import { GooglePreferredBadge } from '../components/GooglePreferredBadge';
import CheckoutButton from '../components/client/CheckoutButton';
import ToolkitPassActivator from '../components/client/ToolkitPassActivator';
import {
    mintDownloadToken,
    resolveClerkUserDownloadScope,
    resolveDigitalProductDownloadScope,
    verifyDownloadToken,
    type DownloadScope,
} from '../lib/download-token';
import {
    getMinimumExpectedCents,
    isPaidOrValidCouponSession,
    parseCheckoutClientReference,
} from '../lib/stripe-entitlements';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Your Operating Kit Is Ready',
    description:
        'Instant download center for The Product & AI Economist Operating Kit: 5 financial spreadsheets, CFO board deck blueprints, and executive turnaround runbooks.',
    robots: {
        index: false,
        follow: false,
    },
};

const individualFiles = [
    {
        name: '01. AI Feature Pricing & Margin Stress-Tester',
        description:
            'Editable P50, P90, P99 token consumption models, hybrid tier pricing stress-testers, and architectural cost levers.',
        xlsxUrl: '/downloads/Product_and_AI_Economist_Operating_Kit/01_AI_Feature_Pricing_and_Margin_Stress_Tester.xlsx',
        csvUrl: '/downloads/Product_and_AI_Economist_Operating_Kit/01_AI_Feature_Pricing_and_Margin_Stress_Tester.csv',
        icon: FileSpreadsheet,
        badge: 'Excel + CSV',
    },
    {
        name: '02. Zombie Feature Kill-List & Capacity Matrix',
        description:
            'The $5M product debt audit matrix used at Tyler Tech scale ($0-$25M ARR). Fully-loaded dev carry vs ARR attribution.',
        xlsxUrl: '/downloads/Product_and_AI_Economist_Operating_Kit/02_Zombie_Feature_Kill_List_and_Capacity_Matrix.xlsx',
        csvUrl: '/downloads/Product_and_AI_Economist_Operating_Kit/02_Zombie_Feature_Kill_List_and_Capacity_Matrix.csv',
        icon: FileSpreadsheet,
        badge: 'Excel + CSV',
    },
    {
        name: '03. 12-Slide CFO & Board Defense Blueprint',
        description:
            'Slide-by-slide word-for-word executive scripts, EBITDA bridges, and CapEx vs OpEx software capitalization under ASC 350-40.',
        mdUrl: '/downloads/Product_and_AI_Economist_Operating_Kit/03_12_Slide_CFO_and_Board_Defense_Blueprint.md',
        icon: Presentation,
        badge: 'Executive Blueprint',
    },
    {
        name: '04. First-30-Days Product P&L Turnaround Runbook',
        description:
            'Day-by-day tactical execution protocol, cloud bill forensics, weekly CEO/CFO flash report templates, and deprecation scripts.',
        mdUrl: '/downloads/Product_and_AI_Economist_Operating_Kit/04_First_30_Days_Product_PnL_Turnaround_Runbook.md',
        icon: FileText,
        badge: '30-Day Protocol',
    },
    {
        name: '05. Product Economist Executive Comp Playbook',
        description:
            'Positioning for $250K-$450K+ CPO/VP Product roles: 12 resume bullet rewrites, 15 tough CEO/CFO interview Q&As, comp negotiation.',
        mdUrl: '/downloads/Product_and_AI_Economist_Operating_Kit/05_Product_Economist_Executive_Comp_Playbook.md',
        icon: Sparkles,
        badge: 'Career Dossier',
    },
];

const bonusPlaybookZips = [
    { name: 'AI Economics Deep Dive Bundle', url: '/downloads/ai-economics.zip' },
    { name: 'AI Engineering Economics Models', url: '/downloads/ai-engineering-economics.zip' },
    { name: 'MCP Governance for Claude Code', url: '/downloads/mcp-governance.zip' },
    { name: 'AI Agent Cost Containment', url: '/downloads/ai-cost-containment.zip' },
    { name: 'Runtime Governance System', url: '/downloads/runtime-governance.zip' },
    { name: 'Hallucination Debt Reduction', url: '/downloads/hallucination-debt-reduction.zip' },
];

export default async function ToolkitSuccessPage({
    searchParams,
}: {
    searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedParams = searchParams ? await searchParams : {};
    const rawSessionId = Array.isArray(resolvedParams?.session_id)
        ? resolvedParams.session_id[0]
        : resolvedParams?.session_id;
    const rawDl = Array.isArray(resolvedParams?.dl)
        ? resolvedParams.dl[0]
        : resolvedParams?.dl;

    const safeSessionId =
        typeof rawSessionId === 'string' && /^cs_(?:live|test)_[a-zA-Z0-9]+$/.test(rawSessionId.trim())
            ? rawSessionId.trim()
            : '';

    let verifiedScope: DownloadScope | null = null;
    let dlToken = '';
    let hasClerkUser = false;

    // 1. Verify paid Stripe Checkout session_id directly (never trust URL ?product_id=)
    if (safeSessionId && process.env.STRIPE_SECRET_KEY) {
        try {
            const stripeRes = await fetch(
                `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(safeSessionId)}`,
                {
                    headers: {
                        Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY.trim()}`,
                    },
                    cache: 'no-store',
                    signal: AbortSignal.timeout(8000),
                }
            );
            const session = (await stripeRes.json().catch(() => null)) as {
                id?: string;
                payment_status?: string;
                amount_total?: number | null;
                amount_subtotal?: number | null;
                client_reference_id?: string | null;
                total_details?: { amount_discount?: number | null } | null;
                metadata?: Record<string, string>;
            } | null;

            if (stripeRes.ok && session && isPaidOrValidCouponSession(session as never)) {
                const paidCents = Math.max(session.amount_total ?? 0, session.amount_subtotal ?? 0);
                const parsedRef = parseCheckoutClientReference(session.client_reference_id);
                const authoritativeProdId =
                    session.metadata?.product_id ||
                    session.metadata?.specific_item_id ||
                    parsedRef.specificItemId ||
                    '';
                const minCents = authoritativeProdId ? getMinimumExpectedCents(authoritativeProdId) : 0;
                const priceFloorOk = !minCents || paidCents >= minCents;
                const resolvedScope = priceFloorOk
                    ? resolveDigitalProductDownloadScope(authoritativeProdId, paidCents)
                    : null;
                if (resolvedScope) {
                    const minted = await mintDownloadToken(resolvedScope, 30 * 86400);
                    if (minted) {
                        verifiedScope = resolvedScope;
                        dlToken = minted;
                    }
                }
            }
        } catch (err) {
            console.warn('[toolkit-success] Stripe session check error:', err);
        }
    }

    // 2. Verify signed ?dl= token from instant delivery email
    if (!verifiedScope && typeof rawDl === 'string' && rawDl.trim()) {
        const checked = await verifyDownloadToken(rawDl.trim());
        if (checked.valid && checked.scope) {
            verifiedScope = checked.scope;
            dlToken = rawDl.trim();
        }
    }

    // 3. Verify existing HttpOnly rw_dl_pass cookie
    if (!verifiedScope) {
        try {
            const cookieStore = await cookies();
            const passCookie = cookieStore.get('rw_dl_pass')?.value || '';
            if (passCookie) {
                const checked = await verifyDownloadToken(passCookie);
                if (checked.valid && checked.scope) {
                    verifiedScope = checked.scope;
                    dlToken = passCookie;
                }
            }
        } catch {}
    }

    // 4. Optional Clerk check (never required for guest buyers; preserves exact tier scope)
    try {
        const user = await currentUser();
        if (user) {
            hasClerkUser = true;
            if (!verifiedScope) {
                const clerkScope = resolveClerkUserDownloadScope(
                    user.publicMetadata as Record<string, unknown>
                );
                if (clerkScope) {
                    const minted = await mintDownloadToken(clerkScope, 30 * 86400);
                    if (minted) {
                        verifiedScope = clerkScope;
                        dlToken = minted;
                    }
                }
            }
        }
    } catch {}

    if (!verifiedScope || !dlToken) {
        return (
            <main className="min-h-screen bg-[#F5F0EB] text-zinc-950 font-sans">
                <Navigation />
                <div className="pt-36 pb-24 max-w-2xl mx-auto px-6">
                    <div className="bg-white border-2 border-zinc-900 rounded-3xl p-8 sm:p-10 shadow-xl text-center space-y-5">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                            <Lock className="w-7 h-7" />
                        </div>
                        <div className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-600">
                            Verified Order Required
                        </div>
                        <h1 className="text-3xl font-extrabold font-grotesk text-zinc-950">
                            Open Your Survival Kit Downloads
                        </h1>
                        <p className="text-sm text-zinc-700 leading-relaxed max-w-lg mx-auto">
                            This download center opens right after Stripe checkout or from the direct link in your receipt email (no account login needed).
                        </p>
                        <div className="pt-2 max-w-md mx-auto space-y-3">
                            <CheckoutButton
                                productId="premium_guide_29"
                                source="toolkit_success_gate"
                                label="Get Instant ZIP Download ($29) ->"
                                variant="primary"
                            />
                            <Link
                                href="/sign-in?redirect_url=/toolkit-success"
                                className="block text-xs font-bold text-zinc-800 underline hover:text-emerald-800 pt-1"
                            >
                                Already bought with a Vault account? Sign in to restore access -&gt;
                            </Link>
                        </div>
                    </div>
                </div>
                <Footer />
            </main>
        );
    }

    const withDl = (path: string) => `${path}?dl=${encodeURIComponent(dlToken)}`;
    const hasBonusPlaybooks = verifiedScope === 'kit79' || verifiedScope === 'all';
    const vaultBackupHref = safeSessionId
        ? `/vault?checkout=success&welcome=true&session_id=${encodeURIComponent(safeSessionId)}`
        : '/vault';

    return (
        <main className="min-h-screen bg-[#F5F0EB] text-zinc-950 font-sans selection:bg-violet-200">
            <Navigation />
            <ToolkitPassActivator
                dlToken={dlToken}
                sessionId={safeSessionId || undefined}
                hasClerkUser={hasClerkUser}
            />

            <div className="pt-32 pb-24 page-container max-w-4xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mb-6 border border-emerald-300">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="inline-block px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                        Order Verified · Zero Login Required
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-zinc-950 font-grotesk tracking-tight mb-4">
                        Your Operating Kit Is Ready.
                    </h1>
                    <p className="text-lg text-zinc-700 font-medium max-w-2xl mx-auto leading-relaxed">
                        Thank you for your order. Your receipt and a 30-day direct download link were also emailed to your inbox. Download the full ZIP or individual spreadsheets below right now.
                    </p>
                </div>

                {/* Step 1: Primary Master Download Card */}
                <div className="bg-white rounded-3xl border-2 border-zinc-900 shadow-xl overflow-hidden mb-8 p-8 sm:p-10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-200">
                        <div>
                            <div className="text-xs font-mono font-bold uppercase tracking-wider text-violet-700 mb-1">
                                Step 1 · Master Download Package (Offline Spreadsheets &amp; Playbooks)
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 font-grotesk">
                                The Product &amp; AI Economist Operating Kit
                            </h2>
                        </div>
                        <div className="text-right shrink-0">
                            <span className="inline-block px-3 py-1 bg-zinc-100 rounded-full font-mono text-xs font-bold text-zinc-800">
                                ZIP · 3.95 MB
                            </span>
                        </div>
                    </div>

                    <p className="text-zinc-700 mb-8 font-medium leading-relaxed">
                        Contains all 5 core operating models (Excel spreadsheets with editable formulas plus universal CSVs), the 12-slide CFO board blueprint, the 30-day turnaround runbook, the executive comp guide, plus 3 bonus executive whitepapers.
                    </p>

                    <a
                        href={withDl('/downloads/Product_and_AI_Economist_Operating_Kit.zip')}
                        download="Product_and_AI_Economist_Operating_Kit.zip"
                        className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl bg-zinc-950 text-white font-bold text-lg hover:bg-violet-700 transition-all font-grotesk shadow-md hover:shadow-lg"
                    >
                        <Download className="w-6 h-6" /> Download Complete Operating Kit (.zip)
                    </a>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-600 font-medium mt-4 font-mono">
                        <span>✓ Unzip on Windows, macOS, or Linux</span>
                        <span>✓ Compatible with Excel, Google Sheets, &amp; Notion</span>
                        <span>✓ Instant Access · No Account Required</span>
                    </div>
                </div>

                {/* Step 2: Live Interactive Product Economist Workspace Card */}
                <div className="bg-zinc-950 text-white rounded-3xl border-2 border-violet-500 shadow-xl overflow-hidden mb-12 p-8 sm:p-10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-800">
                        <div>
                            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 mb-1">
                                <Sparkles className="w-4 h-4" /> Step 2 · Live Browser Software (Included With Your Kit)
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-white font-grotesk">
                                Launch Your Interactive Product Economist Workspace
                            </h2>
                        </div>
                        <div className="text-right shrink-0">
                            <span className="inline-block px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 rounded-full font-mono text-xs font-bold text-emerald-300">
                                Browser Studio · Local Save
                            </span>
                        </div>
                    </div>

                    <p className="text-zinc-300 mb-6 font-medium leading-relaxed">
                        Want to model your numbers right now in the browser alongside your Excel sheets? Open the <strong>Live Product Economist Workspace</strong> to plug in your company ARR, engineering headcount, and monthly AI spend, save scenarios locally, and generate a Board &amp; CFO P&amp;L Report.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                            href="/workspace"
                            className="flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-base transition-all font-grotesk shadow-md"
                        >
                            Open Live Product Economist Workspace <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/diagnose"
                            className="flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold text-sm transition-all font-grotesk"
                        >
                            Run Guided P&amp;L Diagnostic
                        </Link>
                    </div>
                </div>

                {/* Individual File Access */}
                <div className="mb-12">
                    <div className="mb-6">
                        <h3 className="text-2xl font-bold font-grotesk text-zinc-950">
                            Individual File Downloads
                        </h3>
                        <p className="text-sm text-zinc-600 font-medium">
                            Prefer not to unzip? Download individual spreadsheets and runbooks directly:
                        </p>
                    </div>

                    <div className="space-y-4">
                        {individualFiles.map((file, idx) => {
                            const IconComponent = file.icon;
                            return (
                                <div
                                    key={idx}
                                    className="bg-white border border-zinc-300 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-violet-400 transition-all"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0 mt-0.5">
                                            <IconComponent className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="font-bold text-zinc-950 font-grotesk text-base">
                                                    {file.name}
                                                </h4>
                                                <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-zinc-100 text-zinc-700">
                                                    {file.badge}
                                                </span>
                                            </div>
                                            <p className="text-xs text-zinc-600 font-medium max-w-xl">
                                                {file.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        {file.xlsxUrl && (
                                            <a
                                                href={withDl(file.xlsxUrl)}
                                                download
                                                className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-mono text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                                            >
                                                <Download className="w-3.5 h-3.5" /> .XLSX
                                            </a>
                                        )}
                                        {file.csvUrl && (
                                            <a
                                                href={withDl(file.csvUrl)}
                                                download
                                                className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-mono text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                                            >
                                                <Download className="w-3.5 h-3.5" /> .CSV
                                            </a>
                                        )}
                                        {file.mdUrl && (
                                            <a
                                                href={withDl(file.mdUrl)}
                                                download
                                                className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-mono text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                                            >
                                                <Download className="w-3.5 h-3.5" /> .MD Document
                                            </a>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {hasBonusPlaybooks && (
                    <div className="mb-12 bg-white border border-zinc-300 rounded-2xl p-6 sm:p-8 shadow-sm">
                        <h3 className="text-xl font-bold font-grotesk text-zinc-950 mb-2">
                            Complete Bundle Bonus Playbook Archives
                        </h3>
                        <p className="text-xs text-zinc-600 font-medium mb-4">
                            Included with your Complete Playbook System order:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {bonusPlaybookZips.map((zip) => (
                                <a
                                    key={zip.url}
                                    href={withDl(zip.url)}
                                    download
                                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-xs font-bold text-zinc-900 transition-colors"
                                >
                                    <span>{zip.name}</span>
                                    <Download className="w-4 h-4 text-violet-700 shrink-0" />
                                </a>
                            ))}
                        </div>
                    </div>
                )}

                {/* Optional Cloud Backup */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-900 mb-1">
                            Optional Cloud Backup
                        </div>
                        <p className="text-xs text-emerald-950 m-0 leading-relaxed">
                            Want permanent cross-device access inside your Client Vault? Connect your purchase anytime using the same email you checked out with.
                        </p>
                    </div>
                    <Link
                        href={vaultBackupHref}
                        className="shrink-0 inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold transition-colors"
                    >
                        Save to Client Vault (Optional) -&gt;
                    </Link>
                </div>

                {/* Expense & Corporate Reimbursement Info */}
                <div className="bg-zinc-100 border border-zinc-300 rounded-2xl p-6 sm:p-8 mb-12">
                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-lg bg-zinc-950 text-white flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-5 h-5" />
                        </div>
                        <div>
                            <h4 className="font-bold text-zinc-950 font-grotesk text-lg mb-1">
                                Need to Expense This? (Corporate Reimbursement Guide)
                            </h4>
                            <p className="text-xs text-zinc-700 font-medium leading-relaxed mb-3">
                                Most enterprise buyers expense this toolkit under <strong>Professional Development</strong>, <strong>R&amp;D Tooling</strong>, or <strong>Software Subscriptions</strong>. A formal PDF invoice with transaction ID was emailed to you via Stripe.
                            </p>
                            <div className="text-xs text-zinc-600 font-mono">
                                Vendor: Richard Ewing Consulting / RichardEwing.io · Classification: Executive Software &amp; Digital Operating Assets
                            </div>
                        </div>
                    </div>
                </div>

                {/* Advisory Next Step Banner */}
                <div className="bg-gradient-to-r from-zinc-950 to-violet-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                    <div>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-violet-300 block mb-2">
                            Need Richard to Review Your Actual Numbers?
                        </span>
                        <h3 className="text-2xl font-bold font-grotesk mb-2">
                            Book a $450 1-on-1 P&amp;L &amp; AI Tear-Down (or $2,500 Turnaround Sprint)
                        </h3>
                        <p className="text-zinc-300 text-sm font-medium max-w-xl">
                            Bring your completed spreadsheets or cloud/token invoices. In 60 minutes live (or a 14-day Turnaround Sprint), Richard personally audits your pricing tiers, Zombie Feature carry cost, and AI unit economics.
                        </p>
                    </div>
                    <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                        <Link
                            href="/schedule?source=toolkit_success_upsell"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-zinc-950 font-bold hover:bg-zinc-100 transition-colors font-grotesk"
                        >
                            Book $450 Tear-Down <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                <GooglePreferredBadge variant="card" className="mb-12" />
            </div>

            <Footer />
        </main>
    );
}
