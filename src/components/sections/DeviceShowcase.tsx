"use client";

import React from "react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { useTranslations } from "next-intl";

export function DeviceShowcase() {
  const t = useTranslations('DeviceShowcase');

  return (
    <section className="relative py-32 bg-savore-green overflow-hidden perspective-[1000px]">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-savore-green/50 to-neutral-950 pointer-events-none" />
      
      <div className="container relative z-10 px-4 md:px-6">
        
        <div className="flex flex-col items-center text-center mb-20">
             <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                {t('title_1')} <span className="text-savore-gold">{t('title_2')}</span>
             </h2>
             <p className="text-lg text-white/60 max-w-2xl">
                {t('subtitle')}
             </p>
        </div>

        {/* 3D Device Composition */}
        <div className="relative h-[800px] md:h-[600px] w-full flex flex-col md:block items-center justify-center pt-10 md:pt-0">
            
            {/* Desktop (Back) */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.8, z: -100 }}
               whileInView={{ opacity: 1, scale: 1, z: 0 }}
               transition={{ duration: 0.8 }}
               className="relative md:absolute w-full md:w-[600px] h-[300px] md:h-[400px] bg-neutral-800 rounded-xl border border-white/10 shadow-2xl flex items-center justify-center z-10 mx-auto"
               style={{ rotateX: 0 }} // Removed 3D rotate for mobile stability, add back via media query if needed or keep simple
            >
                <div className="w-full h-full bg-neutral-900 rounded-lg overflow-hidden relative">
                    {/* Mock UI Header */}
                    <div className="h-8 bg-neutral-800 border-b border-white/5 flex items-center px-4 gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"/>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"/>
                        <div className="w-3 h-3 rounded-full bg-green-500"/>
                    </div>
                    {/* Mock UI Body */}
                    <div className="p-8 grid grid-cols-3 gap-4">
                        <div className="h-32 bg-white/5 rounded-lg col-span-2"></div>
                        <div className="h-32 bg-white/5 rounded-lg col-span-1"></div>
                        <div className="h-32 bg-white/5 rounded-lg col-span-1"></div>
                        <div className="h-32 bg-white/5 rounded-lg col-span-2"></div>
                    </div>
                    {/* Label */}
                    <div className="absolute bottom-4 right-4 flex items-center gap-2 text-white/20">
                         <Monitor size={16} /> <span>{t('admin_portal')}</span>
                    </div>
                </div>
            </motion.div>

            {/* Tablet (Middle Left) */}
            <motion.div 
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="relative md:absolute w-[80%] md:w-[300px] h-[250px] md:h-[400px] -mt-20 md:mt-0 left-auto md:left-[20%] bg-neutral-800 rounded-2xl border border-white/10 shadow-2xl flex items-center justify-center z-20 md:translate-y-[50px] backdrop-blur-sm mx-auto"
            >
                 <div className="w-full h-full bg-neutral-900 rounded-xl overflow-hidden relative p-4">
                     <div className="h-8 mb-4 flex justify-between items-center text-white/50 text-xs uppercase font-bold">
                        <span>Kitchen Display</span>
                        <span className="text-green-500">Live</span>
                     </div>
                     <div className="space-y-3">
                         {[1,2,3,4].map(i => (
                             <div key={i} className="h-16 bg-savore-green/20 border-l-4 border-savore-green rounded flex items-center px-4 text-white/70 text-sm">
                                 Order #{100+i} • Prep
                             </div>
                         ))}
                     </div>
                     <div className="absolute bottom-4 right-4 flex items-center gap-2 text-white/20">
                         <Tablet size={16} /> <span>{t('kds_tablet')}</span>
                    </div>
                 </div>
            </motion.div>

            {/* Mobile (Front Right) */}
            <motion.div 
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               className="relative md:absolute w-[160px] md:w-[180px] h-[320px] md:h-[360px] -mt-10 md:mt-0 right-auto md:right-[25%] bg-neutral-800 rounded-[2rem] border-[6px] border-neutral-700 shadow-2xl flex items-center justify-center z-30 md:translate-y-[80px] mx-auto"
            >
                 <div className="w-full h-full bg-neutral-900 rounded-[1.5rem] overflow-hidden relative flex flex-col">
                     <div className="h-full w-full bg-savore-green/10 p-4 flex flex-col items-center justify-center text-center">
                         <div className="w-16 h-16 rounded-full bg-savore-gold mb-4 flex items-center justify-center text-savore-green font-bold text-xl">
                             $
                         </div>
                         <div className="text-white font-bold text-2xl mb-1">$42k</div>
                         <div className="text-white/50 text-xs">{t('daily_revenue')}</div>
                     </div>
                     <div className="absolute bottom-6 flex justify-center w-full text-white/20">
                         <Smartphone size={16} />
                     </div>
                 </div>
            </motion.div>

        </div>

      </div>
    </section>
  );
}
