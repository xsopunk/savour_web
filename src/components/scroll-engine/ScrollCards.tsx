"use client";

import React from "react";
import { motion } from "framer-motion";
import { Feature } from "@/lib/features";
import { cn } from "@/lib/utils";

import { useTranslations } from "next-intl";

interface ScrollCardsProps {
  features: Feature[];
  activeIndex: number;
}

export function ScrollCards({ features, activeIndex }: ScrollCardsProps) {
  const t = useTranslations('ScrollFeatures');

  return (
    <div className="relative w-full max-w-lg h-[400px]">
      {features.map((feature, index) => {
        // Calculate relative position based on active index
        const isActive = index === activeIndex;


        return (
          <motion.div
            key={feature.id}

            className="absolute inset-0 p-6 md:p-10 rounded-2xl border border-white/10 backdrop-blur-xl flex flex-col justify-center gap-4 shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            animate={{
              // VISUAL ANCHORING:
              // Text stays pinned (x: 0). No sliding.
              // Transitions via Opacity, Scale, and Blur.
              x: 0, 
              y: 0,
              scale: isActive ? 1 : 0.95, // Settle in
              opacity: isActive ? 1 : 0, // Quick fade out if not active
              zIndex: index, 
              filter: isActive ? "blur(0px)" : "blur(4px)", // Focus effect
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              mass: 0.5 // Lighter, faster feel for text
            }}
            style={{
                background: isActive 
                    ? `linear-gradient(135deg, ${feature.color}15 0%, rgba(0,0,0,0.95) 100%)` 
                    : `linear-gradient(135deg, rgba(2, 48, 32, 0.95) 0%, rgba(0,0,0,0.95) 100%)`,
                boxShadow: isActive ? `0 0 40px -5px ${feature.color}40, 0 0 15px -2px ${feature.color}60` : "none", // Stronger neon glow
                borderColor: isActive ? feature.color : "rgba(255,255,255,0.05)", // Full color border
            }}
          >
            {/* Ambient Inner Glow based on Feature Color */}
            <div 
               className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-[100px] opacity-30 pointer-events-none transition-all duration-500"
               style={{ backgroundColor: isActive ? feature.color : "transparent" }} 
            />
            <div 
               className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-[100px] opacity-10 pointer-events-none transition-all duration-500"
               style={{ backgroundColor: isActive ? feature.color : "transparent" }} 
            />
            {/* Icon */}
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-2"
              style={{ backgroundColor: `${feature.color}20`, color: feature.color }}
            >
              <feature.icon size={24} />
            </div>

            {/* Content */}
            <h3 className="text-2xl md:text-3xl font-bold text-white">{t(`${feature.id}.title`)}</h3>
            <p className="text-base md:text-lg text-white/60 leading-relaxed">
              {t(`${feature.id}.description`)}
            </p>
            
            {/* Mobile-only visual indicator (if needed) */}
            <div className="md:hidden mt-4 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                    className="h-full"
                    style={{ backgroundColor: feature.color }}
                    initial={{ width: 0 }}
                    animate={{ width: isActive ? "100%" : "0%" }}
                    transition={{ duration: 0.5 }}
                />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
