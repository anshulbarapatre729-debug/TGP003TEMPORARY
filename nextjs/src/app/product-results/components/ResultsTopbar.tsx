'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function ResultsTopbar() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/product-results?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-2xl border-b border-slate-800/50 h-16">
      <div className="max-w-screen-2xl mx-auto px-6 h-full flex items-center justify-between gap-6">
        
        <div className="flex items-center gap-6">
          <button
            onClick={() => router.push('/homepage-dashboard')}
            className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors group"
            suppressHydrationWarning
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="group-hover:-translate-x-1 transition-transform">
              <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                 <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
            </div>
            <span className="text-sm font-black text-white hidden md:inline tracking-tighter">
              Smart<span className="text-indigo-400">Cart</span>
            </span>
          </button>
          <div className="w-[1px] h-6 bg-slate-800" />
        </div>

        <div className="flex-1 max-w-xl">
           <form onSubmit={handleSearch} className="relative group/form">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                 <svg className="w-4 h-4 text-slate-500 group-focus-within/form:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
                    <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                 </svg>
              </div>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products & analytics..."
                  className="w-full h-11 bg-slate-900/50 border border-slate-800 rounded-xl pl-11 pr-4 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all focus:bg-slate-900 focus:ring-4 focus:ring-indigo-500/5"
                  suppressHydrationWarning
                />
           </form>
        </div>

        <div className="flex items-center gap-4">
           <motion.div 
             whileHover={{ scale: 1.05 }}
             className="hidden sm:flex w-9 h-9 rounded-full bg-slate-900 border border-slate-800 items-center justify-center cursor-pointer shadow-xl"
           >
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
           </motion.div>
        </div>
      </div>
    </header>
  );
}
