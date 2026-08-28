"use client";

import { useRef } from 'react';
import { useScroll, motion } from 'framer-motion';
import { StackingCard } from '@/components/ui/stacking-card';
import { LiquidButton } from '@/components/ui/liquid-glass-button';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

import { ReactLenis } from '@studio-freight/react-lenis';

const guestData = [
  { 
    title: "Shruthi Sudhanava - Chief Guest", 
    description: "Executive Director & Chief People Officer, Excelsoft Technologies\n\nA seasoned leader currently serving as Whole-Time Director and Chief People Officer. Responsibilities span people strategy, organizational capability, corporate communications, and CSR. Focuses on building future-ready teams, strengthening leadership pipelines, and aligning people initiatives with sustainable business growth.", 
    link: "/guests/shruthi.png", 
    color: "rgba(10, 15, 30, 0.9)" 
  },
  { 
    title: "Radhika KR - Guest of Honor", 
    description: "Technical Educator & Corporate Trainer, Infosys, Mysore\n\n14+ years of experience in software engineering, enterprise application development, DevOps, Agile delivery, and corporate training. Currently a Specialist at Infosys with expertise in Java, Python, FastAPI, and Scrum. Focuses on designing scalable solutions, enabling Agile transformation, and building high-performing teams.", 
    link: "/guests/radhika.png", 
    color: "rgba(15, 20, 35, 0.9)" 
  },
  { 
    title: "Dr. Avinash Gowda - Guest of Honor", 
    description: "Technology & Business Advisor, Independent Director, Centurion Robotics\n\nSenior technology executive with 20+ years of experience in ADAS, UAVs, AI, and computer vision. Leads Technology - Innovation & ADAS at Gensol Electric Vehicles. A patent holder and published researcher blending technology leadership, business strategy, and sustainability-focused innovation.", 
    link: "/guests/avinash.jpeg", 
    color: "rgba(20, 15, 30, 0.9)" 
  },
  { 
    title: "Dr. Murali S", 
    description: "Principal, MIT Mysore\n\nFostering innovation, academic rigor, and empowering the next generation of engineering professionals.", 
    link: "/guests/murali.jpeg", 
    color: "rgba(15, 25, 35, 0.9)" 
  },
  { 
    title: "Dr. Naresh Kumar B G", 
    description: "President, MET\n\nDriving the overarching vision for technological excellence and institutional growth.", 
    link: "/guests/naresh.jpeg", 
    color: "rgba(25, 15, 25, 0.9)" 
  },
  { 
    title: "Dr. Sharath Kumar Y H", 
    description: "Head of Department, Information Science & Engineering, MIT Mysore\n\nA distinguished academician with a strong research background in Data Science, Machine Learning, and Network Security. His leadership has driven curriculum modernization, industry collaborations, and student-centric initiatives at the department.", 
    link: "/guests/Sharath.png", 
    color: "rgba(15, 20, 35, 0.9)" 
  }
];

export default function GuestsPage() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <ReactLenis root>
      <main ref={container} className="relative min-h-screen bg-[#07070d]">
        
        {/* Background Building image — fixed, static, no scroll interference */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div 
            className="absolute inset-0 opacity-[0.2]"
            style={{ 
              backgroundImage: 'url("/gallery/clg img.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              backgroundAttachment: 'fixed'
            }} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070d] via-[#07070d]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07070d]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 to-transparent mix-blend-multiply" />
        </div>

        {/* Header / Nav — fixed */}
        <div className="fixed top-0 left-0 w-full z-50 p-4 md:p-10 pointer-events-none flex flex-col md:flex-row justify-between items-start md:items-start gap-4">
          <div className="flex gap-4">
            <Link href="/" className="pointer-events-auto">
              <LiquidButton size="default" className="text-white">
                <span className="flex items-center gap-2 text-xs md:text-sm font-semibold text-blue-300">
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden md:inline">Go to Dashboard</span>
                  <span className="md:hidden">Dashboard</span>
                </span>
              </LiquidButton>
            </Link>
          </div>
          
          <Link href="/conference" className="pointer-events-auto self-end md:self-auto">
            <LiquidButton size="default" className="text-white">
              <span className="flex items-center gap-2 text-xs md:text-sm font-semibold">
                <span className="hidden md:inline">Next: Conference Details</span>
                <span className="md:hidden">Next: Conference</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
              </span>
            </LiquidButton>
          </Link>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-32 md:py-48">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-32 text-center"
          >
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
              Honorable <span className="bg-gradient-to-r from-blue-400 to-sky-300 bg-clip-text text-transparent">Guests</span>
            </h1>
            <p className="text-slate-400 font-medium max-w-xl mx-auto">
              The visionaries and leaders guiding NSC-ETAIDSC 2026.
            </p>
          </motion.div>

          <div className="w-full relative mt-20">
            {guestData.map((project, i) => {
              const targetScale = 1 - ((guestData.length - i) * 0.03);
              return (
                <StackingCard
                  key={`p_${i}`}
                  i={i}
                  {...project}
                  src={project.link}
                  progress={scrollYProgress}
                  range={[i * .25, 1]}
                  targetScale={targetScale}
                />
              );
            })}
          </div>
          
          <div className="min-h-[50vh] w-full flex flex-col items-center justify-center gap-6 pb-20">
            <p className="text-slate-500 font-bold tracking-[0.2em] uppercase text-sm">End of Guests</p>
            <Link href="/conference" className="pointer-events-auto">
              <LiquidButton size="lg" className="text-white">
                <span className="flex items-center gap-2 font-bold">
                  Explore Conference Details
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </span>
              </LiquidButton>
            </Link>
          </div>
        </div>
      </main>
    </ReactLenis>
  );
}
