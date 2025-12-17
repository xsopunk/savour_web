"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { MapPin, Globe, CheckCircle2, Zap, Server } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

const LOCATIONS = [
  { id: 1, x: 80, y: 50, name: "Dubai" },      // Right
  { id: 2, x: 20, y: 50, name: "Riyadh" },     // Left
  { id: 3, x: 65, y: 25, name: "Doha" },       // Top Right
  { id: 4, x: 35, y: 80, name: "Jeddah" },     // Bottom Left
  { id: 5, x: 35, y: 25, name: "Kuwait City" },// Top Left
  { id: 6, x: 75, y: 75, name: "Abu Dhabi" },  // Bottom Right
];

export function CommandCenterSection() {
  const t = useTranslations('CommandCenter');
  const [isPushing, setIsPushing] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handlePushUpdate = () => {
    setIsPushing(true);
    setCompleted(false);
    
    // Simulate push delay
    setTimeout(() => {
      setIsPushing(false);
      setCompleted(true);
      setTimeout(() => setCompleted(false), 2000);
    }, 1500);
  };

  return (
    <section className="relative py-32 bg-savore-green overflow-hidden">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-savore-green/50 to-neutral-950 pointer-events-none" />

      <div className="container relative z-10 px-4 md:px-6">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
           >
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white font-medium text-xs uppercase tracking-widest mb-6">
                <Globe size={14} />
                <span>{t('badge')}</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              {t('title_1')} <br />
              <span className="text-white/40">{t('title_2')}</span>
            </h2>
            
            <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-xl">
              {t('subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="default" 
                size="lg" 
                onClick={handlePushUpdate}
                disabled={isPushing}
                className="bg-white text-savore-green hover:bg-neutral-200 min-w-[200px] h-14 text-lg font-semibold shadow-2xl shadow-white/10"
              >
                 {isPushing ? (
                   <span className="flex items-center gap-2">
                     <Zap className="animate-bounce w-5 h-5" /> {t('syncing')}
                   </span>
                 ) : completed ? (
                    <span className="flex items-center gap-2 text-green-700">
                     <CheckCircle2 className="w-5 h-5" /> {t('done')}
                   </span>
                 ) : (
                   t('push_button')
                 )}
              </Button>
            </div>
            
            {/* Metric Badge */}
            <div className="mt-8 flex items-center gap-4 text-white/40 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span>{t('system_operational')}</span>
                </div>
                <div>•</div>
                <div>{t('latency')}</div>
            </div>

          </motion.div>

          {/* Interactive Visual (The "Node Map") */}
          <div className="relative h-[600px] w-full bg-[#050A08] rounded-3xl border border-white/5 shadow-2xl p-8 overflow-hidden group perspective-1000">
             
             {/* Dynamic Grid Background */}
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />

             {/* Center HQ - Floating Hologram */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center">
                 <div className="relative w-24 h-24 rounded-full bg-black/80 border border-savore-gold/30 flex items-center justify-center shadow-[0_0_60px_rgba(255,215,0,0.15)] z-20 backdrop-blur-xl group-hover:scale-105 transition-transform duration-500">
                    <Server className="w-10 h-10 text-savore-gold" />
                    {/* Rotating Rings */}
                    <div className="absolute inset-0 rounded-full border border-savore-gold/20 border-t-transparent animate-spin [animation-duration:3s]" />
                    <div className="absolute -inset-2 rounded-full border border-dashed border-white/10 animate-spin-reverse [animation-duration:10s]" />
                 </div>
                 <div className="mt-6 px-4 py-1.5 rounded-full bg-savore-gold/10 text-savore-gold text-xs font-mono font-bold border border-savore-gold/20 backdrop-blur tracking-widest uppercase">
                    {t('hq_label')}
                 </div>
             </div>

             {/* Locations & Lines */}
             <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
                {LOCATIONS.map((loc) => (
                    <g key={loc.id}>
                       {/* Connection Line with Gradient */}
                       <line 
                         x1="50%" y1="50%" 
                         x2={`${loc.x}%`} y2={`${loc.y}%`} 
                         stroke="url(#gradient-line)" 
                         strokeWidth="1" 
                         className="opacity-20"
                        />
                       
                       {/* Data Packet (Animated Pulse) */}
                       {isPushing && (
                          <motion.circle 
                             r="3" 
                             fill="#FFD700"
                             filter="url(#glow)"
                             animate={{ 
                               cx: [`50%`, `${loc.x}%`],
                               cy: [`50%`, `${loc.y}%`],
                               opacity: [0, 1, 0]
                             }}
                             transition={{ duration: 1.2, ease: "circOut", delay: loc.id * 0.1 }}
                          />
                       )}
                    </g>
                ))}
                <defs>
                    <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
                        <stop offset="50%" stopColor="#FFD700" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
            </svg>

            {LOCATIONS.map((loc) => (
                <motion.div 
                  key={loc.id}
                  className="absolute z-20"
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: loc.id * 0.1 }}
                >
                    <div className="-translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/node cursor-pointer">
                        {/* Status Light */}
                        <div className={cn(
                            "w-3 h-3 rounded-full transition-all duration-500 shadow-[0_0_10px_currentColor]",
                            completed ? "bg-green-500 text-green-500 scale-125" : "bg-neutral-800 border border-white/20 text-white/20"
                        )} />
                        
                        {/* Location Card (Appears on Hover or Sync) */}
                        <div className={cn(
                            "mt-3 px-3 py-2 rounded-lg bg-neutral-900/90 border border-white/10 backdrop-blur-md flex flex-col items-center transition-all duration-300 min-w-[100px]",
                            completed ? "border-green-500/30 bg-green-950/30" : "group-hover/node:-translate-y-1"
                        )}>
                            <span className={cn("text-xs font-bold", completed ? "text-green-400" : "text-white")}>
                                {loc.name}
                            </span>
                            <span className="text-[10px] text-white/40 font-mono mt-0.5">
                                {completed ? "Synced" : "Online"}
                            </span>
                        </div>
                    </div>
                </motion.div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}
