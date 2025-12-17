"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import NextImage from "next/image";
import { motion } from "framer-motion";
import { Target, Users, Zap, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

export default function AboutPage() {
  const t = useTranslations('Company.About');

  const VALUES = [
      { icon: Target, title: t('v_1_title'), desc: t('v_1_desc') },
      { icon: Users, title: t('v_2_title'), desc: t('v_2_desc') },
      { icon: Zap, title: t('v_3_title'), desc: t('v_3_desc') },
      { icon: ShieldCheck, title: t('v_4_title'), desc: t('v_4_desc') }
  ];

  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-savore-gold/30">
      <Navbar />

      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
           <NextImage 
             src="/visuals/back_ground.png"
             alt="Background"
             fill
             className="object-cover opacity-20"
             priority
           />
           <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950/80 to-neutral-950" />
        </div>

        <div className="container relative z-10 px-6">
            <div className="max-w-4xl">
                 <motion.div
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }} 
                   className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-savore-gold/10 border border-savore-gold/20 text-savore-gold text-xs font-bold uppercase tracking-widest mb-6"
                >
                    {t('badge')}
                </motion.div>
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-8xl font-bold font-serif mb-8 leading-tight"
                >
                    {t('title_1')} <br />
                    <span className="text-white/40">{t('title_2')}</span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl text-white/70 max-w-2xl leading-relaxed"
                >
                    {t('description')}
                </motion.p>
            </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-neutral-900/30 border-y border-white/5">
          <div className="container px-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {VALUES.map((value, i) => (
                      <div key={i} className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors">
                          <value.icon className="w-10 h-10 text-savore-gold mb-4" />
                          <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                          <p className="text-white/60 text-sm leading-relaxed">{value.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

       {/* Story/Mission Section */}
       <section className="py-32 relative">
           <div className="container px-6 flex flex-col md:flex-row items-center gap-16">
               <div className="flex-1">
                   <h2 className="text-4xl font-serif font-bold mb-6">{t('mission_title')}</h2>
                   <p className="text-lg text-white/70 mb-6 leading-relaxed">
                       {t('mission_1')}
                   </p>
                   <p className="text-lg text-white/70 leading-relaxed">
                       {t('mission_2')}
                   </p>
               </div>
               <div className="flex-1 relative aspect-square md:aspect-video rounded-3xl overflow-hidden border border-white/10">
                   <div className="absolute inset-0 bg-neutral-800">
                      {/* Placeholder for Office/Team Image */}
                       <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                       <div className="absolute inset-0 flex items-center justify-center">
                           <span className="text-white/20 text-lg font-mono">Future of Dining</span>
                       </div>
                   </div>
               </div>
           </div>
       </section>

    </main>
  );
}
