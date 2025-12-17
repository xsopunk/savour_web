"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp, Zap, CheckCircle, ArrowRight, Clock, Box, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function AINeuralFeed() {
  return (
    <div className="w-full min-h-full p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-min overflow-y-auto scrollbar-hide">
      
      {/* HEADER */}
      <div className="col-span-1 md:col-span-2 flex items-center justify-between mb-2">
         <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="text-savore-electric" size={18} />
            AI Forecast
         </h3>
         <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-savore-electric animate-pulse" />
             <span className="text-xs font-mono text-savore-electric/80 uppercase tracking-widest">Live Analysis</span>
         </div>
      </div>
      
      {/* 🔴 CRITICAL ALERT CARD */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="col-span-1 md:col-span-2 bg-red-500/5 border border-red-500/20 rounded-xl p-4 flex flex-col md:flex-row gap-4 items-start md:items-center relative overflow-hidden group hover:bg-red-500/10 transition-colors"
      >
        <div className="absolute top-0 left-0 w-1 p-8 bg-red-500/50 h-full" />
        <div className="p-2 rounded-lg bg-red-500/20 text-red-400 shrink-0">
          <AlertTriangle size={24} />
        </div>
        <div className="flex-1">
          <h4 className="text-red-100 font-bold flex items-center gap-2">
            CRITICAL: Inventory Low 
            <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-mono">LIVE</span>
          </h4>
          <p className="text-red-200/60 text-sm mt-1">
            "Spicy Tuna" stock at 12% (approx 4 hours remaining). High velocity detected.
          </p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <Button size="sm" className="bg-red-500 hover:bg-red-600 text-white border-none shadow-[0_0_15px_rgba(239,68,68,0.4)] flex-1 md:flex-none">
            Auto-Reorder
          </Button>
          <Button size="sm" variant="ghost" className="text-red-200/60 hover:text-red-100 flex-1 md:flex-none">
            Dismiss
          </Button>
        </div>
      </motion.div>

      {/* 🟡 STRATEGIC SUGGESTION 1 */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#16181D] border border-savore-gold/20 rounded-xl p-5 flex flex-col gap-3 relative group hover:border-savore-gold/40 transition-colors"
      >
        <div className="flex items-center justify-between mb-1">
           <div className="flex items-center gap-2 text-savore-gold font-bold text-xs uppercase tracking-wider">
             <Zap size={14} /> Opportunity
           </div>
           <span className="text-white/20 text-xs">Just now</span>
        </div>
        <h4 className="text-white font-semibold">Rain Forecast in 2 hours</h4>
        <p className="text-white/50 text-xs leading-relaxed">
          Demand for delivery predicted to spike +40%. Suggest increasing delivery radius or applying dynamic fee.
        </p>
        <div className="mt-auto pt-2">
           <Button size="sm" className="w-full bg-savore-gold/10 text-savore-gold hover:bg-savore-gold hover:text-black border border-savore-gold/20">
              Apply Dynamic Pricing (+$1.50)
           </Button>
        </div>
      </motion.div>

      {/* 🟡 STRATEGIC SUGGESTION 2 - STAFFING */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-[#16181D] border border-blue-500/20 rounded-xl p-5 flex flex-col gap-3 relative group hover:border-blue-500/40 transition-colors"
      >
        <div className="flex items-center justify-between mb-1">
           <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
             <UsersIcon size={14} /> Optimization
           </div>
           <span className="text-white/20 text-xs">15m ago</span>
        </div>
        <h4 className="text-white font-semibold">Staffing Efficiency</h4>
        <p className="text-white/50 text-xs leading-relaxed">
          Tuesday lunch bookings are low (-22%). You are currently overstaffed by 2 servers for tomorrow.
        </p>
        <div className="mt-auto pt-2">
           <Button size="sm" variant="ghost" className="w-full text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 justify-between group-hover:pl-4 transition-all">
              Adjust Schedule <ArrowRight size={14} />
           </Button>
        </div>
      </motion.div>

      {/* 🟢 DAILY INSIGHT */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="col-span-1 md:col-span-2 bg-[#0F1115] border border-white/5 rounded-xl p-4 flex items-center justify-between"
      >
         <div className="flex items-center gap-4">
            <div className="p-2 rounded-full bg-green-500/10 text-green-500">
               <CheckCircle size={20} />
            </div>
            <div>
               <div className="text-white font-medium text-sm">Yesterday's Efficiency Score</div>
               <div className="text-white/40 text-xs">Top 5% of your region</div>
            </div>
         </div>
         <div className="text-2xl font-bold text-white">
            94<span className="text-green-500 text-sm ml-1">/100</span>
         </div>
      </motion.div>

    </div>
  );
}

function UsersIcon({ size }: { size: number }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    )
}
