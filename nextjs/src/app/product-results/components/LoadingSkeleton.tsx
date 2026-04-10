'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STAGES = [
  { id: 'scraping', label: 'Retailer Connectivity', sub: 'Scanning Amazon & Flipkart nodes...' },
  { id: 'aggregating', label: 'Data Aggregation', sub: 'Syncing multi-store price points...' },
  { id: 'analyzing', label: 'Neural Analysis', sub: 'SmartCart AI evaluating market trends...' },
  { id: 'finalizing', label: 'Hyper-Logic', sub: 'Finalizing interactive dashboard...' }
];

export default function LoadingSkeleton({ query, stage }: { query: string; stage?: any }) {
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStageIdx(prev => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Dynamic Progress Header */}
      <div className="glass-card p-10 mb-10 border border-slate-800/40 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1.5 h-6 bg-indigo-500 rounded-full animate-pulse" />
              <h2 className="text-xs font-black text-white uppercase tracking-[0.4em]">Live Intelligence Feed</h2>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter mb-2">
              Processing <span className="text-indigo-500">"{query}"</span>
            </h1>
            <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">{STAGES[stageIdx].sub}</p>
          </div>
          
          <div className="md:text-right">
             <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-3">System Load</div>
             <div className="flex gap-1 md:justify-end">
                {STAGES.map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      backgroundColor: i <= stageIdx ? '#6366f1' : '#1e293b',
                      opacity: i <= stageIdx ? 1 : 0.3
                    }}
                    className="w-10 h-1 rounded-full"
                  />
                ))}
             </div>
             <p className="text-xs font-black text-indigo-400 mt-3 uppercase tracking-widest">{STAGES[stageIdx].label}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Product Skeleton */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card h-[380px] animate-pulse border border-slate-800/20" />
          <div className="grid grid-cols-2 gap-8">
             <div className="glass-card h-[300px] animate-pulse border border-slate-800/10" />
             <div className="glass-card h-[300px] animate-pulse border border-slate-800/10" />
          </div>
        </div>

        {/* Sidebar/Details Skeleton */}
        <div className="space-y-8">
          <div className="glass-card h-[180px] animate-pulse border border-slate-800/20" />
          <div className="glass-card h-[500px] animate-pulse border border-slate-800/10" />
        </div>
      </div>
    </div>
  );
}
