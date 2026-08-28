"use client";

import { CyberneticBentoGrid } from "@/components/ui/cybernetic-bento-grid";
import { TextRotate } from "@/components/ui/text-rotate";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Home() {
  return (
    <main className="w-screen min-h-screen relative bg-[#07070d] flex flex-col font-sans overflow-x-hidden">
      
      {/* ═══ Background: College Building ═══════════════ */}
      {/* Visible but moody — the glass cards will refract this */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* The actual building image — clearly visible */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.35]"
          style={{ backgroundImage: 'url("/gallery/clg img.png")' }}
        />
        {/* Bottom fade to base color */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/40 to-transparent" />
        {/* Top vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070d]/30 to-transparent" />
        {/* Subtle blue tint from building accent colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 to-transparent mix-blend-multiply" />
      </div>

      {/* ═══ Top Header ════════════════════════════════ */}
      <motion.header 
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full flex justify-between items-center px-6 md:px-10 py-4 relative z-50 shrink-0"
      >
        {/* Left: Institution */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/[0.08] backdrop-blur-xl p-3 rounded-2xl border border-white/[0.08] shrink-0">
              <Image 
                src="/logos/mit logo.png" 
                alt="MIT Mysore" 
                width={200}
                height={64}
                priority
                style={{ width: 'auto' }}
                className="h-12 md:h-16 object-contain" 
              />
            </div>
            <div className="bg-white/[0.08] backdrop-blur-xl p-3 rounded-2xl border border-white/[0.08] shrink-0">
              <Image 
                src="/logos/ISE logo.png" 
                alt="ISE Department" 
                width={200}
                height={64}
                priority
                style={{ width: 'auto' }}
                className="h-12 md:h-16 object-contain" 
              />
            </div>
          </div>
          <div className="hidden sm:flex flex-col">
            <h1 className="text-lg md:text-xl font-extrabold text-white tracking-tight leading-tight">
              Maharaja Institute of Technology
            </h1>
            <p className="text-xs md:text-sm font-bold text-slate-400 tracking-[0.1em] uppercase mt-1">
              Department of Information Science & Engineering
            </p>
          </div>
        </div>

        {/* Right side left intentionally clean — Infosphere moved to grid */}
      </motion.header>

      {/* ═══ Track Ticker ════════════════════════════════ */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="w-full flex justify-center items-center py-2 relative z-20 overflow-hidden"
      >
        <div className="flex items-center gap-4 text-slate-500">
          <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-slate-700" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Exploring</span>
          <TextRotate 
            texts={["Artificial Intelligence", "Data Science", "Cybersecurity", "Machine Learning", "IoT & Smart Systems", "Blockchain"]}
            mainClassName="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-400 min-w-[160px]"
            staggerDuration={0.02}
            rotationInterval={2500}
            splitBy="characters"
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
          />
          <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-slate-700" />
        </div>
      </motion.div>

      {/* ═══ Main Grid ═══════════════════════════════════ */}
      <div className="flex-1 w-full relative z-10 flex items-start justify-center overflow-y-auto hide-scrollbar px-4 md:px-8 pb-4">
        <div className="w-full max-w-7xl my-auto">
          <CyberneticBentoGrid />
        </div>
      </div>

      {/* ═══ Footer ══════════════════════════════════════ */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="w-full flex justify-center items-center py-3 relative z-20"
      >
        <p className="text-[10px] font-medium text-slate-600 tracking-[0.15em] uppercase">
          MIT Mysore  ·  Dept of ISE  ·  29 Aug 2026
        </p>
      </motion.footer>
    </main>
  );
}
