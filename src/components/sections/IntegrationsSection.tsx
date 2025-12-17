"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { IntegrationsMarquee } from "@/components/features/IntegrationsMarquee";
import { Network, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function IntegrationsSection() {
  return (
    <section className="relative py-24 bg-neutral-950 overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-savore-green/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative z-10 px-4 md:px-6 mb-16 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-savore-gold/10 border border-savore-gold/20 text-savore-gold text-xs font-bold uppercase tracking-widest mb-6">
                <Network size={14} />
                <span>The Connected Core</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Works with your <span className="text-savore-gold">entire stack</span>.
            </h2>
            
            <p className="max-w-2xl mx-auto text-lg text-white/50 mb-8">
              Savoré is the central nervous system of your operation. We integrate bi-directionally with 100+ top-tier hospitality tools, from POS legacy systems to modern delivery aggregators.
            </p>

            <div className="flex items-center justify-center gap-4">
               <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
                 View all 120+ Integrations
               </Button>
               <Button variant="link" className="text-savore-gold hover:text-white">
                 Read API Documentation <ArrowRight className="ml-2 w-4 h-4" />
               </Button>
            </div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="border-y border-white/5 bg-white/[0.02]">
         <IntegrationsMarquee />
      </div>

    </section>
  );
}
