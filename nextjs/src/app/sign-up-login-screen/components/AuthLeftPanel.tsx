'use client';

import React from 'react';
import { motion } from 'framer-motion';

const comparisonPreview = [
  {
    id: 'prev-sony',
    name: 'Sony WH-1000XM5',
    siteA: { name: 'Amazon', price: '₹27,990', rating: 4.6 },
    siteB: { name: 'Flipkart', price: '₹24,990', rating: 4.4 },
    verdict: 'Buy from Flipkart',
    savings: '₹3,000',
  },
  {
    id: 'prev-ipad',
    name: 'iPad Air 11" M2',
    siteA: { name: 'Amazon', price: '₹49,900', rating: 4.8 },
    siteB: { name: 'Flipkart', price: '₹51,900', rating: 4.7 },
    verdict: 'Buy from Amazon',
    savings: '₹2,000',
  },
];

export default function AuthLeftPanel() {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-slate-950 flex-col justify-between p-16 relative overflow-hidden border-r border-slate-900">
      {/* Structural Accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.08),transparent_70%)]" />
      <div className="absolute top-0 right-0 w-px h-full bg-slate-900/40" />

      {/* Top content */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10"
      >
        <div className="inline-flex items-center gap-3 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-5 py-2.5 mb-10 backdrop-blur-3xl">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Alpha Terminal Stream</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black text-white leading-[0.85] tracking-tighter mb-6 uppercase">
          Eliminate <br />
          <span className="text-slate-600 italic">Market Noise.</span>
        </h1>
        <p className="text-slate-500 text-sm font-bold leading-relaxed max-w-xs uppercase tracking-tight">
          SmartCart deploys real-time scrapers to monitor the retail mesh, delivering proprietary AI verdicts at high frequency.
        </p>
      </motion.div>

      {/* Comparison preview cards */}
      <div className="relative z-10 space-y-5">
        <p className="text-[10px] text-slate-700 font-black uppercase tracking-[0.3em] mb-4">Market Telemetry Live</p>
        {comparisonPreview.map((item, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
            key={item.id} 
            className="glass-card p-6 border-slate-800/40 opacity-80"
          >
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-[11px] font-black text-white uppercase tracking-wider">{item.name}</h4>
              <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest px-2 py-0.5 bg-emerald-500/10 rounded-full">Optimal</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/50">
                 <p className="text-[8px] text-slate-600 font-black uppercase tracking-widest mb-1">{item.siteA.name}</p>
                 <p className="text-sm font-black text-slate-300">{item.siteA.price}</p>
              </div>
              <div className="p-3 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
                 <p className="text-[8px] text-indigo-400 font-black uppercase tracking-widest mb-1">{item.siteB.name}</p>
                 <p className="text-sm font-black text-white">{item.siteB.price}</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-slate-800/40">
              <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest italic leading-none">AI Insight: {item.verdict}</span>
              <span className="text-[10px] font-black text-indigo-400">-{item.savings}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Footer Meta */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 flex gap-8 border-t border-slate-900 pt-10"
      >
        {[
          { label: 'Latency', value: '0.1s' },
          { label: 'Scraped', value: '5.4M' },
          { label: 'Uptime', value: '99.9%' },
        ].map((stat, i) => (
          <div key={i}>
            <p className="text-xl font-black text-white tracking-tighter">{stat.value}</p>
            <p className="text-[8px] text-slate-600 font-black uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}