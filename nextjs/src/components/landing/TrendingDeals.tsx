'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import AppImage from '@/components/ui/AppImage';
import PriceSparkline from '@/app/homepage-dashboard/components/PriceSparkline';

export default function TrendingDeals({ products = [] }: { products: any[] }) {
  const router = useRouter();
  if (products.length === 0) return null;

  return (
    <section id="trending" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <h2 className="text-sm font-black text-emerald-400 uppercase tracking-widest mb-4">Real-Time Market Data</h2>
            <p className="text-4xl md:text-5xl font-black text-[var(--text-main)] tracking-tighter">Trending Deals Today</p>
          </div>
          <p className="text-[var(--text-muted)] font-bold max-w-sm text-sm">
            Live prices fetched from major retailers. See the comparison and AI trend before you buy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p, i) => {
            const amazon = p.amazon?.[0];
            const flipkart = p.flipkart?.[0];
            
            if (!amazon && !flipkart) return null;

            const bestPrice = Math.min(...[amazon?.price, flipkart?.price].filter(Boolean) as number[]);
            const bestSite = amazon?.price === bestPrice ? 'Amazon' : 'Flipkart';
            
            // Generate dummy sparkline data for landing page demo if real logs aren't available
            const demoSparkline = [bestPrice * 1.05, bestPrice * 1.03, bestPrice * 1.08, bestPrice * 1.02, bestPrice * 0.98, bestPrice * 0.95, bestPrice];

            return (
              <div key={i} className="glass-card group p-6 border border-[var(--border-ui)] hover:border-indigo-500/30 transition-all flex flex-col h-full">
                <div className="relative aspect-square rounded-2xl bg-[var(--skeleton-bg)] p-8 mb-6 flex items-center justify-center border border-[var(--border-ui)] overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                   <AppImage 
                    src={amazon?.image || flipkart?.image || ''} 
                    alt={amazon?.title || ''} 
                    width={200} 
                    height={200} 
                    className="object-contain group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded bg-indigo-500 text-white text-[10px] font-black shadow-lg uppercase">
                    Best: {bestSite}
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-md font-black text-[var(--text-main)] mb-2 line-clamp-2 tracking-tight group-hover:text-indigo-400 transition-colors">
                    {amazon?.title || flipkart?.title}
                  </h3>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div>
                        <p className="text-[10px] text-[var(--text-muted)] font-black uppercase mb-1">Live Price</p>
                        <p className="text-2xl font-black text-emerald-400 font-mono tracking-tighter">₹{bestPrice.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex-1 h-10 w-full pt-2">
                        <PriceSparkline data={demoSparkline} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[var(--border-ui)]">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-[var(--text-muted)] font-black uppercase">Amazon</span>
                        <span className="text-sm font-bold text-[var(--text-main)]">₹{amazon?.price?.toLocaleString('en-IN') || 'N/A'}</span>
                    </div>
                    <div className="flex flex-col text-right">
                        <span className="text-[10px] text-[var(--text-muted)] font-black uppercase">Flipkart</span>
                        <span className="text-sm font-bold text-[var(--text-main)]">₹{flipkart?.price?.toLocaleString('en-IN') || 'N/A'}</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => router.push(`/product-results?q=${encodeURIComponent(amazon?.title || flipkart?.title || '')}`)}
                  className="mt-8 w-full py-3 rounded-xl bg-[var(--bg-page)] border border-[var(--border-ui)] text-[var(--text-main)] text-xs font-black hover:bg-[var(--bg-card-hover)] hover:border-indigo-500/30 transition-all uppercase tracking-widest"
                >
                  View Prediction
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
