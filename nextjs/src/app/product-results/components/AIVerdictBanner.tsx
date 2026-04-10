'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AIVerdictBannerProps {
  verdict?: string;
}

export default function AIVerdictBanner({ verdict }: AIVerdictBannerProps) {
  if (!verdict) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card mb-12 p-1 border-none relative group overflow-hidden"
    >
      {/* Animated Gradient Border Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 animate-gradient-xy opacity-20" />
      
      <div className="relative bg-slate-950/90 rounded-[inherit] p-8 flex flex-col md:flex-row items-center gap-8">
        <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center shrink-0 shadow-2xl shadow-indigo-500/40 relative">
           <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
           </svg>
           {/* Glow pulse */}
           <div className="absolute inset-0 rounded-2xl bg-indigo-400 animate-ping opacity-20" />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">Proprietary AI Engine</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <h2 className="text-xl font-black text-white tracking-tight leading-tight mb-2">
            The SmartCart <span className="text-indigo-400 italic">Final Verdict</span>
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed font-medium">
            {verdict}
          </p>
        </div>

        <div className="shrink-0 flex flex-col items-center">
           <div className="text-[40px] font-black text-indigo-500/20 tracking-tighter leading-none mb-1">
              98%
           </div>
           <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none">Confidence</span>
        </div>
      </div>
    </motion.div>
  );
}
