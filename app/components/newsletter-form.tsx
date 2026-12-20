'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, ValidationError } from '@formspree/react';
import { Mail, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useUTMs } from '../hooks/useUTMs';

interface NewsletterFormProps {
    id?: string;
    placeholder?: string;
    buttonText?: string;
    className?: string;
    extraData?: Record<string, string | number | undefined>;
    redirectTo?: string;
    onSuccess?: () => void;
}

export function NewsletterForm({
    id = "xzddbpwy",
    placeholder = "your@email.com",
    buttonText = "Get Updates",
    className = "",
    extraData,
    redirectTo = "/checklist",
    onSuccess
}: NewsletterFormProps) {
    const [state, handleSubmit] = useForm(id);
    const lastSubmittedEmailRef = useRef<string>('');
    const router = useRouter();
    const { user } = useUser();
    const utms = useUTMs();
    
    const defaultEmail = user?.primaryEmailAddress?.emailAddress || "";

    // Fire-and-forget to Beehiiv when Formspree succeeds, then redirect
    useEffect(() => {
        if (state.succeeded && lastSubmittedEmailRef.current) {
            const email = lastSubmittedEmailRef.current;
            const source = extraData?.tool ? String(extraData.tool) : 'newsletter_form';
            fetch('/api/beehiiv', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, source }),
            }).catch(() => {});

            if (onSuccess) {
                onSuccess();
            }

            // Give reader plenty of time to click Open Gmail / Open Outlook confirm links
            if (redirectTo) {
                const timer = setTimeout(() => router.push(redirectTo), 15000);
                return () => clearTimeout(timer);
            }
        }
    }, [state.succeeded, extraData?.tool, redirectTo, router, onSuccess]);

    // Wrap handleSubmit to capture the email before submission
    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        const formData = new FormData(e.currentTarget);
        lastSubmittedEmailRef.current = formData.get('email') as string || '';
        
        // Append UTMs to form data
        Object.entries(utms).forEach(([key, value]) => {
            if (!formData.has(key)) {
                formData.append(key, value);
            }
        });
        
        handleSubmit(e);
    };

    if (state.succeeded) {
        return (
            <div className={`p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center space-y-2.5 ${className}`}>
                <CheckCircle className="w-8 h-8 text-emerald-900 font-extrabold font-semibold mx-auto" />
                <h3 className="text-emerald-900 font-extrabold font-bold text-sm uppercase tracking-widest">Confirm Your Subscription</h3>
                <p className="text-zinc-900 text-xs font-bold leading-relaxed">
                    Click the confirmation button in your inbox within 60 seconds so your first briefing delivers (check Promotions or Spam if needed).
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <a
                        href="https://mail.google.com/mail/u/0/#search/from%3Arichardewing+OR+beehiiv"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#162e26] text-white text-xs font-bold hover:bg-emerald-900 transition-colors"
                    >
                        Open Gmail -&gt;
                    </a>
                    <a
                        href="https://outlook.live.com/mail/0/inbox"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-zinc-300 text-zinc-900 text-xs font-bold hover:border-zinc-900 transition-colors"
                    >
                        Open Outlook -&gt;
                    </a>
                </div>
                <Link
                    href="/schedule?type=15min&source=newsletter-confirm"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#162e26] underline hover:text-emerald-800"
                >
                    Need direct guidance now? Book a free 15-min call -&gt;
                </Link>
            </div>
        );
    }

    return (
        <form onSubmit={handleFormSubmit} className={`flex flex-col sm:flex-row gap-3 ${className}`}>
            {extraData && Object.entries(extraData).map(([key, value]) => (
                value !== undefined && <input key={key} type="hidden" name={key} value={value} />
            ))}
            {Object.entries(utms).map(([key, value]) => (
                <input key={`utm_${key}`} type="hidden" name={key} value={value} />
            ))}
            <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-900" />
                <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder={placeholder}
                    defaultValue={defaultEmail}
                    readOnly={!!defaultEmail}
                    required
                    disabled={state.submitting}
                    className="w-full pl-11 pr-4 py-3 bg-white/50 border border-zinc-400 rounded-xl text-zinc-950 placeholder:text-zinc-900 focus:border-cyan-500 focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed read-only:bg-white/5 read-only:text-zinc-900 font-mono text-sm"
                />
                <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="absolute -bottom-5 left-0 text-xs font-bold font-medium text-red-500"
                />
            </div>

            <button
                type="submit"
                disabled={state.submitting}
                className="px-6 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs font-bold sm:text-sm font-semibold rounded-xl hover:bg-cyan-400 transition-all flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70 disabled:cursor-wait"
            >
                {state.submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                    <>
                        {buttonText} <ArrowRight className="w-4 h-4" />
                    </>
                )}
            </button>
        </form>
    );
}
