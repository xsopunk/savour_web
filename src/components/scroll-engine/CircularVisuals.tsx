"use client";

import React from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { Feature } from "@/lib/features";
import { cn } from "@/lib/utils";

import { VisualDetailHub } from "./VisualDetailHub";

interface CircularVisualsProps {
  features: Feature[];
  activeIndex: number;
  visualIndex?: number;
  onFeatureSelect?: (index: number) => void;
}

export function CircularVisuals({ features, activeIndex, visualIndex = 0, onFeatureSelect }: CircularVisualsProps) {
  // We want to rotate the circle so that the active index is at angle 0.
  // Using visualIndex allows for continuous rotation (infinite loop feeling)
  // visualIndex increases monotonically (e.g. 5, 6, 7...) whereas activeIndex wraps (0, 1, 2, 0...)
  
  const stepAngle = 360 / features.length;
  // If visualIndex is provided, use it. Otherwise fallback to activeIndex.
  // We prioritize visualIndex for the "infinite spin" effect.
  const currentIndex = visualIndex !== undefined ? visualIndex : activeIndex;
  const rotation = -currentIndex * stepAngle;

  return (
    <div className="relative w-[600px] h-[600px] flex items-center justify-center">
      {/* Central Orbit Path */}
      <div className="absolute inset-0 rounded-full border border-white/5 border-dashed animate-[spin_60s_linear_infinite]" />
      
      {/* Rotating Container */}
      <motion.div
        className="absolute w-full h-full"
        animate={{ rotate: rotation }}
        transition={{ duration: 2, ease: "easeInOut" }} // Smooth "Slow Motion" glide instead of spring snap
        style={{ transformOrigin: "center center" }}
      >
        {features.map((feature, index) => {
          const angle = index * stepAngle;
          // Calculate x/y coordinates using trigonometry
          // 0 degrees is usually 3 o'clock, but we can adjust logic if needed. 
          // Previous CSS transform started at 0 rotation.
          const radius = 250;
          const rad = (angle * Math.PI) / 180;
          // Precision issue causes hydration mismatch between SSR and Client
          // Fix: Round to 3 decimal places
          const x = Number((radius * Math.cos(rad)).toFixed(3));
          const y = Number((radius * Math.sin(rad)).toFixed(3));

          return (
            <motion.div
              key={feature.id}
              className="absolute top-1/2 left-1/2 w-20 h-20 -ml-10 -mt-10 cursor-pointer"
              initial={{ x, y }}
              animate={{ x, y }}
              // No complex transform string here, so scale works cleanly
              onClick={(e) => {
                 e.stopPropagation(); 
                 onFeatureSelect?.(index);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
               {/* Visual Node */}
               <motion.div 
                 className={cn(
                    "w-full h-full rounded-full border-2 bg-neutral-900 flex items-center justify-center transition-all duration-500",
                    index === activeIndex 
                        ? `scale-125 shadow-[0_0_30px_rgba(255,255,255,0.2)]` 
                        : "border-white/10 scale-100 opacity-30 grayscale hover:opacity-80 hover:grayscale-0"
                 )}
                 style={{ 
                     borderColor: index === activeIndex ? feature.color : undefined,
                     boxShadow: index === activeIndex ? `0 0 20px ${feature.color}60` : undefined
                 }}
               >
                   {/* Icon as placeholder for visual */}
                   <feature.icon className="text-white w-8 h-8" />
               </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Central Display (The "Active" visual content - Interactive Hub) */}
      <div className="relative z-10 flex items-center justify-center">
         <VisualDetailHub activeFeature={features[activeIndex]} />
      </div>
    </div>
  );
}
