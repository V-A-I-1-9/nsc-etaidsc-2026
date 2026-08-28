"use client";
import React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Building2, Target, Eye, BookOpen, GraduationCap, Users, LayoutList } from 'lucide-react';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card';
import { motion } from 'framer-motion';

export default function ConferencePage() {
  const tracks = [
    "Artificial Intelligence & Intelligent Systems",
    "Machine Learning & Deep Learning",
    "Data Science & Big Data Analytics",
    "Cyber Security & Ethical Hacking",
    "Blockchain & Information Security",
    "Cloud Computing & Secure Architecture",
    "Internet of Things (IoT) & Smart Systems",
    "Natural Language Processing (NLP)",
    "Computer Vision & Image Processing",
    "Cyber Law, Privacy & Governance"
  ];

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
        <Link href="/guests" className="pointer-events-auto">
          <LiquidButton size="default" className="text-white">
            <span className="flex items-center gap-2 text-sm font-semibold text-blue-300">
              <ChevronLeft className="w-4 h-4" />
              Previous: Guests
            </span>
          </LiquidButton>
        </Link>
        <Link href="/publication" className="pointer-events-auto">
          <LiquidButton size="default" className="text-white">
            <span className="flex items-center gap-2 text-sm font-semibold">
              Next: Publication
              <ChevronRight className="w-4 h-4" />
            </span>
          </LiquidButton>
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pt-32 md:pt-48">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 text-center"
        >
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
            Conference <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">Details</span>
          </h1>
          <p className="text-slate-400 font-medium max-w-2xl mx-auto">
            Discover the vision, mission, and focus of NSC-ETAIDSC 2026.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-20">
          
          {/* ABOUT THE CONFERENCE */}
          <LiquidGlassCard delay={0.1} className="md:col-span-12 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">About the Conference</h2>
            </div>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed text-justify">
              The National Student Conference on Emerging Trends in Information Science and Engineering - 2026 (NSC-ETAIDSC 2026) provides a platform for students to showcase their innovative project work, research ideas, and technological solutions. The conference encourages students to develop their projects into technical research papers and enhance their skills in research, technical writing, problem-solving, and paper presentation. The conference focuses on emerging areas such as Artificial Intelligence, Machine Learning, Data Science, IoT, Cybersecurity, Cloud Computing, Blockchain, NLP, Computer Vision, and Software Engineering. NSC-ETAIDSC 2026 aims to promote innovation, research culture, and professional development among students.
            </p>
          </LiquidGlassCard>

          {/* OBJECTIVES */}
          <LiquidGlassCard delay={0.2} className="md:col-span-6 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-indigo-400" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Objectives</h2>
            </div>
            <ol className="text-sm md:text-base text-slate-300 leading-relaxed space-y-3 list-decimal list-inside">
              <li>To provide a platform for students to present innovative project ideas and research outcomes.</li>
              <li>To encourage students to develop their final-year projects into quality technical research papers.</li>
              <li>To enhance students' skills in technical writing, research methodology, and paper presentation.</li>
              <li>To promote innovation, creativity, critical thinking, and problem-solving using emerging technologies.</li>
              <li>To foster a research-oriented culture and motivate students towards higher studies, publications, and professional careers.</li>
            </ol>
          </LiquidGlassCard>

          {/* CONFERENCE TRACKS */}
          <LiquidGlassCard delay={0.3} className="md:col-span-6 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-500/20 flex items-center justify-center shrink-0">
                <LayoutList className="w-5 h-5 text-teal-400" />
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Conference Tracks</h2>
            </div>
            <ul className="grid grid-cols-1 gap-3">
              {tracks.map((track, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-300 p-3 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <span className="text-blue-400 font-bold">{i + 1}.</span>
                  {track}
                </li>
              ))}
            </ul>
          </LiquidGlassCard>

        </div>

        {/* BOTTOM NAVIGATION */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex justify-center mt-10"
        >
          <Link href="/publication" className="pointer-events-auto">
            <LiquidButton size="lg" className="text-white">
              <span className="flex items-center gap-2 font-bold px-4">
                View Publication Details
                <ChevronRight className="w-5 h-5" />
              </span>
            </LiquidButton>
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
