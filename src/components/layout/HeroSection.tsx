"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { IntegrationsMarquee } from "@/components/features/IntegrationsMarquee";
import { useTranslations } from "next-intl";

export function HeroSection() {
  const t = useTranslations('Hero');

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-transparent pt-32 md:pt-40 px-4 md:px-0">
      {/* Background Effects Removed - Handled by Wrapper */}

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
        


        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="max-w-4xl text-5xl md:text-7xl font-bold tracking-tight text-white mb-6"
        >
          {t('title_1')} <br className="hidden md:block" /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/60">
            {t('title_highlight')}
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="max-w-2xl text-lg md:text-xl text-white/80 mb-10 leading-relaxed font-medium"
        >
          {t('subtitle')}
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6 mb-10"
        >
          {/* Primary Magnetic Button */}
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255, 215, 0, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="group relative h-12 min-w-[180px] rounded-xl bg-savore-gold px-8 font-semibold text-savore-green transition-all duration-300 hover:bg-[#EBC700] overflow-hidden shadow-none"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {t('cta_primary')}
              <svg 
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
            {/* Sheet/Glow Effect on Hover (Internal) */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </motion.button>

          {/* Secondary Glass Button */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a 
              href="#scroll-layout"
              className="group flex h-12 min-w-[180px] items-center justify-center rounded-xl border border-white/20 bg-white/5 px-8 font-medium text-white backdrop-blur-sm transition-all hover:bg-white hover:text-savore-green hover:border-transparent"
            >
              <span className="flex items-center justify-center gap-2">
                 {t('cta_secondary')}
              </span>
            </a>
          </motion.div>
        </motion.div>

        {/* AI Badge (Moved Below CTAs) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/40 border border-white/20 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-savore-electric opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-savore-electric"></span>
          </span>
          <span className="text-xs font-medium text-white/90 tracking-widest uppercase shadow-black drop-shadow-md">
            {t('ai_badge')}
          </span>
        </motion.div>

        {/* Trusted By Strip */}
        {/* Trusted By Strip */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 flex flex-col items-center gap-4 w-full max-w-4xl mx-auto overflow-hidden px-4 md:px-0"
        >
            <p className="text-white/60 text-xs font-semibold uppercase tracking-widest">{t('trusted_by')}</p>
            
            <IntegrationsMarquee 
              className="w-full bg-transparent py-0 md:py-2 [&>div>div]:gap-8 md:[&>div>div]:gap-12 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]"
              speed={50}
              showBackground={false}
              logos={[
                "UberEats", "Swiggy", "Zomato", "Barista", "Blue Tokai", 
                "Toast", "Square", "Oracle", "Revel", "Deliverect"
              ]}
            />
        </motion.div>


      </div>
    </section>
  );
}
