'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';
import { untrackProduct } from '@/app/actions/product';
import PriceSparkline from './PriceSparkline';

interface TrackedProduct {
  id: string;
  product_name: string;
  image_url: string;
  search_query: string;
  price_logs: { price: number; recorded_at: string }[];
}

export default function TrackedProductsGrid({ 
  isLoaded, 
  products = [],
  onRemove
}: { 
  isLoaded: boolean; 
  products?: TrackedProduct[];
  onRemove: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
      <AnimatePresence mode="popLayout">
        {(isLoaded ? products : Array(4).fill(null)).map((p, i) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            key={p?.id || `skeleton-${i}`}
            className="glass-card flex flex-col p-6 group border border-slate-800/40 hover:border-indigo-500/30 transition-all duration-300"
          >
            {p ? (
              <>
                <div className="flex gap-5 mb-6">
                  <div className="w-20 h-20 bg-slate-900/50 rounded-xl overflow-hidden p-3 border border-slate-800/50 flex items-center justify-center shrink-0 group-hover:border-indigo-500/20 transition-colors">
                    <AppImage src={p.image_url} alt={p.product_name} width={64} height={64} className="object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                     <div className="flex justify-between items-start gap-2">
                        <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest mb-1 truncate">
                          {p.search_query}
                        </p>
                        <button 
                          onClick={async (e) => {
                             e.stopPropagation();
                             if (!confirm('Stop tracking this product?')) return;
                             const res = await untrackProduct(p.id);
                             if (res.success) onRemove(p.id);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-600 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                        >
                           <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                           </svg>
                        </button>
                     </div>
                     <h4 className="text-xs font-bold text-white line-clamp-2 leading-tight mb-2 group-hover:text-indigo-100 transition-colors">
                        {p.product_name}
                     </h4>
                  </div>
                </div>

                <div className="flex items-end justify-between gap-4 mt-auto">
                   <div className="flex-1">
                      <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-3 opacity-50">Trend Pattern</p>
                      <div className="h-10 w-full opacity-60 group-hover:opacity-100 transition-opacity">
                         <PriceSparkline data={p.price_logs} />
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1 opacity-50">Current</p>
                      <p className="text-lg font-black text-white tracking-tighter price-tag">
                         ₹{((p.price_logs?.[p.price_logs.length-1]?.price) || 0).toLocaleString('en-IN')}
                      </p>
                   </div>
                </div>
              </>
            ) : (
              <div className="space-y-4 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-slate-800/40 rounded-xl" />
                  <div className="flex-1 space-y-2">
                    <div className="h-2 w-20 bg-slate-800/40 rounded" />
                    <div className="h-2 w-full bg-slate-800/40 rounded" />
                  </div>
                </div>
                <div className="h-8 bg-slate-800/20 rounded-xl" />
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
      
      {isLoaded && products.length === 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="col-span-full py-20 text-center glass-card border-dashed border-2 border-slate-800/50"
        >
          <p className="text-xs font-black text-slate-500 uppercase tracking-widest">No products being monitored</p>
          <p className="text-[10px] text-slate-600 mt-2 font-bold uppercase tracking-widest opacity-60">Track a product from search results to see live insights</p>
        </motion.div>
      )}
    </div>
  );
}
