"use client";
import React, { useRef } from 'react';
import { useTransform, motion, useScroll, MotionValue } from 'motion/react';
import Image from 'next/image';

interface StackingCardProps {
  i: number;
  title: string;
  description: string;
  src: string;
  link?: string;
  color?: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

export const StackingCard = ({
  i,
  title,
  description,
  src,
  link,
  color,
  progress,
  range,
  targetScale
}: StackingCardProps) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  // Original zoom-in animation on the image
  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0"
    >
      <motion.div
        style={{
          scale,
          top: `calc(-5vh + ${i * 25}px)`,
        }}
        className="flex flex-col relative h-[550px] md:h-[500px] w-[90%] md:w-[70%] max-w-4xl rounded-2xl p-6 md:p-10 origin-top overflow-hidden"
      >
        {/* Dark frosted-glass background with dynamic color */}
        <div 
          className="absolute inset-0 rounded-2xl backdrop-blur-xl" 
          style={{ backgroundColor: color || 'rgba(12, 12, 24, 0.9)' }}
        />
        <div 
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: `
              0 0 8px rgba(0,0,0,0.3),
              0 8px 32px rgba(0,0,0,0.4),
              inset 1px 1px 0px rgba(255,255,255,0.06),
              inset -1px -1px 0px rgba(255,255,255,0.04)
            `
          }}
        />

        {/* Card content — on top of opaque bg */}
        <h2 className="relative z-10 text-xl md:text-2xl text-center font-semibold text-white">{title}</h2>
        
        <div className="relative z-10 flex flex-col md:flex-row h-full mt-5 gap-6 md:gap-10">
          {/* Left: Description */}
          <div className="w-full md:w-[40%] relative md:top-[10%]">
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed whitespace-pre-line line-clamp-[8] md:line-clamp-none">{description}</p>
          </div>

          {/* Right: Image with zoom animation */}
          <div className="relative w-full md:w-[60%] h-[200px] md:h-full rounded-lg overflow-hidden flex-shrink-0">
            <motion.div
              className="relative w-full h-full"
              style={{ scale: imageScale }}
            >
              <Image 
                src={src} 
                alt={title} 
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                priority={i === 0}
                className="absolute inset-0 object-cover md:object-cover object-top" 
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
