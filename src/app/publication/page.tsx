"use client";
import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, BookOpenCheck, Info, Calendar, LockOpen, Globe, Fingerprint } from 'lucide-react';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PublicationPage() {
  return (
    <main className="relative min-h-screen bg-[#07070d] pb-24">
      {/* Background Building image */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.2]" style={{ backgroundImage: 'url("/gallery/clg img.png")' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070d]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 to-transparent mix-blend-multiply" />
      </div>

      {/* Header / Nav */}
      <div className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 pointer-events-none flex justify-between items-start">
        <div className="flex gap-4">
          <Link href="/" className="pointer-events-auto">
            <LiquidButton size="default" className="text-white">
              <span className="flex items-center gap-2 text-sm font-semibold text-blue-300">
                <ChevronLeft className="w-4 h-4" />
                Back to Dashboard
              </span>
            </LiquidButton>
          </Link>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-8 pt-32 md:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <div className="w-20 h-20 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6">
            <BookOpenCheck className="w-10 h-10 text-blue-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
            Publication <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">Opportunities</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Main Statement & Logo */}
          <LiquidGlassCard delay={0.1} className="md:col-span-12 p-8 md:p-12 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10">
              <div className="flex-1 text-center md:text-left">
                <p className="text-xl md:text-3xl text-white font-bold leading-relaxed tracking-tight">
                  Selected high-quality papers presented at NSC-ETAIDSC 2026 may be considered for publication in the <span className="text-blue-300">International Journal on Recent and Innovation Trends in Computing and Communication (IJRITCC)</span>, subject to the journal's review process and editorial policies.
                </p>
              </div>
              <div className="w-48 h-48 md:w-64 md:h-64 shrink-0 bg-white/[0.05] border border-white/[0.1] rounded-2xl p-6 flex items-center justify-center backdrop-blur-md">
                <Image
                  src="/logos/ijritcc.png"
                  alt="IJRITCC Logo"
                  width={256}
                  height={256}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
            {/* Background glowing effect */}
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          </LiquidGlassCard>

          {/* About the Journal */}
          <LiquidGlassCard delay={0.2} className="md:col-span-7 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center shrink-0">
                <Info className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">About the Journal</h2>
            </div>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed text-justify">
              The "International Journal on Recent and Innovation Trends in Computing and Communication" (IJRITCC) is an open-access, peer-reviewed international forum for scientists and engineers. It publishes high-quality original research focusing on theories, methods, and applications in computer science, networks, and communication engineering.
            </p>
          </LiquidGlassCard>

          {/* Key Details */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <LiquidGlassCard delay={0.3} className="p-6 flex-1 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
                <Fingerprint className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">ISSN</p>
                <p className="text-lg text-white font-bold tracking-wide">2321-8169 (Online)</p>
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard delay={0.4} className="p-6 flex-1 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Frequency</p>
                <p className="text-lg text-white font-bold tracking-wide">Monthly</p>
              </div>
            </LiquidGlassCard>

            <LiquidGlassCard delay={0.5} className="p-6 flex-1 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center shrink-0">
                <LockOpen className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Access</p>
                <p className="text-lg text-white font-bold tracking-wide">Open Access & Peer-Reviewed</p>
              </div>
            </LiquidGlassCard>
          </div>

          {/* Indexing & Visibility */}
          <LiquidGlassCard delay={0.6} className="md:col-span-12 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-cyan-400" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Indexing & Visibility</h2>
            </div>
            <p className="text-slate-300 mb-8 font-medium">
              The journal ensures a wide indexing policy to make published papers highly visible to the scientific community. It is currently indexed in:
            </p>
            <div className="flex flex-wrap gap-4">
              {['Scopus', 'Google Scholar', 'BASE', 'Dimensions'].map((index, i) => (
                <div key={i} className="px-6 py-3 bg-white/[0.03] border border-white/[0.1] rounded-xl text-white font-bold flex items-center gap-3 hover:bg-white/[0.08] transition-colors cursor-default">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  {index}
                </div>
              ))}
            </div>
          </LiquidGlassCard>

        </div>

        {/* BOTTOM NAVIGATION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex justify-center mt-16"
        >
          <Link href="/abstracts" className="pointer-events-auto">
            <LiquidButton size="lg" className="text-white">
              <span className="flex items-center gap-2 font-bold px-6 py-2 text-lg">
                View Student Papers
                <ChevronRight className="w-6 h-6" />
              </span>
            </LiquidButton>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
