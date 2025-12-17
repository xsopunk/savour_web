"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import NextImage from "next/image";
import { motion } from "framer-motion";
import { Check, X, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

export default function PricingPage() {
  const t = useTranslations('Pricing');
  const [annual, setAnnual] = useState(true);

  const PLANS = [
    {
      name: t('starter.name'),
      price: "$99",
      description: t('starter.desc'),
      features: [
        t('starter.f_1'),
        t('starter.f_2'),
        t('starter.f_3'),
        t('starter.f_4')
      ],
      missing: [
          t('starter.m_1'),
          t('starter.m_2'),
          t('starter.m_3')
      ],
      variant: "outline"
    },
    {
      name: t('growth.name'),
      price: "$249",
      description: t('growth.desc'),
      popular: true,
      features: [
        t('growth.f_1'),
        t('growth.f_2'),
        t('growth.f_3'),
        t('growth.f_4'),
        t('growth.f_5')
      ],
      missing: [
          t('growth.m_1'),
          t('growth.m_2')
      ],
      variant: "gold"
    },
    {
      name: t('enterprise.name'),
      price: "Custom",
      description: t('enterprise.desc'),
      features: [
        t('enterprise.f_1'),
        t('enterprise.f_2'),
        t('enterprise.f_3'),
        t('enterprise.f_4'),
        t('enterprise.f_5'),
        t('enterprise.f_6')
      ],
      missing: [],
      variant: "outline"
    }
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
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
                 <motion.div
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }} 
                   className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-savore-gold/10 border border-savore-gold/20 text-savore-gold text-xs font-bold uppercase tracking-widest mb-6"
                >
                    {t('badge')}
                </motion.div>
                <motion.h1 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold font-serif mb-6"
                >
                    {t('title_1')} <br /> {t('title_2')}
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-white/60 mb-10"
                >
                    {t('subtitle')}
                </motion.p>
                
                {/* Toggle */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex justify-center items-center gap-4"
                >
                    <span className={cn("text-sm font-bold", !annual ? "text-white" : "text-white/40")}>{t('monthly')}</span>
                    <button 
                        onClick={() => setAnnual(!annual)}
                        className="w-16 h-8 rounded-full bg-white/10 p-1 relative transition-colors hover:bg-white/20"
                    >
                        <div className={cn("w-6 h-6 rounded-full bg-savore-gold shadow-lg absolute top-1 transition-all", annual ? "left-[calc(100%-1.75rem)]" : "left-1")} />
                    </button>
                    <span className={cn("text-sm font-bold", annual ? "text-white" : "text-white/40")}>
                        {t('annually')} <span className="text-savore-green text-xs ml-1 font-mono">{t('save_badge')}</span>
                    </span>
                </motion.div>
            </div>

            {/* Pricing Cards */}
            <div className="grid lg:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
                {PLANS.map((plan, i) => (
                    <motion.div
                        key={plan.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + (i * 0.1) }}
                        className={cn(
                            "relative p-8 rounded-3xl border transition-all duration-300 group",
                            plan.popular 
                                ? "bg-gradient-to-b from-savore-green/10 to-transparent border-savore-gold ring-1 ring-savore-gold/50 shadow-[0_0_50px_rgba(255,215,0,0.1)] scale-105 z-10" 
                                : "bg-white/[0.02] border-white/10 hover:border-white/20"
                        )}
                    >
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-savore-gold text-black text-xs font-bold uppercase tracking-wider shadow-lg">
                                {t('most_popular')}
                            </div>
                        )}

                        <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                        <div className="flex items-baseline gap-1 mb-4">
                            <span className="text-4xl font-serif font-bold">
                                {plan.price === "Custom" ? "Custom" : (annual ? plan.price : "$119")}
                            </span>
                            {plan.price !== "Custom" && <span className="text-white/40">{t('per_month')}</span>}
                        </div>
                        <p className="text-white/60 text-sm mb-8 h-10">{plan.description}</p>

                        <Button 
                            variant={plan.variant as "default" | "gold" | "outline"}
                            className="w-full mb-8" 
                            size="lg"
                        >
                            {plan.price === "Custom" ? t('custom_btn') : t('start_trial')}
                        </Button>

                        <div className="space-y-4">
                            {plan.features.map((feature) => (
                                <div key={feature} className="flex items-start gap-3 text-sm">
                                    <div className="w-5 h-5 rounded-full bg-savore-green/20 flex items-center justify-center shrink-0 mt-0.5">
                                        <Check className="w-3 h-3 text-savore-green" />
                                    </div>
                                    <span className="text-white/80">{feature}</span>
                                </div>
                            ))}
                             {plan.missing.map((feature) => (
                                <div key={feature} className="flex items-start gap-3 text-sm opacity-40">
                                    <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center shrink-0 mt-0.5">
                                        <X className="w-3 h-3 text-white" />
                                    </div>
                                    <span className="text-white/80">{feature}</span>
                                </div>
                            ))}
                        </div>

                    </motion.div>
                ))}
            </div>

            {/* FAQ Teaser */}
            <div className="mt-24 text-center">
                 <p className="text-white/40 text-sm mb-4">{t('need_help')}</p>
                 <a href="/company/contact" className="inline-flex items-center gap-2 text-savore-gold hover:underline">
                    <HelpCircle size={16} /> {t('contact_sales')}
                 </a>
            </div>

        </div>
      </section>
    </main>
  );
}
