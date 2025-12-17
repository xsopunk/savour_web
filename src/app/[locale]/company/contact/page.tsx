"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/Button";
import NextImage from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Globe } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations('Company.Contact');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        setIsSubmitting(false);
        alert(t('form_sent_alert'));
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-savore-gold/30">
      <Navbar />

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
           <NextImage 
             src="/visuals/back_ground.png"
             alt="Background"
             fill
             className="object-cover opacity-20"
             priority
           />
           <div className="absolute inset-0 bg-gradient-to-b from-neutral-950 via-neutral-950/90 to-neutral-950" />
        </div>

        <div className="container relative z-10 px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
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
                    {t('title')}
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-white/60"
                >
                    {t('description')}
                </motion.p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                
                {/* Contact Info & Map Visual */}
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="grid gap-6">
                        {/* Info Cards */}
                        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-4 hover:border-savore-gold/50 transition-colors group">
                            <div className="p-3 rounded-full bg-savore-gold/10 text-savore-gold">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">{t('call_title')}</h3>
                                <p className="text-white/60 text-sm mb-2">{t('call_sub')}</p>
                                <a href="tel:+966562464249" className="text-xl font-mono text-white group-hover:text-savore-gold transition-colors">
                                    +966 56 246 4249
                                </a>
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-4 hover:border-savore-gold/50 transition-colors group">
                             <div className="p-3 rounded-full bg-savore-gold/10 text-savore-gold">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">{t('email_title')}</h3>
                                <p className="text-white/60 text-sm mb-2">{t('email_sub')}</p>
                                <a href="mailto:info.savore@icacorp.org" className="text-xl font-mono text-white group-hover:text-savore-gold transition-colors">
                                    info.savore@icacorp.org
                                </a>
                            </div>
                        </div>

                        {/* Map Vibe */}
                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 group mt-4">
                            <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center">
                                {/* Abstract Map Dot Grid */}
                                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-4">
                                    <div className="relative">
                                        <div className="w-4 h-4 rounded-full bg-savore-gold animate-ping absolute inset-0" />
                                        <div className="w-4 h-4 rounded-full bg-savore-gold relative z-10" />
                                        <div className="absolute -top-8 -left-12 px-3 py-1 bg-black/80 border border-savore-gold text-savore-gold text-xs rounded whitespace-nowrap">
                                            Riyadh HQ
                                        </div>
                                    </div>
                                    <div className="h-[1px] w-24 bg-gradient-to-r from-savore-gold to-transparent" />
                                </div>
                                <Globe className="w-64 h-64 text-white/5 absolute -bottom-10 -right-10" />
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="p-8 rounded-3xl bg-neutral-900/50 border border-white/10 backdrop-blur-xl relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none rounded-3xl" />
                    
                    <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/60">{t('form_fname')}</label>
                                <input type="text" className="w-full h-12 rounded-xl bg-black/40 border border-white/10 px-4 text-white focus:outline-none focus:border-savore-gold transition-colors" placeholder="John" required />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/60">{t('form_lname')}</label>
                                <input type="text" className="w-full h-12 rounded-xl bg-black/40 border border-white/10 px-4 text-white focus:outline-none focus:border-savore-gold transition-colors" placeholder="Doe" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-white/60">{t('form_email')}</label>
                            <input type="email" className="w-full h-12 rounded-xl bg-black/40 border border-white/10 px-4 text-white focus:outline-none focus:border-savore-gold transition-colors" placeholder="john@restaurant.com" required />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-white/60">{t('form_company')}</label>
                            <input type="text" className="w-full h-12 rounded-xl bg-black/40 border border-white/10 px-4 text-white focus:outline-none focus:border-savore-gold transition-colors" placeholder="Savoré Eats" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-white/60">{t('form_help')}</label>
                            <textarea className="w-full h-32 rounded-xl bg-black/40 border border-white/10 p-4 text-white focus:outline-none focus:border-savore-gold transition-colors resize-none" placeholder={t('description')} required />
                        </div>

                        <Button 
                            type="submit" 
                            variant="gold" 
                            size="lg" 
                            className="w-full h-14 text-lg font-bold rounded-xl shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)]"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? t('form_sending') : t('form_send')}
                            {!isSubmitting && <Send className="ml-2 w-5 h-5" />}
                        </Button>
                    </form>
                </motion.div>

            </div>
        </div>
      </section>
    </main>
  );
}
