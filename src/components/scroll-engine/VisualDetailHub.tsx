"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Feature } from "@/lib/features";
import { cn } from "@/lib/utils";


// --- Mock Data & Widgets ---

// 1. Zero Wait (Live Orders)
const LiveOrderWidget = () => (
  <div className="flex flex-col gap-2 w-full h-full p-2">
    <div className="flex justify-between items-center mb-1">
      <span className="text-[10px] uppercase text-white/50 tracking-wider">Live Feed</span>
      <span className="text-[10px] text-emerald-400 font-mono animate-pulse">● LIVE</span>
    </div>
    {[
      { table: "T4", items: "2x Pasta, 1x Coke", time: "Just now" },
      { table: "T2", items: "1x Risotto", time: "12s ago" },
      { table: "T7", items: "4x Pizza", time: "45s ago" },
    ].map((order, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: i * 0.2 }}
        className="flex items-center justify-between bg-white/5 rounded p-2 text-xs border border-white/5"
      >
        <span className="font-bold text-savore-gold">{order.table}</span>
        <span className="text-white/80 truncate max-w-[80px]">{order.items}</span>
        <span className="text-white/40 text-[9px]">{order.time}</span>
      </motion.div>
    ))}
  </div>
);

// 2. Unified Orders (Channel Aggregation)
const UnifiedChannelWidget = () => (
  <div className="flex flex-col items-center justify-center h-full gap-3">
    <div className="flex gap-2">
      {/* Logos would be images, using color circles for now */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="w-8 h-8 rounded-full bg-[#00CC00] flex items-center justify-center text-[8px] font-bold">UE</motion.div>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="w-8 h-8 rounded-full bg-[#CB202D] flex items-center justify-center text-[8px] font-bold">Z</motion.div>
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="w-8 h-8 rounded-full bg-[#FC8019] flex items-center justify-center text-[8px] font-bold">S</motion.div>
    </div>
    <div className="h-8 w-[1px] bg-white/20" />
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: "spring" }}
      className="bg-savore-green border border-savore-gold/30 px-3 py-1 rounded text-xs text-savore-gold font-bold shadow-[0_0_15px_rgba(255,217,25,0.2)]"
    >
      3 New Orders
    </motion.div>
  </div>
);

// 3. AI Analytics (Predictive Graph)
const data = [
  { val: 40 }, { val: 65 }, { val: 55 }, { val: 85 }, { val: 92, predicted: true }, { val: 98, predicted: true }
];
const AnalyticsWidget = () => (
  <div className="w-full h-full flex flex-col pt-2">
    <div className="flex justify-between items-end px-1 mb-2">
      <div className="text-2xl font-bold text-white">42% <span className="text-sm font-normal text-white/50">Growth</span></div>
    </div>
    <div className="flex-1 w-full flex items-end justify-between gap-1 px-1">
      {data.map((d, i) => (
         <motion.div
           key={i}
           initial={{ height: 0 }}
           animate={{ height: `${d.val}%` }}
           transition={{ delay: i * 0.1, duration: 0.5 }}
           className={cn(
             "w-full rounded-t-sm",
             d.predicted ? "bg-savore-electric/50" : "bg-white"
           )}
         />
      ))}
    </div>
    <div className="text-[9px] text-center text-savore-electric mt-1">AI Prediction Active</div>
  </div>
);

// 4. Inventory (Gauge)
const InventoryWidget = () => (
  <div className="flex items-center justify-center h-full relative">
    <svg className="w-24 h-24 -rotate-90">
      <circle cx="48" cy="48" r="40" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="transparent" />
      <motion.circle 
        cx="48" cy="48" r="40" 
        stroke="#F59E0B" 
        strokeWidth="6" 
        fill="transparent" 
        strokeDasharray="251"
        initial={{ strokeDashoffset: 251 }}
        animate={{ strokeDashoffset: 251 * (1 - 0.18) }} // 18% used/saved? Let's show 82% 
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </svg>
    <div className="absolute flex flex-col items-center">
      <span className="text-2xl font-bold text-white">18%</span>
      <span className="text-[9px] text-white/50 uppercase">Waste Reduced</span>
    </div>
  </div>
);

// 5. Staff (Heatmap)
const StaffWidget = () => (
  <div className="flex flex-col justify-center h-full w-full gap-2 px-2">
     <div className="grid grid-cols-4 gap-1">
        {Array.from({ length: 12 }).map((_, i) => (
           <motion.div
             key={i}
             initial={{ opacity: 0, scale: 0.5 }}
             animate={{ opacity: 1, scale: 1, backgroundColor: [2, 5, 6].includes(i) ? "#EF4444" : "#10B981" }}
             transition={{ delay: i * 0.05 }}
             className="h-6 rounded bg-emerald-500/20"
           />
        ))}
     </div>
     <div className="flex justify-between text-[9px] text-white/50">
        <span>Zone A</span>
        <span className="text-emerald-400">Optimized</span>
     </div>
  </div>
);

// --- Main Hub Component ---

export function VisualDetailHub({ activeFeature }: { activeFeature: Feature }) {
  const getWidget = () => {
    switch (activeFeature.id) {
      case "qr-menu": return <LiveOrderWidget />;
      case "unified-orders": return <UnifiedChannelWidget />;
      case "ai-analytics": return <AnalyticsWidget />;
      case "inventory": return <InventoryWidget />;
      case "staff-floor": return <StaffWidget />;
      default: return null;
    }
  };

  return (
    <div className="w-[320px] h-[220px] relative">
       {/* Background Container - Glassmorphic */}
       <div className="absolute inset-0 bg-neutral-900/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {/* Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 pointer-events-none bg-[length:100%_2px,3px_100%] pointer-events-none" />
          
          <div className="relative z-10 w-full h-full flex flex-col p-4">
              {/* Header */}
              <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                  <span className="text-xs font-medium text-white/40 uppercase tracking-widest">System View</span>
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50" />
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
                  </div>
              </div>

              {/* Dynamic Content Area */}
              <div className="flex-1 relative overflow-hidden">
                 <AnimatePresence mode="wait">
                    <motion.div
                       key={activeFeature.id}
                       initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                       animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                       exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                       transition={{ duration: 0.3 }}
                       className="w-full h-full"
                    >
                       {getWidget()}
                    </motion.div>
                 </AnimatePresence>
              </div>
              
              {/* Footer Title */}
              <div className="mt-2 pt-2 border-t border-white/5 flex justify-between items-center">
                  <span className="font-bold text-sm text-white">{activeFeature.title}</span>
                  <FeatureIcon icon={activeFeature.icon} color={activeFeature.color} />
              </div>
          </div>
       </div>

       {/* Decorative Outer Glow tied to color */}
       <motion.div
         animate={{ boxShadow: `0 0 60px ${activeFeature.color}30` }}
         className="absolute inset-0 rounded-2xl -z-10 transition-shadow duration-500"
       />
    </div>
  );
}

function FeatureIcon({ icon: Icon, color }: { icon: any, color: string }) {
    return (
        <div className="p-1.5 rounded-md bg-white/5 text-white" style={{ color: color }}>
            <Icon size={14} />
        </div>
    )
}
