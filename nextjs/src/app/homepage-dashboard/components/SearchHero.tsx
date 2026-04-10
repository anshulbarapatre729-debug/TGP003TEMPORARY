'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function SearchHero() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/product-results?q=${encodeURIComponent(query.trim())}`);
  };

  const suggestions = [
    'Sony WH-1000XM5',
    'iPhone 16 Pro',
    'Samsung 65" QLED',
    'Nike Air Max 270',
  ];

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
        {/* Status indicator */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8 backdrop-blur-md"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          <span className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Alpha Terminal Deployment</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-[0.95] mb-6"
        >
          Command your <br className="hidden md:block" />
          <span className="italic text-slate-500">shopping experience.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 font-bold mb-12 max-w-lg mx-auto leading-relaxed text-sm"
        >
          Deploy the SmartCart scraper engine to aggregate live market data and predict optimal floor thresholds.
        </motion.p>

        {/* Search Terminal */}
        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSearch} 
          className="relative max-w-2xl mx-auto group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur opacity-20 group-focus-within:opacity-40 transition-opacity" />
          
          <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-2xl p-1.5 pr-2 focus-within:border-indigo-500/50 transition-all shadow-3xl">
            <div className="pl-5 pr-2">
              <svg className="w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth={2.5} />
                <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" />
              </svg>
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Inject product or brand query..."
              className="flex-1 bg-transparent border-none outline-none text-white font-bold placeholder-slate-700 py-3 text-lg"
            />
            <button
               type="submit"
               className="bg-white text-slate-950 px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-400 transition-all active:scale-95 shadow-2xl"
            >
              Initialize comparison
            </button>
          </div>
        </motion.form>

        {/* Rapid Suggestions */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
           {suggestions.map((s, i) => (
             <button 
               key={i}
               onClick={() => {
                 setQuery(s);
                 router.push(`/product-results?q=${encodeURIComponent(s)}`);
               }}
               className="px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 text-[10px] font-black text-slate-500 uppercase tracking-widest hover:border-indigo-500/30 hover:text-indigo-400 transition-all hover:bg-slate-900"
             >
               {s}
             </button>
           ))}
        </motion.div>
      </div>
    </section>
  );
}
