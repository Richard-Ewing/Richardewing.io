"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, ExternalLink, ShieldCheck, Award, Zap, TrendingUp, Sparkles, Calculator, Gauge, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SignInButton, useUser } from '@clerk/nextjs';
import Image from 'next/image';

const Navigation = () => {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
    const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { isSignedIn, isLoaded } = useUser();

    // Handle scroll effect for navbar background
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileMenuOpen]);

    return (
        <>
            <nav
                className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/90 backdrop-blur-lg border-b border-zinc-400 py-3 shadow-sm'
                    : 'bg-transparent py-4'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between">

                        {/* Logo/Identity */}
                        <Link href="/" className="flex items-center gap-3 group shrink-0">
                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[var(--accent-purple)] relative shrink-0">
                                <Image src="/assets/headshot.jpg" alt="Richard Ewing" width={40} height={40} className="w-full h-full object-cover" priority />
                            </div>
                            <div className="whitespace-nowrap">
                                <div className="font-semibold text-zinc-900 group-hover:text-[var(--accent-purple)] transition-colors text-sm">Richard Ewing</div>
                                <div className="text-[11px] font-bold text-zinc-800">Product &amp; AI Economist</div>
                            </div>
                        </Link>

                        {/* Desktop Nav - Active on xl (1280px+) */}
                        <div className="hidden xl:flex items-center gap-3.5 2xl:gap-5 font-medium text-sm">

                            {/* Start Here / Member Dashboard */}
                            <Link 
                                href={isSignedIn ? "/vault" : "/start-here"} 
                                className="text-emerald-800 font-bold hover:text-emerald-600 transition-colors whitespace-nowrap relative group text-xs uppercase tracking-wider"
                            >
                                ✦ {isSignedIn ? "Dashboard" : "Start Here"}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full" />
                            </Link>

                            {/* Flagship: The AI Reality Check (Interactive Live Demo) */}
                            <Link 
                                href="/reality-check" 
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-100 hover:bg-violet-200 border border-violet-300 text-violet-950 font-bold text-xs transition-all shadow-sm group whitespace-nowrap"
                            >
                                <span className="w-2 h-2 rounded-full bg-violet-600 animate-pulse" />
                                <span>Reality Check</span>
                                <span className="text-[10px] font-mono uppercase tracking-wider text-violet-800 bg-white/90 px-1.5 py-0.2 rounded border border-violet-200">
                                    Demo
                                </span>
                            </Link>

                            {/* Platforms & Products Dropdown */}
                            <div 
                                className="relative"
                                onMouseEnter={() => setProductsDropdownOpen(true)}
                                onMouseLeave={() => setProductsDropdownOpen(false)}
                            >
                                <button 
                                    className="text-zinc-900 hover:text-purple-900 transition-colors font-semibold inline-flex items-center gap-1 py-1 cursor-pointer whitespace-nowrap"
                                    onClick={() => setProductsDropdownOpen(!productsDropdownOpen)}
                                >
                                    <span>Platforms</span>
                                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${productsDropdownOpen ? 'rotate-180 text-purple-700' : 'text-zinc-500'}`} />
                                </button>

                                <AnimatePresence>
                                    {productsDropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute top-full left-0 w-80 mt-2 bg-white/95 backdrop-blur-xl border border-zinc-300 rounded-2xl p-3 shadow-2xl z-50 space-y-1"
                                        >
                                            {/* Live Product Economist Workspace */}
                                            <Link 
                                                href="/workspace" 
                                                rel="nofollow"
                                                prefetch={false}
                                                onClick={() => setProductsDropdownOpen(false)}
                                                className="block p-3 rounded-xl hover:bg-emerald-50/70 border border-transparent hover:border-emerald-200 transition-all group"
                                            >
                                                <div className="flex items-center justify-between mb-1">
                                                    <div className="flex items-center gap-2 font-grotesk font-bold text-zinc-950 group-hover:text-emerald-900">
                                                        <Calculator className="w-4 h-4 text-emerald-600" />
                                                        <span>Product Economist Studio</span>
                                                    </div>
                                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                                                        Live Workspace
                                                    </span>
                                                </div>
                                                <p className="text-xs text-zinc-600 font-medium leading-normal">
                                                    Interactive browser P&amp;L studio: model ARR, headcount, and AI spend, save scenarios locally, and export Board Reports.
                                                </p>
                                            </Link>

                                            {/* Exogram Product */}
                                            <Link 
                                                href="/exogram" 
                                                onClick={() => setProductsDropdownOpen(false)}
                                                className="block p-3 rounded-xl hover:bg-purple-50/70 border border-transparent hover:border-purple-200 transition-all group"
                                            >
                                                <div className="flex items-center justify-between mb-1">
                                                    <div className="flex items-center gap-2 font-grotesk font-bold text-zinc-950 group-hover:text-purple-900">
                                                        <ShieldCheck className="w-4 h-4 text-purple-600" />
                                                        <span>Exogram</span>
                                                    </div>
                                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-100 text-purple-800 border border-purple-200">
                                                        Governance Runtime
                                                    </span>
                                                </div>
                                                <p className="text-xs text-zinc-600 font-medium leading-normal">
                                                    Deterministic AI safety runtime. Stops runaway API billing and data leaks before they happen.
                                                </p>
                                            </Link>

                                            {/* CareerWin Product */}
                                            <Link 
                                                href="/careerwin" 
                                                onClick={() => setProductsDropdownOpen(false)}
                                                className="block p-3 rounded-xl hover:bg-indigo-50/70 border border-transparent hover:border-indigo-200 transition-all group"
                                            >
                                                <div className="flex items-center justify-between mb-1">
                                                    <div className="flex items-center gap-2 font-grotesk font-bold text-zinc-950 group-hover:text-indigo-900">
                                                        <Award className="w-4 h-4 text-indigo-600" />
                                                        <span>CareerWin.ai</span>
                                                    </div>
                                                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">
                                                        Career Intelligence
                                                    </span>
                                                </div>
                                                <p className="text-xs text-zinc-600 font-medium leading-normal">
                                                    Role benchmarks, leveling data, and compensation strategy for technical operators and leaders.
                                                </p>
                                            </Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Free Tools & Diagnostics Dropdown */}
                            <div 
                                className="relative"
                                onMouseEnter={() => setToolsDropdownOpen(true)}
                                onMouseLeave={() => setToolsDropdownOpen(false)}
                            >
                                <button 
                                    className="text-zinc-900 hover:text-emerald-950 transition-colors font-semibold inline-flex items-center gap-1 py-1 cursor-pointer whitespace-nowrap"
                                    onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
                                >
                                    <span>Diagnostics</span>
                                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${toolsDropdownOpen ? 'rotate-180 text-emerald-700' : 'text-zinc-500'}`} />
                                </button>

                                <AnimatePresence>
                                    {toolsDropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute top-full left-0 w-80 mt-2 bg-white/95 backdrop-blur-xl border border-zinc-300 rounded-2xl p-3 shadow-2xl z-50 space-y-1"
                                        >
                                            <Link 
                                                href="/tools/aper" 
                                                onClick={() => setToolsDropdownOpen(false)}
                                                className="block p-2.5 rounded-xl hover:bg-emerald-50/70 border border-transparent hover:border-emerald-200 transition-all group"
                                            >
                                                <div className="flex items-center justify-between mb-0.5">
                                                    <span className="font-grotesk font-bold text-xs text-zinc-950 group-hover:text-emerald-900">
                                                        APER Calculator
                                                    </span>
                                                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                                        Popular
                                                    </span>
                                                </div>
                                                <p className="text-[11px] text-zinc-600 font-medium leading-tight">
                                                    Revenue per engineer financial benchmark for your industry.
                                                </p>
                                            </Link>

                                            <Link 
                                                href="/tools/pdi" 
                                                onClick={() => setToolsDropdownOpen(false)}
                                                className="block p-2.5 rounded-xl hover:bg-cyan-50/70 border border-transparent hover:border-cyan-200 transition-all group"
                                            >
                                                <div className="flex items-center justify-between mb-0.5">
                                                    <span className="font-grotesk font-bold text-xs text-zinc-950 group-hover:text-cyan-900">
                                                        Product Debt Index (PDI)
                                                    </span>
                                                </div>
                                                <p className="text-[11px] text-zinc-600 font-medium leading-tight">
                                                    Find your Technical Insolvency Date before maintenance eats all capacity.
                                                </p>
                                            </Link>

                                            <Link 
                                                href="/tools/shadow-ai" 
                                                onClick={() => setToolsDropdownOpen(false)}
                                                className="block p-2.5 rounded-xl hover:bg-purple-50/70 border border-transparent hover:border-purple-200 transition-all group"
                                            >
                                                <div className="flex items-center justify-between mb-0.5">
                                                    <span className="font-grotesk font-bold text-xs text-zinc-950 group-hover:text-purple-900">
                                                        Shadow AI Auditor
                                                    </span>
                                                </div>
                                                <p className="text-[11px] text-zinc-600 font-medium leading-tight">
                                                    Audit unmonitored employee LLM accounts and data leaks.
                                                </p>
                                            </Link>

                                            <Link 
                                                href="/tools/aueb" 
                                                onClick={() => setToolsDropdownOpen(false)}
                                                className="block p-2.5 rounded-xl hover:bg-indigo-50/70 border border-transparent hover:border-indigo-200 transition-all group"
                                            >
                                                <div className="flex items-center justify-between mb-0.5">
                                                    <span className="font-grotesk font-bold text-xs text-zinc-950 group-hover:text-indigo-900">
                                                        AI Unit Economics Benchmark
                                                    </span>
                                                </div>
                                                <p className="text-[11px] text-zinc-600 font-medium leading-tight">
                                                    Calculate your cost collapse point and gross margins per query.
                                                </p>
                                            </Link>

                                            <div className="pt-2 mt-1 border-t border-zinc-200">
                                                <Link 
                                                    href="/diagnose" 
                                                    onClick={() => setToolsDropdownOpen(false)}
                                                    className="block p-2 rounded-lg text-center font-mono font-bold text-xs text-zinc-900 hover:text-emerald-700 hover:bg-zinc-100 transition-all"
                                                >
                                                    View All 25 Diagnostic Tools →
                                                </Link>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            <Link href="/portfolio" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100/90 hover:bg-amber-200 border border-amber-300 text-amber-950 font-bold text-xs transition-all shadow-sm whitespace-nowrap">
                                <Award className="w-3.5 h-3.5 text-amber-700" />
                                <span>Portfolio</span>
                            </Link>

                            <Link href="/case-studies" className="text-zinc-900 hover:text-purple-700 transition-colors whitespace-nowrap relative group">
                                Case Studies
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full" />
                            </Link>

                            <Link href="/services" className="text-zinc-900 hover:text-purple-700 transition-colors whitespace-nowrap relative group">
                                Advisory
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full" />
                            </Link>

                            <Link href="/about" className="text-zinc-900 hover:text-purple-700 transition-colors whitespace-nowrap relative group">
                                About
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full" />
                            </Link>

                            {/* Operating Kit ($29) Impulse CTA */}
                            <Link
                                href="/toolkit"
                                className="bg-amber-500 text-zinc-950 px-3.5 py-2 rounded-lg font-bold hover:bg-amber-400 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
                            >
                                Operating Kit ($29)
                            </Link>

                            {/* Work With Me / Advisory CTA */}
                            <Link
                                href="/services"
                                className="bg-gradient-to-r from-violet-600 to-purple-600 px-3.5 py-2 rounded-lg font-bold text-white hover:opacity-90 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
                            >
                                Work With Me →
                            </Link>

                            <div className="h-5 w-px bg-zinc-300 mx-1 flex-shrink-0" />

                            {/* Authentication */}
                            {isLoaded && !isSignedIn && (
                                <SignInButton mode="modal" fallbackRedirectUrl="/vault" signUpFallbackRedirectUrl="/vault">
                                    <button className="text-zinc-900 hover:text-purple-700 transition-colors text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer">
                                        Sign In
                                    </button>
                                </SignInButton>
                            )}
                        </div>

                        {/* Mobile Menu Button - Shown on screens < xl (tablet & mobile) */}
                        <div className="xl:hidden flex items-center gap-3">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="p-2 text-zinc-800 hover:text-zinc-900 focus:outline-none cursor-pointer rounded-lg hover:bg-zinc-100 transition-colors"
                                aria-label="Toggle Menu"
                            >
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>

                    </div>
                </div>
            </nav>

            {/* Backdrop overlay for mobile drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setMobileMenuOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 xl:hidden"
                        aria-hidden="true"
                    />
                )}
            </AnimatePresence>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-x-0 top-16 z-50 bg-white/95 backdrop-blur-xl border-b border-zinc-300 p-6 xl:hidden shadow-2xl max-h-[calc(100vh-4.5rem)] overflow-y-auto"
                    >
                        <div className="flex flex-col gap-4">
                            <Link 
                                href={isSignedIn ? "/vault" : "/start-here"} 
                                onClick={() => setMobileMenuOpen(false)} 
                                className="text-emerald-700 font-bold text-base flex items-center gap-2"
                            >
                                <span>✦ {isSignedIn ? "Member Dashboard" : "Start Here"}</span>
                            </Link>

                            {/* Mobile Reality Check Flagship */}
                            <Link
                                href="/reality-check"
                                onClick={() => setMobileMenuOpen(false)}
                                className="p-3.5 rounded-xl bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200 text-violet-950 font-bold text-base flex items-center justify-between group shadow-sm"
                            >
                                <div className="flex items-center gap-2.5">
                                    <Sparkles className="w-4 h-4 text-violet-600" />
                                    <span>The AI Reality Check</span>
                                </div>
                                <span className="text-[10px] font-mono uppercase tracking-wider bg-violet-600 text-white px-2 py-0.5 rounded-full font-bold">
                                    Live Demo
                                </span>
                            </Link>
                            
                            {/* Mobile Platforms & Products Group */}
                            <div className="pt-2 pb-2 border-y border-zinc-200 space-y-3">
                                <div className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest">
                                    Platforms &amp; Products
                                </div>
                                <Link href="/exogram" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-purple-900 font-bold text-base">
                                    <ShieldCheck className="w-4 h-4 text-purple-600 shrink-0" />
                                    <span>Exogram (Runtime Governance)</span>
                                </Link>
                                <Link href="/careerwin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-indigo-900 font-bold text-base">
                                    <Award className="w-4 h-4 text-indigo-600 shrink-0" />
                                    <span>CareerWin.ai (Career Intelligence)</span>
                                </Link>
                                <Link href="/workspace" rel="nofollow" prefetch={false} onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-cyan-900 font-bold text-base">
                                    <Calculator className="w-4 h-4 text-cyan-600 shrink-0" />
                                    <span>Product Economist Studio (Live P&amp;L OS)</span>
                                </Link>
                            </div>

                            {/* Mobile Diagnostic Tools */}
                            <div className="pt-2 pb-2 border-b border-zinc-200 space-y-2">
                                <div className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest">
                                    Free Diagnostics &amp; Tools
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-xs font-bold text-zinc-900">
                                    <Link href="/tools/aper" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-emerald-50/70 border border-emerald-200 text-emerald-950">
                                        APER Calculator
                                    </Link>
                                    <Link href="/tools/pdi" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-cyan-50/70 border border-cyan-200 text-cyan-950">
                                        Product Debt (PDI)
                                    </Link>
                                    <Link href="/tools/shadow-ai" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-purple-50/70 border border-purple-200 text-purple-950">
                                        Shadow AI Auditor
                                    </Link>
                                    <Link href="/tools/aueb" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-indigo-50/70 border border-indigo-200 text-indigo-950">
                                        AI Unit Economics
                                    </Link>
                                </div>
                                <Link 
                                    href="/diagnose" 
                                    onClick={() => setMobileMenuOpen(false)} 
                                    className="block text-center text-xs font-mono font-bold text-emerald-800 hover:text-emerald-950 pt-1"
                                >
                                    Browse All 25 Free Tools →
                                </Link>
                            </div>

                            {/* Core Navigation Links */}
                            <div className="grid grid-cols-2 gap-2 text-sm font-semibold text-zinc-900">
                                <Link href="/portfolio" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-950 font-bold">
                                    Executive Portfolio
                                </Link>
                                <Link href="/toolkit" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 font-bold">
                                    Operating Kit ($29)
                                </Link>
                                <Link href="/case-studies" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-zinc-100 transition-colors">
                                    Case Studies
                                </Link>
                                <Link href="/framework" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-zinc-100 transition-colors">
                                    Framework
                                </Link>
                                <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-zinc-100 transition-colors">
                                    Advisory &amp; Services
                                </Link>
                                <Link href="/pricing" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-zinc-100 transition-colors">
                                    Pricing ($29 - $10k)
                                </Link>
                                <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-zinc-100 transition-colors">
                                    About Principal
                                </Link>
                                <Link href="/research/publications" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-zinc-100 transition-colors text-purple-900 font-bold">
                                    Publications
                                </Link>
                            </div>

                            {/* Mobile Actions & CTA Buttons */}
                            <div className="pt-4 border-t border-zinc-200 flex flex-col gap-3">
                                <Link
                                    href="/toolkit"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="w-full py-3 bg-amber-500 text-zinc-950 font-bold text-center rounded-xl text-xs uppercase tracking-wider shadow-md active:scale-95 transition-transform"
                                >
                                    Get $29 Operating Kit →
                                </Link>
                                <Link
                                    href="/portfolio"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="w-full py-3 bg-zinc-950 text-white font-bold text-center rounded-xl text-xs uppercase tracking-wider shadow-md active:scale-95 transition-transform"
                                >
                                    View Executive Portfolio →
                                </Link>

                                {isLoaded && !isSignedIn ? (
                                    <SignInButton mode="modal" fallbackRedirectUrl="/vault" signUpFallbackRedirectUrl="/vault">
                                        <button 
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="w-full py-2.5 bg-zinc-100 border border-zinc-300 text-zinc-900 font-bold text-center rounded-xl text-xs uppercase tracking-wider hover:bg-zinc-200 transition-colors"
                                        >
                                            Sign In to Vault
                                        </button>
                                    </SignInButton>
                                ) : isSignedIn ? (
                                    <Link
                                        href="/vault"
                                        rel="nofollow"
                                        prefetch={false}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="w-full py-2.5 bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold text-center rounded-xl text-xs uppercase tracking-wider hover:bg-emerald-200 transition-colors"
                                    >
                                        Open Member Vault →
                                    </Link>
                                ) : null}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navigation;
