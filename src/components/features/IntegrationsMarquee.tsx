"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const INTEGRATIONS = [
  "UberEats", "DoorDash", "Zomato", "Swiggy", 
  "Toast", "Square", "Oracle Micros", "Lightspeed",
  "QuickBooks", "Xero", "Stripe", "PayPal",
  "Mailchimp", "Twilio", "Slack", "Deliverect"
];

export interface IntegrationsMarqueeProps {
  className?: string;
  logos?: string[];
  speed?: number;
  showBackground?: boolean;
}

export function IntegrationsMarquee({ 
  className, 
  logos = INTEGRATIONS, 
  speed = 40,
  showBackground = true
}: IntegrationsMarqueeProps) {
  return (
    <div className={cn("relative flex flex-col justify-center overflow-hidden bg-neutral-950 py-10", className)}>
      
      {/* Gradient Masks */}
      <div className="absolute left-0 top-0 z-10 h-full w-24 md:w-48 bg-gradient-to-r from-neutral-950 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 z-10 h-full w-24 md:w-48 bg-gradient-to-l from-neutral-950 to-transparent pointer-events-none" />

      <div className="flex gap-16 overflow-hidden">
        {/* Double the list for seamless loop */}
        <MarqueeGroup logos={logos} speed={speed} showBackground={showBackground} />
        <MarqueeGroup logos={logos} speed={speed} showBackground={showBackground} />
      </div>
    </div>
  );
}

function MarqueeGroup({ logos, speed, showBackground }: { logos: string[], speed: number, showBackground: boolean }) {
  return (
    <motion.div 
      className="flex shrink-0 gap-16 items-center min-w-full justify-around"
      animate={{ x: "-100%" }}
      transition={{ 
        repeat: Infinity, 
        ease: "linear", 
        duration: speed, 
      }}
    >
      {logos.map((tool, index) => (
        <div 
          key={index} 
          className={cn(
            "group relative flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer",
            showBackground 
              ? "px-6 py-3 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-savore-gold/30 backdrop-blur-sm"
              : "px-2 py-1"
          )}
        >
           <span className={cn(
             "font-semibold transition-colors whitespace-nowrap",
             showBackground 
               ? "text-xl md:text-2xl text-white/40 group-hover:text-white"
               : "text-2xl md:text-3xl text-white/50 group-hover:text-white"
           )}>
             {tool}
           </span>
        </div>
      ))}
    </motion.div>
  );
}
