"use client"
import React, { useEffect, useRef } from 'react';
import { CalendarDays, MapPin, ChevronRight, Cpu, ShieldCheck, Database, Layers, Radio, MessageSquareText, ScanEye, Scale, BrainCircuit, Network, CloudCog, Rocket } from 'lucide-react';
import { LiquidButton } from './liquid-glass-button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

import { CardGlassFilter, LiquidGlassCard } from './liquid-glass-card';

/* ═══════════════════════════════════════════════════════
   CyberneticBentoGrid
   ═══════════════════════════════════════════════════════ */
export const CyberneticBentoGrid = () => {

    const eventFlow = [
        { time: "09:30-10:00 AM", event: "Inauguration" },
        { time: "10:00-11:00 AM", event: "Special Address by the Guests" },
        { time: "11:00-11:15 AM", event: "Tea Break" },
        { time: "11:15-12:15 PM", event: "Address by the Guest of Honor - 1" },
        { time: "12:15-01:15 PM", event: "Address by the Guest of Honor - 2" },
        { time: "01:15-02:00 PM", event: "Lunch Break" },
        { time: "02:00-03:30 PM", event: "Paper Presentation" },
        { time: "03:30-04:00 PM", event: "Prize Distribution and Valedictory" },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 auto-rows-auto gap-4">

            {/* ── HERO CARD ─ (8 cols, 2 rows) ───────────── */}
            <LiquidGlassCard delay={0.1} className="md:col-span-8 md:row-span-2 min-h-[300px]">
                <div className="flex flex-col justify-between h-full">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        <span className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-300 text-[11px] font-bold tracking-[0.15em] uppercase px-4 py-2 rounded-full border border-blue-500/20">
                            <Rocket className="w-3.5 h-3.5" />
                            NATIONAL LEVEL STUDENT CONFERENCE
                        </span>
                    </motion.div>

                    <div className="my-auto py-6">
                        <h2 className="text-4xl sm:text-5xl md:text-[3.5rem] lg:text-[4rem] font-black text-white tracking-tighter leading-[1.1]">
                            Emerging Trends in
                            <br />
                            <span className="bg-gradient-to-r from-blue-400 via-blue-300 to-sky-300 bg-clip-text text-transparent">
                                Artificial Intelligence,
                                <br />
                                Data Science & Cybersecurity
                            </span>
                        </h2>
                    </div>

                    <p className="text-base md:text-lg text-slate-400 font-bold tracking-widest leading-relaxed max-w-lg">
                        NSC-ETAIDSC 2026
                    </p>
                </div>
            </LiquidGlassCard>

            {/* ── DATE CARD ─ (4 cols) ────────────────────── */}
            <LiquidGlassCard delay={0.2} className="md:col-span-4">
                <div className="flex flex-col gap-4 justify-center h-full">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
                        <CalendarDays className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h3 className="text-xl font-extrabold text-white tracking-tight">29th August 2026</h3>
                        <p className="text-sm text-slate-400 font-medium mt-1">Friday  ·  9:30 AM – 5:00 PM</p>
                    </div>
                </div>
            </LiquidGlassCard>

            {/* ── VENUE CARD ─ (4 cols) ───────────────────── */}
            <LiquidGlassCard delay={0.3} className="md:col-span-4">
                <div className="flex flex-col gap-4 justify-center h-full">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-extrabold text-white tracking-tight leading-tight">MITM Parihara (Library Seminar Hall)</h3>
                        <p className="text-sm text-slate-400 font-medium mt-1">MIT Mysore</p>
                    </div>
                </div>
            </LiquidGlassCard>

            {/* ── EVENT FLOW CARD ─ (8 cols) ──────────────────── */}
            <LiquidGlassCard delay={0.4} className="md:col-span-8">
                <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
                            <CalendarDays className="w-4.5 h-4.5 text-blue-400" />
                        </div>
                        <h3 className="text-lg font-extrabold text-white tracking-tight">Event Flow</h3>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">Schedule</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {eventFlow.map((item, i) => (
                        <motion.li 
                            key={i}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + i * 0.04 }}
                            className="flex items-start gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.12] transition-all duration-300 cursor-default group"
                        >
                            <span className="text-xs font-bold text-blue-400 shrink-0 mt-0.5 w-[100px]">{item.time}</span>
                            <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">{item.event}</span>
                        </motion.li>
                    ))}
                </ul>
            </LiquidGlassCard>

            {/* ── INFOSPHERE CLUB CARD ─ (2 cols) ─────────── */}
            <LiquidGlassCard delay={0.5} className="md:col-span-2">
                <div className="flex flex-col items-center justify-center text-center h-full gap-3 py-4">
                    <span className="text-[9px] font-bold text-slate-500 tracking-[0.2em] uppercase">Organized by</span>
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white/[0.08] border border-white/[0.1] flex items-center justify-center p-3 overflow-hidden">
                        <Image 
                            src="/logos/Infosphere logo.jpeg" 
                            alt="Infosphere" 
                            width={128}
                            height={128}
                            className="w-full h-full object-contain rounded-xl brightness-[1.3]" 
                        />
                    </div>
                    <h3 className="text-base md:text-lg font-extrabold text-white tracking-tight">Infosphere</h3>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">Tech Club</p>
                </div>
            </LiquidGlassCard>

            {/* ── ACTION CARD ─ (2 cols) ──────────────────── */}
            <LiquidGlassCard delay={0.55} accent className="md:col-span-2">
                <div className="flex flex-col items-center justify-center text-center h-full gap-5">
                    <span className="text-[9px] font-bold text-blue-200/60 tracking-[0.2em] uppercase">Next</span>
                    
                    <Link href="/guests" className="block pointer-events-auto">
                        <LiquidButton size="lg" className="text-white font-bold w-full">
                            <span className="flex items-center justify-center gap-2">
                                Meet Our Guests
                                <ChevronRight className="w-4 h-4" />
                            </span>
                        </LiquidButton>
                    </Link>

                    <span className="text-[9px] font-bold text-blue-200/40 tracking-[0.2em] uppercase">Dashboard</span>
                </div>
            </LiquidGlassCard>
        </div>
    );
};
