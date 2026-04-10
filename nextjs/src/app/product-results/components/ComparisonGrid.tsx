'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import { motion } from 'framer-motion';

interface ComparisonGridProps {
  amazon?: any;
  flipkart?: any;
  analysis?: any;
  onOpenAnalysis?: (product: any) => void;
}

export default function ComparisonGrid({ 
  amazon, 
  flipkart, 
  analysis,
  onOpenAnalysis
}: ComparisonGridProps) {
  if (!amazon && !flipkart) return null;

  const bestPrice = Math.min(...[amazon?.price, flipkart?.price].filter(Boolean) as number[]);
  
  const mergedSpecs = React.useMemo(() => {
    const raw = [...(amazon?.specs || []), ...(flipkart?.specs || [])];
    const unique = new Map();
    raw.forEach(s => {
      const parts = String(s).split(':');
      if (parts.length >= 2) {
        const k = parts[0].trim();
        const v = parts.slice(1).join(':').trim();
        if (k && v && !unique.has(k)) unique.set(k, v);
      }
    });
    return Array.from(unique.entries()).slice(0, 8).map(([label, value]) => ({ label, value }));
  }, [amazon?.specs, flipkart?.specs]);

  const SiteCard = ({ 
    data, 
    siteName, 
    isWinner 
  }: { 
    data?: any; 
    siteName: string; 
    isWinner: boolean 
  }) => {
    const isAvailable = !!data;

    return (
      <div className={`glass-card relative flex flex-col p-6 transition-all h-full ${
        isWinner ? 'border-emerald-500/30' : 'border-slate-800/50'
      }`}>
        {isWinner && isAvailable && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <span className="bg-emerald-500 text-white text-[9px] font-black tracking-[0.2em] px-4 py-1.5 rounded-full shadow-xl uppercase italic">
              ⚡ BEST DEAL
            </span>
          </div>
        )}

        {/* Store Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${
               siteName === 'Amazon' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'
             }`}>
                {siteName[0]}
             </div>
             <div>
               <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-0.5">PLATFORM</p>
               <p className="text-sm font-black text-white">{siteName}</p>
             </div>
          </div>
          <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
            isAvailable && data.stock !== false ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/10' : 'bg-red-500/10 text-red-400 border-red-500/10'
          }`}>
            {isAvailable && data.stock !== false ? '✓ IN STOCK' : '✗ OUT OF STOCK'}
          </span>
        </div>

        {/* Product Visual */}
        <div className="aspect-[4/3] w-full rounded-xl bg-slate-900/30 p-6 flex items-center justify-center border border-slate-800/50 mb-6 group overflow-hidden">
          {isAvailable ? (
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="relative w-full h-full flex items-center justify-center transition-transform"
            >
              <AppImage src={data.image} alt={data.title} width={200} height={160} className="object-contain max-h-full" />
            </motion.div>
          ) : (
             <div className="text-center opacity-30">
                <p className="text-[10px] font-black uppercase tracking-widest">Inventory Gap</p>
             </div>
          )}
        </div>

        {isAvailable ? (
          <div className="flex-1 flex flex-col">
            <h4 className="text-[10px] font-bold text-slate-300 mb-4 line-clamp-2 leading-relaxed opacity-80 h-8">
              {data.title}
            </h4>
            
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className={`text-4xl font-black tracking-tighter ${isWinner ? 'text-emerald-400' : 'text-white'}`}>
                  ₹{data.price.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-slate-500 line-through font-bold opacity-50">₹{data.originalPrice?.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-[9px] text-indigo-400 font-black mt-1 uppercase tracking-widest italic leading-none">
                 SAVING DETECTED: {data.discount || 'TOP PRICE'}
              </p>
            </div>

            {/* High-density metadata cards */}
            <div className="grid grid-cols-2 gap-3 mb-8">
               <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest mb-1.5 opacity-50">RATING</p>
                  <div className="flex items-center gap-1.5">
                     <span className="text-amber-400 text-xs">★</span>
                     <span className="text-xs font-black text-white">{data.rating || '4.2'}</span>
                  </div>
               </div>
               <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
                  <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest mb-1.5 opacity-50">SHIPPING</p>
                  <p className="text-[9px] font-black text-indigo-400 uppercase tracking-tighter leading-none">
                    {data.delivery || 'FAST PRIME'}
                  </p>
               </div>
            </div>

            <div className="flex flex-col gap-3 mt-auto">
               <button 
                 onClick={() => onOpenAnalysis?.(data)}
                 className="w-full py-3.5 rounded-xl border border-indigo-500/20 text-indigo-400 text-[9px] font-black hover:bg-indigo-500/10 transition-all uppercase tracking-[0.2em]"
               >
                 Detailed Analysis
               </button>
               <a 
                 href={data.url} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className={`btn-premium w-full text-center flex items-center justify-center ${
                   !isWinner && 'bg-slate-100 text-slate-950 hover:bg-white after:via-slate-950/20'
                 }`}
               >
                 Buy on {siteName}
               </a>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-900/20 rounded-xl border border-dashed border-slate-800">
             <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest">Listing Unavailable</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="mb-12 space-y-8">
      {/* Side-by-side Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[580px]">
        <SiteCard data={amazon} siteName="Amazon" isWinner={amazon?.price === bestPrice} />
        <SiteCard data={flipkart} siteName="Flipkart" isWinner={flipkart?.price === bestPrice} />
      </div>

      {/* Specifications Table */}
      {mergedSpecs.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-10 border border-slate-800/50"
        >
          <div className="flex items-center gap-3 mb-12">
             <div className="w-1.5 h-6 bg-indigo-500 rounded-full"></div>
             <h3 className="text-xs font-black text-white uppercase tracking-[0.4em]">
                Verified Technical Core
             </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
            {mergedSpecs.map((s, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center py-4 border-b border-slate-800/40 group"
              >
                <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest group-hover:text-slate-300 transition-colors">
                  {s.label}
                </span>
                <span className="text-xs font-black text-slate-200 group-hover:text-indigo-400 transition-colors">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
