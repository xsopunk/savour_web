"use client";

import React, { useState } from "react";
import NextImage from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { Button } from "@/components/ui/Button";
import { Sparkles, TrendingUp, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { StandardAnalyticsDashboard } from "@/components/dashboard/StandardAnalyticsDashboard";
import { AINeuralFeed } from "@/components/dashboard/AINeuralFeed";
import { useTranslations } from "next-intl";

const DATA_REACTIVE = [
  { p: 4000 }, { p: 3000 }, { p: 2000 }, { p: 2780 }, { p: 1890 }, { p: 2390 }, { p: 3490 }
];

const DATA_PREDICTIVE = [
  { p: 4000 }, { p: 3000 }, { p: 2000 }, { p: 2780 }, { p: 1890 }, { p: 2390 }, { p: 3490 },
  { p: 4500, type: "forecast" }, { p: 5800, type: "forecast" }, { p: 4200, type: "forecast" }
];

export function AIForecastingDemo() {
  const t = useTranslations('AIForecasting');
  const [activeTab, setActiveTab] = useState<"reactive" | "predictive">("reactive");

  return (
    <section className="relative py-32 bg-neutral-950 overflow-hidden">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
            <NextImage 
              src="/visuals/back_ground.png"
              alt="Background"
              fill
              className="object-cover opacity-40"
              quality={100}
            />
            {/* Gradient Overlay for Fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-transparent" />
            <div className="absolute inset-0 bg-neutral-950/20 backdrop-blur-[2px]" />
        </div>
        
        <div className="container relative z-10 px-4 md:px-6">
            
            <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
                <div className="md:w-1/2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-savore-gold/10 text-savore-gold text-xs font-bold uppercase tracking-widest mb-6 border border-savore-gold/20">
                        <Sparkles size={14} />
                        <span>{t('badge')}</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                        {t('title_1')} <br />
                        <span className="text-savore-gold">{t('title_2')}</span>
                    </h2>
                    <p className="text-lg text-white/60 leading-relaxed">
                        {t('subtitle')}
                    </p>
                </div>
            </div>

            {/* The Visual Demo Block */}
            <div className="relative w-full h-auto min-h-[600px] md:min-h-0 md:aspect-[21/9] bg-white/5 rounded-3xl border border-white/10 overflow-hidden flex flex-col md:flex-row">
                
                {/* Visualizer */}
                <div className="flex-1 p-4 md:p-6 relative flex flex-col justify-center">
                    
                    {/* Controls */}
                    <div className="flex flex-wrap gap-2 mb-6 relative z-20">
                        <button 
                          onClick={() => setActiveTab("reactive")}
                          className={cn(
                              "flex-1 md:flex-none px-4 py-2.5 rounded-lg text-sm md:text-base font-medium transition-all whitespace-nowrap",
                              activeTab === "reactive" ? "bg-white text-neutral-900 shadow-lg shadow-white/20 font-bold" : "text-white/40 hover:text-white"
                          )}
                        >
                            {t('tab_standard')}
                        </button>
                        <button 
                          onClick={() => setActiveTab("predictive")}
                          className={cn(
                              "flex-1 md:flex-none px-4 py-2.5 rounded-lg text-sm md:text-base font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap",
                              activeTab === "predictive" ? "bg-savore-electric text-neutral-900 shadow-lg shadow-savore-electric/20 font-bold" : "text-white/40 hover:text-white"
                          )}
                        >
                            <Sparkles size={16} />
                            {t('tab_ai')}
                        </button>
                    </div>

                    {/* Chart Playground */}
                     <div className="flex-1 w-full min-h-[350px]" key={activeTab}>
                         {activeTab === "reactive" ? (
                            <div className="w-full h-full rounded-xl overflow-hidden shadow-2xl border border-white/10">
                                <StandardAnalyticsDashboard />
                            </div>
                         ) : (
                            <div className="w-full h-full rounded-xl overflow-hidden border border-savore-electric/30 shadow-[0_0_50px_-20px_rgba(0,240,255,0.2)] bg-neutral-900 backdrop-blur-sm">
                                <AINeuralFeed />
                            </div>
                         )}
                    </div>


                </div>

            </div>

        </div>
    </section>
  );
}
