"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Zap, TrendingUp, Users, DollarSign, Activity, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data Generators
const generateData = (isAiEnabled: boolean) => {
  const base = 5000;
  return Array.from({ length: 12 }).map((_, i) => {
    let value = base + i * 200 + Math.random() * 500; // Linear growth
    if (isAiEnabled && i > 3) {
      // Exponential "AI Boost" after index 3
      value += (i - 3) * 800 + Math.random() * 1000;
    }
    return {
      name: `${i + 9} AM`,
      value: Math.round(value),
      projected: Math.round(value * 1.15) // Ghost projection line
    };
  });
};

export function HeroDashboard() {
  const [aiEnabled, setAiEnabled] = useState(false);
  const [data, setData] = useState(generateData(false));
  const [activeMetric, setActiveMetric] = useState("revenue");

  // Simulate "Live" tick updates
  useEffect(() => {
    const sectionData = generateData(aiEnabled);
    setData(sectionData); // In a real app we'd tick this, for now smooth transition is key
  }, [aiEnabled]);

  return (
    <div className="relative w-full h-full bg-white/5 backdrop-blur-2xl rounded-xl border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row">
      {/* Sidebar Controls */}
      <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/5 bg-white/5 p-4 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
           <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
           <span className="text-xs font-mono text-white/60 tracking-widest uppercase">Live Data Stream</span>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-tight mb-2 pl-2">Optimization Engines</p>
          
          <button 
            onClick={() => setAiEnabled(!aiEnabled)}
            className={cn(
              "w-full flex items-center justify-between p-3 rounded-lg border transition-all duration-300 group",
              aiEnabled 
                ? "bg-savore-gold/10 border-savore-gold/50 shadow-[0_0_15px_rgba(255,215,0,0.1)]" 
                : "bg-white/5 border-transparent hover:bg-white/10"
            )}
          >
             <div className="flex items-center gap-3">
                <div className={cn("p-1.5 rounded-md transition-colors", aiEnabled ? "bg-savore-gold text-savore-green" : "bg-white/10 text-white/60")}>
                    <Zap className="w-4 h-4" />
                </div>
                <div className="text-left">
                    <div className={cn("text-sm font-semibold", aiEnabled ? "text-savore-gold" : "text-white/80")}>Smart Pricing</div>
                    <div className="text-[10px] text-white/40">{aiEnabled ? "Active • Opt. +24%" : "Inactive"}</div>
                </div>
             </div>
             <div className={cn("w-8 h-4 rounded-full relative transition-colors", aiEnabled ? "bg-savore-gold" : "bg-white/20")}>
                <div className={cn("absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all shadow-sm", aiEnabled ? "left-4.5" : "left-0.5")} />
             </div>
          </button>

          {/* Dummy Toggles for visual density */}
          {["Inventory Sync", "Staff Forecast"].map((item) => (
             <div key={item} className="w-full flex items-center justify-between p-3 rounded-lg border border-transparent hover:bg-white/5 opacity-50 cursor-not-allowed">
              <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-md bg-white/5 text-white/40">
                      <Lock className="w-4 h-4" />
                  </div>
                  <div className="text-sm font-medium text-white/40">{item}</div>
               </div>
               <div className="w-8 h-4 rounded-full bg-white/10 relative">
                  <div className="absolute top-0.5 left-0.5 w-3 h-3 rounded-full bg-white/20" />
               </div>
             </div>
          ))}
        </div>

        {/* Dynamic Insight Card */}
        <AnimatePresence mode="wait">
          {aiEnabled && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-auto p-3 rounded-lg bg-gradient-to-br from-savore-electric/10 to-transparent border border-savore-electric/20"
            >
               <div className="flex items-center gap-2 mb-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-savore-electric animate-ping" />
                 <span className="text-[10px] font-bold text-savore-electric uppercase tracking-wider">AI Insight Detected</span>
               </div>
               <p className="text-xs text-white/80 leading-relaxed">
                 High demand predicted for evening service. <span className="text-savore-electric underline decoration-dotted">Dynamic pricing active (+12%)</span>.
               </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Chart Area */}
      <div className="flex-1 flex flex-col min-h-[300px]">
         {/* Top Metrics Strip */}
         <div className="grid grid-cols-3 border-b border-white/5">
            {[
              { label: "Total Revenue", value: "$42,593.00", change: "+12.5%", icon: DollarSign, active: true },
              { label: "Active Covers", value: "128", change: "+4.2%", icon: Users, active: false },
              { label: "Net Margin", value: "24.8%", change: "+1.3%", icon: TrendingUp, active: false },
            ].map((metric) => (
               <div 
                 key={metric.label} 
                 className={cn(
                   "p-4 border-r border-white/5 relative group cursor-pointer transition-colors hover:bg-white/5",
                   metric.active && "bg-white/[0.02]"
                 )}
               >
                  <div className="flex items-center justify-between mb-2">
                     <span className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">{metric.label}</span>
                     <metric.icon className="w-3 h-3 text-white/20" />
                  </div>
                  <div className="flex items-end gap-2">
                     <span className="text-lg md:text-xl font-bold text-white font-mono">{metric.value}</span>
                     <span className="text-xs text-savore-green-400 font-medium mb-1 bg-savore-green/20 px-1 py-0.5 rounded text-[#4ade80]">{metric.change}</span>
                  </div>
                  {metric.active && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-savore-gold" />}
               </div>
            ))}
         </div>

         {/* Chart Container */}
         <div className="flex-1 p-4 md:p-6 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={aiEnabled ? "#FFD700" : "#023020"} stopOpacity={aiEnabled ? 0.3 : 0.8}/>
                    <stop offset="95%" stopColor={aiEnabled ? "#FFD700" : "#023020"} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#022014", borderColor: "rgba(255,255,255,0.1)", borderRadius: "8px" }}
                  itemStyle={{ color: "#fff", fontSize: "12px" }}
                  labelStyle={{ color: "rgba(255,255,255,0.5)", fontSize: "10px", marginBottom: "4px" }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke={aiEnabled ? "#FFD700" : "#4ade80"} 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
            
            {/* Overlay Text for Empty State or Context */}
            {!aiEnabled && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 border border-white/10 backdrop-blur-sm">
                        <span className="text-xs text-white/50">Enable Smart Pricing to see projection</span>
                    </div>
                </div>
            )}
         </div>
      </div>
    </div>
  );
}
