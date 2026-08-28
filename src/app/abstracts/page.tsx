"use client";
import React, { useState, useEffect } from 'react';
import { AutoFitText } from '@/components/ui/auto-fit-text';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, X, Users, BookOpen, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card';

interface AbstractProject {
  id: string;
  teamNumber: string;
  title: string;
  guide: string;
  domain: string;
  abstractText: string;
  members: string[];
}

export default function AbstractsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [projects, setProjects] = useState<AbstractProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch('/api/abstracts');
        const data = await res.json();
        if (data.data) {
          setProjects(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const filteredAbstracts = projects.filter(abstract => 
    abstract.teamNumber.toLowerCase().includes(searchQuery.toLowerCase()) || 
    abstract.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedId) return;
      const currentIndex = projects.findIndex(a => a.id === selectedId);
      if (e.key === 'ArrowRight') {
        if (currentIndex < projects.length - 1) {
          setSelectedId(projects[currentIndex + 1].id);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          setSelectedId(projects[currentIndex - 1].id);
        }
      } else if (e.key === 'Escape') {
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, projects]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedId]);

  return (
    <main className="relative min-h-screen bg-[#07070d] selection:bg-blue-500/30 overflow-x-hidden font-sans">
        {/* Background Building image */}
        <div className="fixed inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.2]" style={{ backgroundImage: 'url("/gallery/clg img.png")' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#07070d]/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 to-transparent mix-blend-multiply" />
        </div>

        {/* Header / Nav */}
        <div className="relative z-50 w-full max-w-7xl mx-auto p-4 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-6">
            <div className="flex gap-4 self-start md:self-auto">
                <Link href="/" className="pointer-events-auto">
                    <LiquidButton size="default" className="text-white">
                        <span className="flex items-center gap-2 text-xs md:text-sm font-semibold text-blue-300">
                            <span className="hidden md:inline">Go to Dashboard</span>
                            <span className="md:hidden">Dashboard</span>
                        </span>
                    </LiquidButton>
                </Link>
                <Link href="/publication" className="pointer-events-auto">
                    <LiquidButton size="default" className="text-white">
                        <span className="flex items-center gap-2 text-xs md:text-sm font-semibold">
                            <ChevronLeft className="w-4 h-4" />
                            <span className="hidden md:inline">Back to Publication</span>
                            <span className="md:hidden">Back</span>
                        </span>
                    </LiquidButton>
                </Link>
            </div>
            
            {/* Search Bar */}
            <div className="w-full md:w-[400px] relative group mt-2 md:mt-0">
                <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-xl border border-white/[0.1] rounded-2xl shadow-lg transition-all duration-300 group-focus-within:border-blue-500/50 group-focus-within:bg-white/[0.06] group-focus-within:shadow-blue-500/20" />
                <div className="relative flex items-center px-4 py-3">
                    <Search className="w-5 h-5 text-slate-400 shrink-0" />
                    <input 
                        type="text" 
                        placeholder="Search abstracts..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-transparent border-none outline-none text-slate-200 placeholder:text-slate-500 font-medium ml-3"
                    />
                </div>
            </div>
        </div>

        {/* Main Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-10 pb-32 pt-10">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
                    Research <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">Abstracts</span>
                </h1>
                <p className="text-slate-400 font-medium text-sm md:text-base">Explore the innovative ideas presented by teams.</p>
            </div>

            {/* Grid */}
            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-32">
                    <div className="w-16 h-16 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin mb-6" />
                    <p className="text-blue-300 font-medium animate-pulse">Loading Conference Abstracts...</p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredAbstracts.map((abstract) => (
                            <motion.div 
                                layoutId={`card-${abstract.id}`} 
                                key={abstract.id}
                                onClick={() => setSelectedId(abstract.id)}
                                className="cursor-pointer group h-full"
                            >
                                <LiquidGlassCard className="h-full group-hover:border-blue-500/30 group-hover:shadow-lg group-hover:shadow-blue-900/20 transition-all duration-300 p-6 md:p-8">
                                    <motion.div layoutId={`badge-${abstract.id}`} className="mb-4">
                                        <span className="inline-block bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase">
                                            TEAM-{abstract.teamNumber}
                                        </span>
                                    </motion.div>
                                    <motion.h3 layoutId={`title-${abstract.id}`} className="text-lg md:text-xl font-bold text-white leading-snug mb-4">
                                        {abstract.title}
                                    </motion.h3>
                                    <div className="mt-auto flex flex-col gap-2">
                                        <div className="flex items-center gap-2 text-xs md:text-sm text-slate-400">
                                            <Users className="w-4 h-4 shrink-0" />
                                            <span className="truncate">{abstract.members.join(", ")}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs md:text-sm text-slate-400">
                                            <GraduationCap className="w-4 h-4 shrink-0" />
                                            <span className="truncate">{abstract.guide}</span>
                                        </div>
                                    </div>
                                </LiquidGlassCard>
                            </motion.div>
                        ))}
                    </div>

                    {!isLoading && filteredAbstracts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-slate-500 font-medium">No abstracts found matching your search.</p>
                        </div>
                    )}
                </>
            )}
        </div>

        {/* Expanded View Modal */}
        <AnimatePresence>
            {selectedId && (
                <>
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedId(null)}
                        className="fixed inset-0 bg-black/80 backdrop-blur-lg z-[100]"
                    />
                    
                    {projects.map(abstract => 
                        abstract.id === selectedId && (() => {
                            const currentIndex = projects.findIndex(a => a.id === selectedId);
                            const isFirst = currentIndex === 0;
                            const isLast = currentIndex === projects.length - 1;
                            return (
                            <div key="modal" className="fixed inset-0 z-[101] flex items-center justify-center p-3 md:p-6 pointer-events-none">
                                <motion.div 
                                    layoutId={`card-${abstract.id}`}
                                    className="w-[96vw] md:w-[92vw] max-w-7xl h-[92vh] md:h-[88vh] pointer-events-auto relative z-20 flex flex-col"
                                >
                                    <LiquidGlassCard className="!p-0 border-white/20 shadow-2xl shadow-blue-950/50 flex-1 flex flex-col overflow-hidden">
                                        <div className="p-4 md:p-6 lg:p-8 relative flex flex-col flex-1 overflow-hidden">

                                            {/* Top Bar: Badge + Title + Nav Controls */}
                                            <div className="flex items-start gap-3 mb-4 md:mb-5 shrink-0">
                                                {/* Badge + Title */}
                                                <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-start gap-2 md:gap-3">
                                                    <motion.div layoutId={`badge-${abstract.id}`} className="shrink-0 pt-0.5 md:pt-1">
                                                        <span className="inline-block bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[10px] md:text-xs font-bold px-3 py-1 md:px-4 md:py-1.5 rounded-full tracking-widest uppercase">
                                                            TEAM-{abstract.teamNumber}
                                                        </span>
                                                    </motion.div>
                                                    <motion.h2 layoutId={`title-${abstract.id}`} className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-black text-white leading-tight">
                                                        {abstract.title}
                                                    </motion.h2>
                                                </div>

                                                {/* Nav + Close controls */}
                                                <div className="flex items-center gap-1.5 shrink-0">
                                                    <button 
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (!isFirst) setSelectedId(projects[currentIndex - 1].id);
                                                        }}
                                                        className={`w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/15 transition-all ${isFirst ? 'opacity-20 cursor-not-allowed' : ''}`}
                                                        disabled={isFirst}
                                                    >
                                                        <ChevronLeft className="w-4 h-4" />
                                                    </button>
                                                    <span className="text-slate-500 text-xs font-mono px-1 hidden md:inline">{currentIndex + 1}/{projects.length}</span>
                                                    <button 
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            if (!isLast) setSelectedId(projects[currentIndex + 1].id);
                                                        }}
                                                        className={`w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/15 transition-all ${isLast ? 'opacity-20 cursor-not-allowed' : ''}`}
                                                        disabled={isLast}
                                                    >
                                                        <ChevronRight className="w-4 h-4" />
                                                    </button>
                                                    <div className="w-px h-5 bg-white/10 mx-1 hidden md:block"></div>
                                                    <button 
                                                        onClick={() => setSelectedId(null)}
                                                        className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                                                    >
                                                        <X className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Compact Metadata Row */}
                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-white/[0.03] border border-white/[0.08] px-4 py-2.5 rounded-lg backdrop-blur-md mb-4 md:mb-5 shrink-0">
                                                <div className="flex items-center gap-2">
                                                    <Users className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                                                    <span className="text-slate-300 text-xs md:text-sm font-medium">
                                                        {abstract.members.join(" · ")}
                                                    </span>
                                                </div>
                                                <div className="w-px h-3.5 bg-white/15 hidden md:block"></div>
                                                <div className="flex items-center gap-2">
                                                    <GraduationCap className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                                                    <span className="text-slate-300 text-xs md:text-sm font-medium">{abstract.guide}</span>
                                                </div>
                                                {abstract.domain && (
                                                    <>
                                                        <div className="w-px h-3.5 bg-white/15 hidden md:block"></div>
                                                        <div className="flex items-center gap-2">
                                                            <BookOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                                            <span className="text-slate-300 text-xs md:text-sm font-medium">{abstract.domain}</span>
                                                        </div>
                                                    </>
                                                )}
                                            </div>

                                            {/* Abstract Text — Dynamic Shrink-to-Fit */}
                                            <div className="flex-1 min-h-0 bg-black/20 border border-white/5 rounded-xl p-4 md:p-6 lg:p-8">
                                                <AutoFitText
                                                    text={abstract.abstractText || 'No abstract provided.'}
                                                    className="text-slate-300 font-medium"
                                                    minFontSize={13}
                                                    maxFontSize={22}
                                                    style={{
                                                        textJustify: 'inter-word',
                                                        textAlign: 'justify'
                                                    }}
                                                />
                                            </div>

                                        </div>
                                    </LiquidGlassCard>
                                </motion.div>
                            </div>
                            );
                        })()
                    )}
                </>
            )}
        </AnimatePresence>
    </main>
  );
}
