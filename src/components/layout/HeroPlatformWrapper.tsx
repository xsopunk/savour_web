"use client";

import React from "react";
import { motion } from "framer-motion";

export function HeroPlatformWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full z-0">
       {/* Global Background Layer for Hero + Showcase */}
       <div className="absolute inset-0 -z-10">
          <div className="sticky top-0 h-screen w-full overflow-hidden">
             {/* Cinematic Background Image */}
             <motion.div 
                initial={{ scale: 1.15, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }} 
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-0 bg-savore-green"
             >
                  <div className="relative w-full h-full">
                     {/* 1. Base Image Layer */}
                     <div 
                       className="absolute inset-0 bg-[url('/visuals/back_ground.png')] bg-cover bg-center bg-no-repeat opacity-50 mix-blend-overlay"
                     />
                     <div 
                       className="absolute inset-0 bg-[url('/visuals/back_ground.png')] bg-cover bg-center bg-no-repeat opacity-20"
                     />
                     
                     {/* 2. Gradient Overlay for Text Contrast */}
                     <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-savore-green/90" />
                     
                     {/* 3. Radial Vignette (Focus on Center) */}
                     <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

                     {/* 4. Fine Noise Texture (Film Grain) */}
                     <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.04] mix-blend-soft-light" />
                  </div>
             </motion.div>

             {/* Ambient Glows to match the image tone */}
             <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-savore-green/30 rounded-full blur-[120px] mix-blend-screen" />
          </div>
       </div>

       {/* Content */}
       <div className="relative z-10">
          {children}
       </div>
    </div>
  );
}
