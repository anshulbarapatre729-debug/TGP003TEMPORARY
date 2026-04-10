'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface DashboardStatsProps {
  isLoaded: boolean;
  products: any[];
}

export default function DashboardStats({ isLoaded, products }: DashboardStatsProps) {
  const totalTracked = products.length;
  const priceDrops = products.filter(p => {
    const logs = p.price_logs || [];
    if (logs.length < 2) return false;
    return (logs[logs.length-1]?.price || Infinity) < (logs[logs.length-2]?.price || 0);
  }).length;
  
  const potentialSavings = products.reduce((acc, p) => {
    const currentPrice = p.price_logs?.[p.price_logs.length - 1]?.price || 0;
    const initialPrice = p.price_logs?.[0]?.price || currentPrice;
    return acc + Math.max(0, initialPrice - currentPrice);
  }, 0);

  const stats = [
    { label: 'Total Tracked', value: totalTracked, icon: '📦', color: 'indigo' },
    { label: 'Live Price Drops', value: priceDrops, icon: '📉', color: 'emerald' },
    { label: 'Market Savings', value: `₹${potentialSavings.toLocaleString('en-IN')}`, icon: '💰', color: 'amber' },
    { label: 'Model Accuracy', value: '94.2%', icon: '🎯', color: 'rose' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {stats.map((s, i) => (
        <motion.div
           key={i}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: i * 0.1 }}
           className="glass-card p-6 border border-slate-800/50 group hover:border-indigo-500/30 transition-all cursor-default relative overflow-hidden"
        >
           <div className="flex items-center justify-between mb-4 relative z-10">
              <span className="text-2xl">{s.icon}</span>
              <div className="flex gap-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                 <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              </div>
           </div>
           <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1 relative z-10">{s.label}</p>
           <h3 className="text-2xl font-black text-white tracking-tighter group-hover:text-indigo-400 transition-colors relative z-10">
              {isLoaded ? s.value : '---'}
           </h3>
           <div className="mt-4 w-full h-1 bg-slate-900 rounded-full overflow-hidden relative z-10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: isLoaded ? '100%' : '0%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={`h-full bg-indigo-500 opacity-60`}
              />
           </div>
           {/* Background decorative pulse */}
           <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all" />
        </motion.div>
      ))}
    </div>
  );
}
