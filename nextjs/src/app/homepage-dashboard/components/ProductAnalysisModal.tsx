'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppImage from '@/components/ui/AppImage';
import PriceHistoryChart from '@/app/product-results/components/PriceHistoryChart';
import PricePredictorCard from '@/app/product-results/components/PricePredictorCard';
import AIReviewAnalysis from '@/app/product-results/components/AIReviewAnalysis';
import { searchProducts } from '@/lib/api/scraper';

interface ProductAnalysisModalProps {
  product: any;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductAnalysisModal({ product, isOpen, onClose }: ProductAnalysisModalProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'reviews'>('stats');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!product) return null;

  const logs = product.price_logs || [];
  const currentPrice = logs.length > 0 ? logs[logs.length - 1].price : 0;
  
  // Logic to determine Buy Links
  const amazonUrl = product.product_id_a ? `https://www.amazon.in/dp/${product.product_id_a}` : null;
  const flipkartUrl = product.product_id_b ? `https://www.flipkart.com/product/p/${product.product_id_b}` : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-[var(--bg-page)] rounded-3xl border border-[var(--border-ui)] shadow-2xl shadow-indigo-500/10 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <header className="p-6 border-b border-[var(--border-ui)] flex items-center justify-between bg-slate-900/20">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0 shadow-inner">
                  <AppImage src={product.image_url} alt={product.product_name} width={60} height={60} className="object-contain" />
                </div>
                <div>
                   <h2 className="text-lg font-black text-[var(--text-main)] leading-tight line-clamp-1">{product.product_name}</h2>
                   <div className="flex gap-2 mt-1">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest border border-indigo-500/20">
                        {product.id ? 'Live Tracked' : 'Historical Data'}
                      </span>
                      <span className="text-[10px] text-[var(--text-muted)] font-bold uppercase tracking-widest flex items-center gap-1">
                         <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></div>
                         Fresh Pulse
                      </span>
                   </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-slate-800/50 flex items-center justify-center text-[var(--text-muted)] hover:text-white hover:bg-red-500/20 transition-all group"
              >
                 <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                 </svg>
              </button>
            </header>

            {/* Sub-Nav */}
            <div className="px-6 py-3 border-b border-[var(--border-ui)] flex items-center gap-1">
               <button 
                onClick={() => setActiveTab('stats')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'stats' ? 'bg-indigo-500 text-white' : 'text-[var(--text-muted)] hover:bg-slate-800'}`}
               >
                 Analysis
               </button>
               <button 
                onClick={() => setActiveTab('reviews')}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'reviews' ? 'bg-indigo-500 text-white' : 'text-[var(--text-muted)] hover:bg-slate-800'}`}
               >
                 Insights
               </button>

               <div className="ml-auto flex gap-3">
                  {amazonUrl && (
                    <a href={amazonUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-[#FF9900]/10 border border-[#FF9900]/20 text-[#FF9900] text-[10px] font-black uppercase tracking-widest hover:bg-[#FF9900] hover:text-white transition-all">
                       Amazon
                    </a>
                  )}
                  {flipkartUrl && (
                    <a href={flipkartUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-[#2874f0]/10 border border-[#2874f0]/20 text-[#2874f0] text-[10px] font-black uppercase tracking-widest hover:bg-[#2874f0] hover:text-white transition-all">
                       Flipkart
                    </a>
                  )}
               </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-900/10 custom-scrollbar">
              {activeTab === 'stats' ? (
                <div className="space-y-6">
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <PricePredictorCard 
                        currentPrice={currentPrice} 
                        history={logs.map((l: any) => ({ price: l.price, timestamp: l.recorded_at }))} 
                      />
                      <div className="glass-card p-6 border border-[var(--border-ui)]">
                         <h3 className="text-xs font-black text-[var(--text-main)] uppercase tracking-widest mb-4">Price Volatility</h3>
                         <PriceHistoryChart priceLogs={logs} isTracked={true} />
                      </div>
                   </div>

                   <div className="glass-card p-6 border-dashed border-2 border-[var(--border-ui)] text-center opacity-60">
                      <p className="text-[10px] text-[var(--text-muted)] font-black uppercase tracking-[0.2em]">Next Refresh expected in 4 hours</p>
                   </div>
                </div>
              ) : (
                <div className="space-y-6">
                   <AIReviewAnalysis reviews={product.ai_metadata?.reviews} />
                   {!product.ai_metadata?.reviews && (
                     <div className="py-20 text-center glass-card border-dashed border-2 border-[var(--border-ui)]">
                        <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-4 border border-indigo-500/20">
                          <svg className="w-6 h-6 text-indigo-400 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </div>
                        <p className="text-xs font-black text-[var(--text-main)] uppercase tracking-widest">Generating AI Synthesis</p>
                        <p className="text-[10px] text-[var(--text-muted)] mt-2 font-bold opacity-60">Scraping global reviews for verified consensus...</p>
                     </div>
                   )}
                </div>
              )}
            </div>

            {/* Footer */}
            <footer className="p-4 border-t border-[var(--border-ui)] bg-slate-950/20 flex justify-between items-center">
               <div className="text-[10px] text-[var(--text-muted)] font-black uppercase tracking-tighter">
                  SmartCart Predictive Engine Alpha v0.4
               </div>
               <div className="flex items-center gap-4">
                  <span className="text-[10px] text-[var(--text-muted)] font-bold italic">
                    All prices are snapshots and subject to store availability.
                  </span>
                  <button 
                    onClick={onClose}
                    className="px-6 py-2 rounded-xl bg-white text-slate-950 text-xs font-black uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all shadow-lg"
                  >
                    Got it
                  </button>
               </div>
            </footer>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
