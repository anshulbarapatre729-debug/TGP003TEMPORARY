'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ACTIVITIES = [
  { id: 'a1', type: 'price_drop', product: 'Sony WH-1000XM5', detail: 'Dropped ₹1,499 at Amazon', time: '2m ago', icon: '📉', color: 'emerald' },
  { id: 'a2', type: 'verdict', product: 'iPad Air M2', detail: 'Final Rating: 94% (Buy Now)', time: '18m ago', icon: '🤖', color: 'indigo' },
  { id: 'a3', type: 'alert', product: 'Samsung QN90', detail: 'Extreme Volatility Detected', time: '1h ago', icon: '🔔', color: 'amber' },
  { id: 'a4', type: 'compare', product: 'Nike Air Max', detail: 'Scanned 4 platforms', time: '3h ago', icon: '⚡', color: 'purple' },
  { id: 'a5', type: 'track', product: 'MacBook Air M3', detail: 'Sensor deployed successfully', time: '5h ago', icon: '👁️', color: 'sky' },
];

export default function RecentActivity({ isLoaded }: { isLoaded: boolean }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-sm font-black text-white uppercase tracking-[0.3em]">
          Activity Stream
        </h2>
        <div className="flex items-center gap-2">
           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
           <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Live</span>
        </div>
      </div>

      <div className="glass-card flex-1 p-0 overflow-hidden border-slate-800/50">
        <div className="divide-y divide-slate-800/40">
          {!isLoaded ? (
             Array(5).fill(0).map((_, i) => (
                <div key={i} className="p-5 flex gap-4 animate-pulse opacity-50">
                   <div className="w-10 h-10 rounded-full bg-slate-800" />
                   <div className="flex-1 space-y-2">
                      <div className="h-2 bg-slate-800 rounded w-1/2" />
                      <div className="h-2 bg-slate-800 rounded w-3/4" />
                   </div>
                </div>
             ))
          ) : (
             ACTIVITIES.map((a, i) => (
                <motion.div
                  initial={{ opacity:0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={a.id}
                  className="p-5 flex items-start gap-4 hover:bg-slate-900/40 transition-colors group cursor-default"
                >
                  <div className={`w-10 h-10 rounded-2xl bg-${a.color}-500/10 border border-${a.color}-500/20 flex items-center justify-center text-lg shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-${a.color}-500/5`}>
                    {a.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-xs font-black text-white truncate leading-tight tracking-tight">
                        {a.product}
                      </p>
                      <span className="text-[9px] font-bold text-slate-600 uppercase shrink-0">
                        {a.time}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium leading-normal">
                      {a.detail}
                    </p>
                  </div>
                </motion.div>
             ))
          )}
        </div>
        
        <button className="w-full py-4 text-[10px] font-black text-slate-500 hover:text-indigo-400 uppercase tracking-[0.2em] transition-colors border-t border-slate-800/40 bg-slate-900/20">
           View Audit Logs →
        </button>
      </div>
    </div>
  );
}
