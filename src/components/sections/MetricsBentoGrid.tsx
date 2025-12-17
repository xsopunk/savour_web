"use client";

import React from "react";
import NextImage from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, TrendingUp, Clock, Leaf, Lock, Award, Server } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

export function MetricsBentoGrid() {
  const t = useTranslations('Metrics');

  return (
    <section className="relative py-32 bg-neutral-950 overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
          <NextImage 
            src="/visuals/back_ground.png"
            alt="Background"
            fill
            className="object-cover opacity-30"
            quality={100}
          />
          <div className="absolute inset-0 bg-neutral-950/40 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-20">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white font-medium text-xs uppercase tracking-widest mb-6">
                <Award size={14} />
                <span>{t('badge')}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t('title_1')} <span className="text-white/40">{t('title_2')}</span>.
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-auto md:auto-rows-[180px]">
          
          {/* Main ROI Card - Large */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 lg:col-span-2 row-span-2 rounded-3xl bg-neutral-900/50 border border-white/10 p-8 flex flex-col justify-between hover:bg-neutral-900/70 transition-colors group"
          >
              <div className="flex items-start justify-between">
                 <div className="p-3 rounded-full bg-green-500/20 text-green-400">
                    <TrendingUp size={32} />
                 </div>
                 <div className="px-3 py-1 rounded bg-green-500/10 text-green-400 text-xs font-bold uppercase">
                    {t('roi_label')}
                 </div>
              </div>
              <div className="space-y-2">
                 <h3 className="text-7xl font-bold text-white tracking-tighter">
                   22<span className="text-savore-gold">%</span>
                 </h3>
                 <p className="text-white/60 text-lg">
                   {t('roi_desc')}
                 </p>
              </div>
          </motion.div>

          {/* Waste Reduction Card */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.1 }}
             className="md:col-span-1 lg:col-span-1 row-span-2 rounded-3xl bg-white/5 border border-white/10 p-8 flex flex-col items-center justify-center text-center gap-6 group hover:border-savore-gold/30 transition-colors"
          >
              <div className="w-20 h-20 rounded-full border-4 border-white/10 border-t-savore-gold flex items-center justify-center">
                 <Leaf className="w-8 h-8 text-white" />
              </div>
              <div>
                  <h4 className="text-4xl font-bold text-white mb-2">-18%</h4>
                  <p className="text-white/50 text-sm">{t('waste_desc')}</p>
              </div>
          </motion.div>

          {/* Security Card */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="md:col-span-1 lg:col-span-1 row-span-1 rounded-3xl bg-black/40 border border-white/10 p-6 flex flex-col justify-center gap-2 hover:bg-black/60 transition-colors"
          >
              <div className="flex items-center gap-3 mb-2">
                 <Lock className="text-savore-gold" size={20} />
                 <span className="text-white font-bold">SOC2 Type II</span>
              </div>
              <p className="text-white/40 text-xs">
                 {t('security_desc')}
              </p>
          </motion.div>

           {/* Uptime Card */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.3 }}
             className="md:col-span-1 lg:col-span-1 row-span-1 rounded-3xl bg-black/40 border border-white/10 p-6 flex flex-col justify-center gap-2 hover:bg-black/60 transition-colors"
          >
              <div className="flex items-center gap-3 mb-2">
                 <Server className="text-blue-400" size={20} />
                 <span className="text-white font-bold">99.99% Uptime</span>
              </div>
              <p className="text-white/40 text-xs">
                 {t('uptime_desc')}
              </p>
          </motion.div>

          {/* Compliance Logos Bar */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.4 }}
             className="md:col-span-3 lg:col-span-4 row-span-1 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-around px-8"
          >
              {['GDPR Compliant', 'ISO 27001', 'PCI DSS Level 1', 'CCPA'].map((badge, i) => (
                  <div key={i} className="flex items-center gap-2 opacity-40 hover:opacity-100 transition-opacity">
                      <ShieldCheck size={18} />
                      <span className="font-semibold text-sm text-white">{badge}</span>
                  </div>
              ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
