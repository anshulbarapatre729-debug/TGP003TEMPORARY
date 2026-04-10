'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AIReviewAnalysisProps {
  reviews?: {
    positives: string[];
    negatives: string[];
    consensus: string;
  };
}

export default function AIReviewAnalysis({ reviews }: AIReviewAnalysisProps) {
  if (!reviews) return null;

  return (
    <div className="glass-card p-8 border border-slate-800/50 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
        <h3 className="text-xs font-black text-white uppercase tracking-[0.4em]">
          Synthesized Sentiment Analysis
        </h3>
      </div>

      <div className="flex-1 space-y-8">
        {/* Consensus */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/60 relative group">
           <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
           </div>
           <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-2 opacity-50">Market Consensus</p>
           <p className="text-sm text-slate-200 leading-relaxed font-medium italic">
             "{reviews.consensus}"
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Positives */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Strengths</span>
              <div className="flex-1 h-[1px] bg-emerald-500/10" />
            </div>
            <div className="space-y-2">
              {reviews.positives.map((p, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10 group hover:bg-emerald-500/10 transition-colors"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                  <span className="text-[11px] font-bold text-emerald-100 group-hover:text-white transition-colors">{p}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Negatives */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Pain Points</span>
              <div className="flex-1 h-[1px] bg-rose-500/10" />
            </div>
            <div className="space-y-2">
              {reviews.negatives.map((n, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="flex items-center gap-3 p-3 rounded-xl bg-rose-500/5 border border-rose-500/10 group hover:bg-rose-500/10 transition-colors"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"></div>
                  <span className="text-[11px] font-bold text-rose-100 group-hover:text-white transition-colors">{n}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
