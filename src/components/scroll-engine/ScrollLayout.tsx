"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, PanInfo, AnimatePresence } from "framer-motion";
import { features } from "@/lib/features";
import { cn } from "@/lib/utils";
import { ScrollCards } from "./ScrollCards";
import { CircularVisuals } from "@/components/scroll-engine/CircularVisuals";
import { useTranslations } from "next-intl";

export function ScrollLayout() {
  const t = useTranslations('ScrollFeatures');
  const containerRef = useRef<HTMLDivElement>(null);

  
  // visualIndex can go negative or beyond length to support infinite scrolling logic
  const [visualIndex, setVisualIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Derive the actual 0..N index for data lookup
  const activeIndex = ((visualIndex % features.length) + features.length) % features.length;
  
  // Resume timer ref
  const resumeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleInteraction = () => {
    setIsPaused(true);
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
        setIsPaused(false);
    }, 5000); // Resume after 5 seconds of inactivity
  };

  const nextFeature = () => setVisualIndex(prev => prev + 1);
  const prevFeature = () => setVisualIndex(prev => prev - 1);
  
  // Manual wrappers
  const manualNext = () => { handleInteraction(); nextFeature(); };
  const manualPrev = () => { handleInteraction(); prevFeature(); };
  const manualScrollTo = (index: number) => { 
      handleInteraction(); 
      scrollToFeature(index); 
  };

  const scrollToFeature = (targetIndex: number) => {
    const currentMod = activeIndex;
    let diff = targetIndex - currentMod;
    setVisualIndex(prev => prev + diff);
  };
  

  const onDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    handleInteraction(); // Pause on drag end
    const threshold = 50;
    if (info.offset.x > threshold) prevFeature();
    else if (info.offset.x < -threshold) nextFeature();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "ArrowRight") manualNext();
        if (e.key === "ArrowLeft") manualPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    let lastSwipeTime = 0;
    const COOLDOWN = 1000; 
    const handleWheel = (e: WheelEvent) => {
       const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
       if (isHorizontal) {
           const now = Date.now();
           if (now - lastSwipeTime < COOLDOWN) return;
           // Wheel interactions also count as user activity
           if (e.deltaX > 20) { handleInteraction(); nextFeature(); lastSwipeTime = now; }
           else if (e.deltaX < -20) { handleInteraction(); prevFeature(); lastSwipeTime = now; }
       }
    };
    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => { setVisualIndex(prev => prev + 1); }, 4000); 
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section 
        id="scroll-layout"
        className="relative min-h-screen md:min-h-[110vh] bg-savore-green flex flex-col overflow-x-hidden" 
        ref={containerRef}
    >
        {/* Internal Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/20 via-transparent to-neutral-950/20 pointer-events-none z-10" />



        {/* Swipe Area Wrapper */}
        <motion.div 
            className="w-full h-full flex touch-pan-y"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.05}
            onDragEnd={onDragEnd}
            onDragStart={() => handleInteraction()} // Pause immediately on drag start
            onTouchStart={() => handleInteraction()} // Pause on touch
        >
            {/* Left: Content Cards */}
            <div className="w-full md:w-1/2 h-full flex flex-col items-center justify-center p-8 md:p-16 z-20 relative pointer-events-none">
            
            {/* Header: Integrated into flow */}
            <div className="mb-16 md:mb-24 w-full flex flex-col items-start pointer-events-auto pl-4 md:pl-0">
                <motion.h2 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase"
                >
                    {t('title_1')}
                </motion.h2>
                <div className="flex items-center gap-4">
                    <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: 60 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="h-[2px] bg-savore-gold hidden md:block"
                    />
                    <motion.p 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="text-3xl md:text-5xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-savore-gold via-white/90 to-white/50"
                    >
                       {t('title_2')}
                    </motion.p>
                </div>
            </div>
            
            <div className="pointer-events-auto w-full max-w-lg">
                <ScrollCards 
                    features={features} 
                    activeIndex={activeIndex} 
                />
            </div>

            {/* Navigation Controls */}
            <div className="flex gap-4 mt-8 md:mt-12 backdrop-blur-md bg-black/20 p-2 rounded-full border border-white/5 pointer-events-auto">
                <button 
                    onClick={manualPrev}
                    className="w-12 h-12 rounded-full flex items-center justify-center border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all"
                >
                    &larr;
                </button>
                <div className="flex items-center gap-1">
                    {features.map((_, i) => (
                        <div 
                            key={i} 
                            className={cn(
                                "w-2 h-2 rounded-full transition-all duration-300 cursor-pointer", 
                                i === activeIndex ? "bg-savore-gold w-4" : "bg-white/20 hover:bg-white/50"
                            )} 
                            onClick={() => manualScrollTo(i)}
                        />
                    ))}
                </div>
                <button 
                    onClick={manualNext}
                    className="w-12 h-12 rounded-full flex items-center justify-center border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all"
                >
                    &rarr;
                </button>
            </div>
            </div>

            {/* Right: Circular Visuals */}
            <div className="hidden md:flex w-1/2 h-full items-center justify-center bg-savore-green/50 backdrop-blur-sm z-10 relative pointer-events-auto pt-32 md:pt-48">
                <div className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent pointer-events-none" />
                
                <div className="cursor-grab active:cursor-grabbing">
                     {/* Pass visualIndex to drive continuous rotation */}
                     <CircularVisuals 
                        features={features} 
                        activeIndex={activeIndex} 
                        visualIndex={visualIndex}
                        onFeatureSelect={manualScrollTo} 
                     />
                </div>
            </div>
        </motion.div>
    </section>
  );
}
