'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LeadMagnetCTA } from './LeadMagnetCTA';
import Image from 'next/image';
import { GooglePreferredBadge } from './GooglePreferredBadge';

export function Footer() {
    return (
        <footer className="border-t border-zinc-400 pt-16 pb-12 mt-20 bg-white/80">
            <div className="page-container">

                {/* Production AI Governance Framework Hook */}
                <div className="mb-12 pb-8 border-b border-zinc-300 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-zinc-900 font-medium text-sm">
                        Part of the <span className="text-zinc-950 font-bold font-semibold">Production AI Governance Framework</span>.
                    </p>
                    <Link 
                        href="/framework" 
                        className="inline-flex items-center gap-1.5 text-cyan-900 font-extrabold hover:text-cyan-950 transition-colors text-sm font-semibold uppercase tracking-wider font-bold"
                    >
                        Explore the Framework <span className="text-lg">→</span>
                    </Link>
                </div>

                {/* Flagship Frameworks & Executive Diagnostics Feeder Section */}
                <div className="mb-12 pb-8 border-b border-zinc-300">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-900 block mb-1">
                                Tier-1 Click-Depth Feeder · Authority Architecture
                            </span>
                            <h3 className="text-base sm:text-lg font-serif font-bold text-zinc-950">
                                Flagship Frameworks &amp; Executive Diagnostics
                            </h3>
                        </div>
                        <p className="text-xs text-zinc-700 max-w-md font-medium">
                            Direct bridges to core economic doctrine, empirical calculators, and executive governance briefings.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-xs font-semibold">
                        <div className="flex flex-col gap-1.5">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-950">Flagship Doctrine</span>
                            <Link href="/articles/frameworks/technical-insolvency-date" className="text-zinc-950 hover:text-cyan-900 transition-colors">Technical Insolvency Date</Link>
                            <Link href="/articles/frameworks/vibe-coding-debt" className="text-zinc-950 hover:text-cyan-900 transition-colors">Vibe Coding Debt</Link>
                            <Link href="/articles/frameworks/shadow-agents" className="text-zinc-950 hover:text-cyan-900 transition-colors">Shadow Agents</Link>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-950">Primary Diagnostics</span>
                            <Link href="/tools/pdi" className="text-zinc-950 hover:text-cyan-900 transition-colors">Product Debt Index (PDI)</Link>
                            <Link href="/reality-check" className="text-zinc-950 hover:text-cyan-900 transition-colors">AI Reality Check</Link>
                            <Link href="/tools/aueb" className="text-zinc-950 hover:text-cyan-900 transition-colors">AI Unit Economics (AUEB)</Link>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-950">Financial Audits</span>
                            <Link href="/roi-calculator" className="text-zinc-950 hover:text-cyan-900 transition-colors">Executive ROI Calculator</Link>
                            <Link href="/pricing-sprints" className="text-zinc-950 hover:text-cyan-900 transition-colors">Fixed-Scope Sprints</Link>
                            <Link href="/advisory" className="text-zinc-950 hover:text-cyan-900 transition-colors">Executive Advisory</Link>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-950">Executive Briefings</span>
                            <Link href="/for-cfos" className="text-zinc-950 hover:text-cyan-900 transition-colors">CFO Governance Briefing</Link>
                            <Link href="/for-ctos" className="text-zinc-950 hover:text-cyan-900 transition-colors">CTO Governance Briefing</Link>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-950">Platform Intelligence</span>
                            <Link href="/compare/ai-guardrails-platforms" className="text-zinc-950 hover:text-cyan-900 transition-colors">AI Guardrails Comparison</Link>
                            <Link href="/doctrine" className="text-zinc-950 hover:text-cyan-900 transition-colors">Architectural Doctrine</Link>
                            <a href="https://careerwin.ai" target="_blank" rel="noopener" className="text-zinc-950 hover:text-cyan-900 transition-colors">CareerWin.ai Platform ↗</a>
                            <a href="https://exogram.ai" target="_blank" rel="noopener" className="text-zinc-950 hover:text-cyan-900 transition-colors">Exogram.ai Platform ↗</a>
                        </div>
                    </div>
                </div>

                {/* Main footer grid */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 mb-12">

                    {/* Identity */}
                    <div className="col-span-2 md:col-span-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-purple-300">
                                <Image
                                    src="/assets/headshot.jpg"
                                    alt="Richard Ewing"
                                    fill
                                    className="object-cover"
                                    sizes="40px"
                                />
                            </div>
                            <div>
                                <div className="font-semibold text-zinc-900 font-grotesk">Richard Ewing</div>
                                <div className="text-xs font-bold text-zinc-950 font-mono">Product &amp; AI Economist</div>
                            </div>
                        </div>
                        <p className="text-zinc-950 text-sm leading-relaxed">
                            Richard Ewing is a Product &amp; AI Economist ($0 to $25M ARR at Tyler Technologies, $20M P&amp;L turnaround +200% YoY, CS + Finance MBA). He founded <Link href="/exogram" className="underline font-bold hover:text-cyan-900">Exogram</Link> (AI governance) and <Link href="/careerwin" className="underline font-bold hover:text-indigo-900">CareerWin</Link> (career intelligence).
                        </p>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wide mb-4 font-mono">Operations &amp; Tools</h4>
                        <ul className="space-y-2 text-sm font-semibold font-grotesk">
                            <li><Link href="/workspace" rel="nofollow" prefetch={false} className="text-emerald-900 font-extrabold hover:text-zinc-900 transition-colors">Live P&amp;L Workspace</Link></li>
                            <li><Link href="/toolkit" className="text-violet-900 font-extrabold hover:text-zinc-900 transition-colors">Operating Kit ($29)</Link></li>
                            <li><Link href="/tools" className="text-zinc-950 hover:text-zinc-900 transition-colors">Diagnostics</Link></li>
                            <li><Link href="/roi" className="text-zinc-950 hover:text-zinc-900 transition-colors">ROI Calculator</Link></li>
                            <li><Link href="/case-studies" className="text-amber-900 font-extrabold hover:text-zinc-900 transition-colors">Case Studies</Link></li>
                            <li><Link href="/framework" className="text-zinc-950 hover:text-zinc-900 transition-colors">Framework</Link></li>
                            <li><Link href="/concepts" className="text-zinc-950 hover:text-zinc-900 transition-colors">Canonical Concepts</Link></li>
                            <li><Link href="/research/publications" className="text-cyan-950 font-bold hover:text-zinc-900 transition-colors">Publications Catalog</Link></li>
                            <li><Link href="/reality-check" className="text-purple-900 font-extrabold hover:text-zinc-900 transition-colors">The Reality Check</Link></li>
                            <li><Link href="/compare" className="text-zinc-950 hover:text-zinc-900 transition-colors">Platform Comparisons</Link></li>
                            <li><Link href="/industries" className="text-zinc-950 hover:text-zinc-900 transition-colors">Industry Briefings</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wide mb-4 font-mono">Knowledge &amp; Academy</h4>
                        <ul className="space-y-2 text-sm font-semibold font-grotesk">
                            <li><Link href="/articles" className="text-zinc-950 hover:text-zinc-900 transition-colors">Forensic Articles</Link></li>
                            <li><Link href="/articles/frameworks/return-on-ai-investment" className="text-cyan-950 font-bold hover:text-cyan-900 transition-colors">ROAI Framework</Link></li>
                            <li><Link href="/articles/frameworks/technical-insolvency-date" className="text-zinc-950 hover:text-zinc-900 transition-colors">Technical Insolvency Date</Link></li>
                            <li><Link href="/careers" className="text-emerald-900 font-extrabold hover:text-zinc-900 transition-colors">2026 Career Pathfinder</Link></li>
                            <li><Link href="/careers/post-qa-verification-engineer" className="text-emerald-950 font-bold hover:text-emerald-900 transition-colors">Post-QA Verification Career</Link></li>
                            <li><Link href="/blog" className="text-zinc-950 hover:text-zinc-900 transition-colors">Engineering Blog</Link></li>
                            <li><Link href="/glossary" className="text-zinc-950 hover:text-zinc-900 transition-colors">Glossary &amp; Pillars</Link></li>
                            <li><Link href="/ai-economist-book" className="text-purple-900 font-extrabold hover:text-zinc-900 transition-colors">The AI Economist (Book)</Link></li>
                            <li><Link href="/vault/curriculum/tracks" className="text-zinc-950 hover:text-zinc-900 transition-colors">Builder Curriculum</Link></li>
                            <li><Link href="/answers" className="text-zinc-950 hover:text-zinc-900 transition-colors">Executive Answers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wide mb-4 font-mono">Advisory &amp; Hiring</h4>
                        <ul className="space-y-2 text-sm font-semibold font-grotesk">
                            <li><Link href="/portfolio" className="text-amber-900 font-extrabold hover:text-zinc-900 transition-colors">Executive Portfolio (CPO / VP)</Link></li>
                            <li><Link href="/services" className="text-[var(--accent-crimson)] font-bold hover:opacity-80 transition-colors">3 Engagement Paths</Link></li>
                            <li><Link href="/pricing" className="text-zinc-950 hover:text-zinc-900 transition-colors">Pricing &amp; Sprints</Link></li>
                            <li><Link href="/start-here" className="text-cyan-900 font-extrabold hover:text-zinc-900 transition-colors">Start Here</Link></li>
                            <li><Link href="/exogram" className="text-purple-900 font-extrabold hover:text-zinc-900 transition-colors">Exogram Platform</Link></li>
                            <li><Link href="/about" className="text-zinc-950 hover:text-zinc-900 transition-colors">About Richard</Link></li>
                            <li><Link href="/doctrine" className="text-zinc-950 hover:text-zinc-900 transition-colors">Architectural Doctrine</Link></li>
                            <li><Link href="/security" className="text-zinc-950 hover:text-zinc-900 transition-colors">Security &amp; Trust</Link></li>
                            <li><Link href="/speaking" className="text-amber-900 font-extrabold hover:text-zinc-900 transition-colors">Keynotes &amp; Speaking</Link></li>
                        </ul>
                    </div>

                    {/* Stay Current */}
                    <div className="col-span-2 lg:col-span-1">
                        <h4 className="text-xs font-bold text-zinc-900 font-bold uppercase tracking-wide mb-4 font-mono">Toolkit</h4>
                        <p className="text-zinc-950 text-sm font-semibold mb-4">
                            Get the Executive Diagnostic Toolkit and monthly analysis.
                        </p>
                        <LeadMagnetCTA variant="compact" />
                        <GooglePreferredBadge variant="footer" />
                    </div>

                </div>

                {/* As Seen In */}
                <div className="py-8 border-y border-zinc-400 mb-8">
                    <p className="text-xs font-bold text-zinc-900 font-bold uppercase tracking-widest text-center mb-6 font-mono">
                        Published In
                    </p>
                    <div className="flex items-center justify-center gap-8 flex-wrap">
                        <a href="https://www.cio.com/profile/richard-ewing/" target="_blank" rel="noopener noreferrer" aria-label="CIO.com" className="opacity-50 hover:opacity-100 transition-all">
                            <Image src="/logos/cio-logo.svg" alt="CIO.com" width={60} height={20} className="h-6 w-auto" />
                        </a>
                        <a href="https://builtin.com/authors/richard-ewing" target="_blank" rel="noopener noreferrer" aria-label="Built In" className="opacity-50 hover:opacity-100 transition-all">
                            <Image src="/logos/builtin-logo.svg" alt="Built In" width={80} height={20} className="h-6 w-auto" />
                        </a>
                        <a href="https://www.mindtheproduct.com/author/richard-ewing/" target="_blank" rel="noopener noreferrer" aria-label="Mind the Product" className="opacity-50 hover:opacity-100 transition-all">
                            <Image src="/logos/mindtheproduct-logo.svg" alt="Mind the Product" width={50} height={20} className="h-6 w-auto" />
                        </a>
                        <a href="https://hackernoon.com/u/richardewing1" target="_blank" rel="noopener noreferrer" aria-label="HackerNoon" className="opacity-50 hover:opacity-100 transition-all">
                            <Image src="/logos/hackernoon-logo.svg" alt="HackerNoon" width={100} height={20} className="h-6 w-auto" />
                        </a>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-semibold text-zinc-900 font-medium">
                    <p>© 2026 Richard Ewing. All rights reserved.</p>
                    <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2 text-xs sm:text-sm">
                        <Link href="/faq" className="hover:text-cyan-900 transition-colors">FAQ</Link>
                        <Link href="/newsletter" className="hover:text-cyan-900 transition-colors">Newsletter</Link>
                        <Link href="/contact" className="hover:text-cyan-900 transition-colors">Contact</Link>
                        <Link href="/directory" className="hover:text-cyan-900 transition-colors">Platform Directory</Link>
                        <Link href="/legal" prefetch={false} className="hover:text-cyan-900 transition-colors">Legal Hub</Link>
                        <Link href="/legal#terms" prefetch={false} className="hover:text-cyan-900 transition-colors">Terms of Use (TOC)</Link>
                        <Link href="/legal#privacy" prefetch={false} className="hover:text-cyan-900 transition-colors">Privacy Policy</Link>
                        <Link href="/legal#disclaimers" prefetch={false} className="hover:text-cyan-900 transition-colors">Disclaimers</Link>
                        <Link href="https://www.linkedin.com/in/richard-ewing-mba" target="_blank" className="hover:text-zinc-900 transition-colors">LinkedIn</Link>
                        <Link href="https://x.com/Richard85626233" target="_blank" className="hover:text-zinc-900 transition-colors">X (Twitter)</Link>
                        <Link href="https://github.com/Richard-Ewing" target="_blank" className="hover:text-zinc-900 transition-colors">GitHub</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
