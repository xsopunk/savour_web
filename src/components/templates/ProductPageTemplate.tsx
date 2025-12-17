"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import NextImage from "next/image";
import { 
    CheckCircle2, 
    ArrowRight,
    Palette, 
    Globe, 
    CreditCard,
    BrainCircuit, 
    LineChart, 
    Zap, 
    CalendarClock,
    UtensilsCrossed, 
    Link, 
    Layers, 
    RefreshCw,
    ShoppingCart, 
    Truck, 
    Receipt, 
    FileText,
    Calculator, 
    PieChart, 
    TrendingDown, 
    DollarSign,
    BarChart3, 
    ShieldCheck, 
    Fingerprint,
    Box, 
    Scale, 
    AlertTriangle, 
    History 
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { useTranslations } from "next-intl";

const ICON_MAP = {
    Palette,
    Globe,
    CreditCard,
    BrainCircuit,
    LineChart,
    Zap,
    CalendarClock,
    UtensilsCrossed,
    Link,
    Layers,
    RefreshCw,
    ShoppingCart,
    Truck,
    Receipt,
    FileText,
    Calculator,
    PieChart,
    TrendingDown,
    DollarSign,
    BarChart3,
    ShieldCheck,
    Fingerprint,
    Box,
    Scale,
    AlertTriangle,
    History
};

export type IconName = keyof typeof ICON_MAP;

interface ProductPageTemplateProps {
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  benefits: string[];
  features: {
    title: string;
    description: string;
    icon: IconName;
  }[];
  children?: ReactNode; // For custom visuals/widgets specific to the product
}

export function ProductPageTemplate({
  title,
  subtitle,
  description,
  heroImage,
  benefits,
  features,
  children
}: ProductPageTemplateProps) {
  const t = useTranslations('ProductTemplate');

  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-savore-gold/30">
      <Navbar />
      
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6 md:px-0">
        {/* Background Texture */}
        <div className="absolute inset-0 z-0">
           <NextImage 
             src="/visuals/back_ground.png"
             alt="Background"
             fill
             className="object-cover opacity-30"
             priority
           />
           <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/80 to-neutral-950" />
        </div>

        <div className="container relative z-10 px-0 md:px-6">
           <div className="flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-20">
              
              {/* Text Content */}
              <div className="flex-1 max-w-2xl">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-savore-gold/10 border border-savore-gold/20 text-savore-gold text-xs font-bold uppercase tracking-widest mb-6"
                  >
                      {subtitle}
                  </motion.div>
                  
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold font-serif mb-6 leading-tight"
                  >
                    {title}
                  </motion.h1>

                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg md:text-xl text-white/70 mb-8 leading-relaxed"
                  >
                    {description}
                  </motion.p>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4"
                  >
                      <Button variant="gold" size="lg" className="rounded-xl h-14 px-8 text-lg font-semibold shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] transition-shadow">
                        {t('get_started')}
                      </Button>
                      <Button variant="outline" size="lg" className="rounded-xl h-14 px-8 text-lg border-white/20 hover:bg-white/5">
                        {t('view_demo')}
                      </Button>
                  </motion.div>
                  
                  {/* Benefits List */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-10 flex flex-wrap gap-4"
                  >
                      {benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm font-medium text-white/60">
                            <CheckCircle2 className="text-savore-green w-4 h-4" />
                            {benefit}
                        </div>
                      ))}
                  </motion.div>
              </div>

              {/* Hero Visual */}
              <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ duration: 0.8, delay: 0.2 }}
                 className="flex-1 w-full relative aspect-square md:aspect-[4/3]"
              >
                  {/* Holographic Container */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/[0.02] rounded-3xl border border-white/10 backdrop-blur-sm overflow-hidden flex items-center justify-center group">
                      
                      {/* Grid Overlay */}
                      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                      
                      {/* Inner Image / Content */}
                      <div className="relative z-10 w-[90%] h-[90%] rounded-2xl overflow-hidden shadow-2xl border border-white/10 transform transition-transform duration-700 group-hover:scale-[1.02]">
                         <NextImage 
                           src={heroImage}
                           alt={title}
                           fill
                           className="object-cover"
                         />
                         {/* Scanline */}
                         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent bg-[length:100%_4px] pointer-events-none opacity-20" />
                      </div>

                      {/* Floating Decorative Elements */}
                      <div className="absolute top-10 right-10 w-20 h-20 bg-savore-gold/20 rounded-full blur-3xl animate-pulse" />
                      <div className="absolute bottom-10 left-10 w-32 h-32 bg-savore-green/20 rounded-full blur-3xl animate-pulse delay-700" />
                  </div>
              </motion.div>

           </div>
        </div>
      </section>

      {/* --- FLOATING VISUALS / WIDGETS SECTION (Optional) --- */}
      {children && (
        <section className="relative py-20 border-t border-white/5 bg-neutral-900/30">
            <div className="container px-6">
                {children}
            </div>
        </section>
      )}

      {/* --- FEATURES GRID --- */}
      <section className="relative py-32">
          <div className="container px-6">
              <div className="text-center mb-20 max-w-3xl mx-auto">
                  <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6">{t('features_title')}</h2>
                  <p className="text-lg text-white/60">
                      {t('features_desc')}
                  </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {features.map((feature, idx) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx}
                        className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all group"
                      >
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center mb-6 text-savore-gold group-hover:scale-110 transition-transform">
                              {(() => {
                                  const IconComponent = ICON_MAP[feature.icon];
                                  return <IconComponent size={28} />;
                              })()}
                          </div>
                          <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                          <p className="text-white/60 leading-relaxed">
                              {feature.description}
                          </p>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      {/* --- CTA BOTTOM --- */}
      <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-savore-green opacity-20" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
          <div className="container px-6 relative z-10 text-center">
              <h2 className="text-4xl md:text-6xl font-bold mb-8">{t('cta_title')}</h2>
              <Button size="lg" variant="gold" className="h-16 px-10 text-xl rounded-full">
                  {t('book_demo')} <ArrowRight className="ml-2" />
              </Button>
          </div>
      </section>

    </main>
  );
}
