'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function DashboardAnalytics({ products = [] }: { products?: any[] }) {
  const analytics = React.useMemo(() => {
    if (products.length === 0) return null;

    let totalVolatility = 0;
    let productsWithDrops = 0;
    let buySignals = 0;

    products.forEach(p => {
      const logs = p.price_logs || [];
      if (logs.length > 1) {
        const prices = logs.map((l: any) => l.price);
        const current = prices[prices.length - 1];
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        
        // Volatility = % difference between high and low
        const vol = max > 0 ? ((max - min) / max) * 100 : 0;
        totalVolatility += vol;
        
        if (current < max) productsWithDrops++;
        // Buy signal if price is within 5% of historical low
        if (current <= min * 1.05) buySignals++;
      }
    });

    const avgVolatility = totalVolatility / products.length;
    const marketMood = buySignals / products.length > 0.4 ? 'Optimistic' : 'Cautious';

    return {
      avgVolatility,
      productsWithDrops,
      buySignals,
      marketMood,
      pulseWidth: Math.min((buySignals / products.length) * 100, 100) || 0
    };
  }, [products]);

  if (!analytics) return null;

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Market Mood Card */}
      <div className="glass-card p-6 border border-[var(--border-ui)] relative overflow-hidden">
         <div className="absolute top-0 right-0 p-4 opacity-10">
            <svg width="60" height="60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
         </div>
         
         <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-xs font-black text-[var(--text-main)] uppercase tracking-[0.2em]">Market Pulse</h3>
         </div>

         <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-black text-white">{analytics.marketMood}</span>
            <span className="text-[10px] text-[var(--text-muted)] font-black uppercase tracking-widest">({analytics.buySignals} Buy Signals)</span>
         </div>
         <p className="text-xs text-[var(--text-muted)] mb-6 font-medium">Aggregate signal based on historical floor prices and volatility.</p>

         <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${analytics.pulseWidth}%` }}
               className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
            />
         </div>
      </div>

      {/* Volatility Card */}
      <div className="glass-card p-6 border border-[var(--border-ui)]">
         <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <h3 className="text-xs font-black text-[var(--text-main)] uppercase tracking-[0.2em]">Statistical Volatility</h3>
         </div>

         <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-[var(--border-ui)]">
               <p className="text-[10px] text-[var(--text-muted)] font-black uppercase tracking-tighter mb-1">Avg Variance</p>
               <p className="text-lg font-black text-indigo-400">{analytics.avgVolatility.toFixed(1)}%</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-[var(--border-ui)]">
               <p className="text-[10px] text-[var(--text-muted)] font-black uppercase tracking-tighter mb-1">Value Dip Items</p>
               <p className="text-lg font-black text-emerald-400">{analytics.productsWithDrops}</p>
            </div>
         </div>

         <div className="mt-4 p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
            <p className="text-[10px] text-indigo-300 font-bold leading-tight italic">
              "Statistical analysis suggests that {analytics.avgVolatility > 10 ? 'high' : 'stable'} market variance is providing {analytics.buySignals > 1 ? 'excellent' : 'limited'} entry points today."
            </p>
         </div>
      </div>
    </div>
  );
}
