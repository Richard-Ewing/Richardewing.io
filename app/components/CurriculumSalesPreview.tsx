'use client';

import React from 'react';
import { ShieldCheck, Lock, Clock, PlayCircle, FileText, Database } from 'lucide-react';

interface CurriculumSalesPreviewProps {
    lessons?: any[];
}

function getLessonPreviewText(lesson: any): string {
    if (Array.isArray(lesson?.content)) {
        return lesson.content.filter(Boolean).join(' ');
    }
    if (typeof lesson?.content === 'string' && lesson.content !== 'Interactive Module Section.') {
        return lesson.content;
    }
    if (Array.isArray(lesson?.details) && lesson.details.length > 0) {
        return lesson.details.map((d: any) => `${d.metric}: ${d.description}`).join(' ');
    }
    return '';
}

export default function CurriculumSalesPreview({ lessons = [] }: CurriculumSalesPreviewProps) {
    if (!lessons || lessons.length === 0) return null;

    return (
        <section className="mt-12 rounded-2xl border border-zinc-300 bg-white overflow-hidden shadow-sm">
            <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 border-b border-zinc-200 pb-4">
                    <h3 className="text-xl font-bold font-grotesk text-zinc-900 flex items-center gap-2.5">
                        <FileText className="w-5 h-5 text-cyan-900" /> Full Module Syllabus ({lessons.length} Lesson{lessons.length === 1 ? '' : 's'})
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-900 font-mono text-[11px] font-bold uppercase tracking-wider">
                        <ShieldCheck className="w-3.5 h-3.5" /> Vault Curriculum Outline
                    </span>
                </div>

                <div className="space-y-4">
                    {lessons.map((lesson, idx) => {
                        const previewText = getLessonPreviewText(lesson);
                        const detailMetrics = Array.isArray(lesson?.details) ? lesson.details.slice(0, 3) : [];
                        return (
                            <div
                                key={idx}
                                className="bg-zinc-50 border border-zinc-300 rounded-xl p-5 flex flex-col md:flex-row md:items-start justify-between gap-4"
                            >
                                <div className="flex items-start gap-3.5 flex-1">
                                    <div className="w-9 h-9 rounded-lg bg-white border border-zinc-300 flex items-center justify-center shrink-0 mt-0.5">
                                        {idx % 2 === 0 ? (
                                            <PlayCircle className="w-4 h-4 text-cyan-900" />
                                        ) : (
                                            <Database className="w-4 h-4 text-purple-900" />
                                        )}
                                    </div>
                                    <div className="space-y-1.5">
                                        <h4 className="text-zinc-950 font-bold text-base">
                                            Lesson {idx + 1}: {lesson.title}
                                        </h4>
                                        {previewText && (
                                            <p className="text-zinc-700 text-sm leading-relaxed max-w-2xl line-clamp-3">
                                                {previewText}
                                            </p>
                                        )}
                                        {detailMetrics.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 pt-1">
                                                {detailMetrics.map((d: any, dIdx: number) => (
                                                    <span
                                                        key={dIdx}
                                                        className="px-2.5 py-0.5 rounded bg-white border border-zinc-300 text-[11px] font-mono text-zinc-800"
                                                    >
                                                        {d.metric}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 shrink-0 md:pl-5 md:border-l border-zinc-200">
                                    <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-zinc-700">
                                        <Clock className="w-3.5 h-3.5 text-zinc-500" />
                                        {15 + idx * 5} MIN
                                    </span>
                                    <Lock className="w-4 h-4 text-zinc-500" aria-hidden="true" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}


