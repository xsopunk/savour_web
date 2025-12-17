"use client";

import React from "react";
import { motion } from "framer-motion";
import { HeroDashboard } from "@/components/hero/HeroDashboard";
import { useTranslations } from "next-intl";

export function PlatformShowcase() {
  const t = useTranslations('PlatformShowcase');

  return (
    <section className="relative py-32 bg-transparent overflow-hidden">
      {/* Background handled by Wrapper */}
      
      <div className="container px-4 md:px-6 relative z-20">
        <div className="flex flex-col items-center text-center mb-16">
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
           >
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
                 {t('title')}
              </h2>
              <p className="max-w-2xl text-lg text-white/60 mx-auto leading-relaxed">
                 {t('subtitle')}
              </p>
           </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative w-full max-w-6xl mx-auto flex justify-center aspect-[16/10] md:aspect-[21/9] perspective-1000"
        >
             <div className="w-full h-full transform transition-all duration-700 hover:scale-[1.01] hover:-translate-y-1">
                <HeroDashboard />
             </div>
             
             {/* Glow behind the dashboard */}
             <div className="absolute -inset-4 bg-savore-gold/5 blur-3xl -z-10 rounded-[50%]" />
        </motion.div>
      </div>
    </section>
  );
}
