"use client";

import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { LayoutDashboard, ShoppingBag, Users, Settings, Bell, Search, DollarSign, TrendingUp, ChevronDown } from "lucide-react";

const DATA = [
  { name: "Mon", sales: 4000 },
  { name: "Tue", sales: 3000 },
  { name: "Wed", sales: 2000 },
  { name: "Thu", sales: 2780 },
  { name: "Fri", sales: 1890 },
  { name: "Sat", sales: 2390 },
  { name: "Sun", sales: 3490 },
];

export function StandardAnalyticsDashboard() {
  return (
    <div className="w-full h-full bg-[#0F1115] text-white flex overflow-hidden font-sans">
      {/* Sidebar */}
      <div className="w-16 md:w-48 bg-[#16181D] border-r border-white/5 flex flex-col items-center md:items-stretch py-6 gap-2">
        <div className="h-8 w-8 md:w-auto md:h-auto mb-6 px-4 flex items-center gap-2">
           <div className="w-6 h-6 rounded bg-blue-500/20 text-blue-500 flex items-center justify-center font-bold text-xs">P</div>
           <span className="hidden md:block font-bold text-sm tracking-tight">POS System</span>
        </div>
        
        <SidebarItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
        <SidebarItem icon={<ShoppingBag size={18} />} label="Orders" />
        <SidebarItem icon={<Users size={18} />} label="Customers" />
        <SidebarItem icon={<Settings size={18} />} label="Settings" />
        
        <div className="mt-auto px-4 py-4 border-t border-white/5">
           <div className="w-8 h-8 rounded-full bg-neutral-700 mx-auto md:mx-0" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-[#0F1115]">
           <div className="flex items-center gap-4 text-white/40 text-sm">
             <span>Analytics</span>
             <span>/</span>
             <span className="text-white">Overview</span>
           </div>
           
           <div className="flex items-center gap-4 text-white/40">
              <Search size={16} />
              <Bell size={16} />
           </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-auto p-6 scrollbar-hide">
            
            <div className="flex items-center justify-between mb-6">
               <h3 className="font-semibold text-lg">Daily Performance</h3>
               <div className="flex gap-2">
                  <div className="px-3 py-1.5 bg-white/5 rounded text-xs text-white/60 flex items-center gap-2">
                    Last 7 Days <ChevronDown size={12} />
                  </div>
                  <div className="px-3 py-1.5 bg-blue-600 rounded text-xs font-medium">Export</div>
               </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-6">
               <MetricCard 
                 title="Total Revenue" 
                 value="$42,593" 
                 trend="+12%" 
                 icon={<DollarSign size={16} className="text-green-400" />} 
               />
               <MetricCard 
                 title="Total Orders" 
                 value="1,294" 
                 trend="+5%" 
                 icon={<ShoppingBag size={16} className="text-blue-400" />} 
               />
               <MetricCard 
                 title="Avg. Ticket" 
                 value="$32.90" 
                 trend="-2%" 
                 isNegative
                 icon={<TrendingUp size={16} className="text-orange-400" />} 
               />
            </div>

            {/* Main Chart Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[200px]">
                {/* Sales Chart */}
                <div className="md:col-span-2 bg-[#16181D] rounded-lg border border-white/5 p-4 flex flex-col">
                    <h4 className="text-xs font-medium text-white/60 mb-4">Revenue Trends</h4>
                    <div className="flex-1 w-full min-h-0">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={DATA}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#ffffff40', fontSize: 10}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#ffffff40', fontSize: 10}} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#16181D', borderColor: '#ffffff10', fontSize: '12px' }}
                                    itemStyle={{ color: '#fff' }}
                                    cursor={{fill: '#ffffff05'}}
                                />
                                <Bar dataKey="sales" fill="#3B82F6" radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Items List */}
                <div className="bg-[#16181D] rounded-lg border border-white/5 p-4 overflow-hidden flex flex-col">
                     <h4 className="text-xs font-medium text-white/60 mb-4">Top Items</h4>
                     <div className="space-y-3 overflow-auto flex-1 pr-1">
                        <ListItem name="Spicy Tuna Roll" price="$14.00" count="124" />
                        <ListItem name="Truffle Pasta" price="$22.00" count="98" />
                        <ListItem name="Wagyu Burger" price="$18.50" count="85" />
                        <ListItem name="Caesar Salad" price="$12.00" count="76" />
                        <ListItem name="Miso Soup" price="$5.00" count="65" />
                     </div>
                </div>
            </div>

        </main>
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <div className={`w-full px-4 py-2.5 flex items-center gap-3 transition-colors cursor-pointer ${active ? 'bg-white/5 border-r-2 border-blue-500 text-white' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>
            {icon}
            <span className="hidden md:block text-xs font-medium">{label}</span>
        </div>
    )
}

function MetricCard({ title, value, trend, icon, isNegative }: { title: string, value: string, trend: string, icon: React.ReactNode, isNegative?: boolean }) {
    return (
        <div className="bg-[#16181D] rounded-lg border border-white/5 p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between text-white/40">
                <span className="text-xs font-medium">{title}</span>
                {icon}
            </div>
            <div className="text-xl font-bold">{value}</div>
            <div className={`text-xs ${isNegative ? 'text-red-400' : 'text-green-400'}`}>
                {trend} <span className="text-white/20 ml-1">vs last week</span>
            </div>
        </div>
    )
}

function ListItem({ name, price, count }: { name: string, price: string, count: string }) {
    return (
        <div className="flex items-center justify-between text-xs">
            <div>
                <div className="text-white/90 font-medium">{name}</div>
                <div className="text-white/40">{price}</div>
            </div>
            <div className="text-white/60">{count} sold</div>
        </div>
    )
}
