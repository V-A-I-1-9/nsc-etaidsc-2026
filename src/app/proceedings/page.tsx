"use client";
import React from 'react';
import Link from 'next/link';
import { ChevronLeft, FileLock2 } from 'lucide-react';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card';

export default function ProceedingsPage() {
  return (
    <main className="relative min-h-screen bg-[#07070d] flex items-center justify-center p-6">
        {/* Header / Nav */}
        <div className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 pointer-events-none flex justify-between items-start">
            <Link href="/" className="pointer-events-auto">
                <LiquidButton size="default" className="text-white">
                    <span className="flex items-center gap-2 text-sm font-semibold">
                        <ChevronLeft className="w-4 h-4" />
                        Go to Dashboard
                    </span>
                </LiquidButton>
            </Link>
        </div>

        {/* Background Building image */}
        <div className="fixed inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.2]" style={{ backgroundImage: 'url("/gallery/clg img.png")' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#07070d]/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 to-transparent mix-blend-multiply" />
        </div>

        <div className="relative z-10 w-full max-w-2xl">
            <LiquidGlassCard className="p-12 md:p-16 text-center">
                <div className="w-20 h-20 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mx-auto mb-8">
                    <FileLock2 className="w-10 h-10 text-sky-400" />
                </div>
                
                <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-4">
                    Conference <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">Proceedings</span>
                </h1>
                
                <p className="text-slate-400 font-medium mb-10 max-w-md mx-auto leading-relaxed">
                    The official conference proceedings will be available for download here after the peer review process is completed.
                </p>

                <div className="flex justify-between items-center gap-4 w-full mt-6">
                    <Link href="/">
                        <LiquidButton size="lg" className="text-white w-full">
                            <span className="flex items-center gap-2 font-bold justify-center">
                                <ChevronLeft className="w-5 h-5" />
                                Back to Dashboard
                            </span>
                        </LiquidButton>
                    </Link>
                    
                    <Link href="/conference">
                        <LiquidButton size="lg" className="text-white w-full">
                            <span className="flex items-center gap-2 font-bold justify-center">
                                Next: Conference Details
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                            </span>
                        </LiquidButton>
                    </Link>
                </div>
            </LiquidGlassCard>
        </div>
    </main>
  );
}
