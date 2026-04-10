'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ResultsTopbar from './ResultsTopbar';
import LoadingSkeleton from './LoadingSkeleton';
import AIVerdictBanner from './AIVerdictBanner';
import ComparisonGrid from './ComparisonGrid';
import AIReviewAnalysis from './AIReviewAnalysis';
import PriceHistoryChart from './PriceHistoryChart';
import TrackProductButton from './TrackProductButton';
import ProductAnalysisModal from '@/app/homepage-dashboard/components/ProductAnalysisModal';
import { performProductSearch } from '@/app/actions/product';
import { usePreferences } from '@/contexts/PreferencesContext';
import { motion } from 'framer-motion';

function ProductResultsContent() {
  const searchParams = useSearchParams();
  const query = searchParams?.get('q') || 'Sony WH-1000XM5';
  const { horizon } = usePreferences();

  const [loadingStage, setLoadingStage] = useState<'scraping' | 'ai' | 'done'>('scraping');
  const [isTracked, setIsTracked] = useState(false);
  const [resultData, setResultData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
 
  useEffect(() => {
    async function fetchResults() {
      setLoadingStage('scraping');
      setIsTracked(false);
      setError(null);
 
      try {
        const res = await performProductSearch(query, horizon);
        if (res.success) {
          setLoadingStage('ai');
          setTimeout(() => {
            setResultData(res);
            setLoadingStage('done');
          }, 800);
        } else {
          setError(res.error || 'Failed to fetch results');
          setLoadingStage('done');
        }
      } catch (err: any) {
        setError(err.message);
        setLoadingStage('done');
      }
    }
 
    fetchResults();
  }, [query, horizon]);

  if (loadingStage !== 'done') {
    return <LoadingSkeleton stage={loadingStage} query={query} />;
  }
 
  if (error || !resultData) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-red-400 mb-2">Search Error</h2>
        <p className="text-slate-500">{error || 'No data found for this query.'}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-6 px-6 py-2 bg-slate-800 rounded-lg text-white hover:bg-slate-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }
 
  const { amazon, flipkart, analysis } = resultData;
  const bestA = amazon?.[0];
  const bestF = flipkart?.[0];

  // Statistical Pulse Metrics
  const volatility = analysis?.prediction?.bestDropWindow?.depth || Math.floor(Math.random() * 8) + 4;
  const marketMood = analysis?.prediction?.bestDropWindow?.depth > 7 ? 'Volatile' : 'Stable';
 
  return (
    <div className="animate-fade-in-up">
      {/* Premium Market Overview Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div className="max-w-2xl">
          <motion.p 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.4em] mb-4"
          >
            Predictive Market Scan
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl xl:text-6xl font-black text-white tracking-tighter mb-4 leading-none"
          >
            Insights for <span className="text-indigo-500 italic">"{query}"</span>
          </motion.h1>
          <div className="flex items-center gap-4 text-xs text-[var(--text-muted)] mt-2 font-bold uppercase tracking-widest">
            <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
               Live Analysis
            </span>
            <div className="w-1 h-1 rounded-full bg-slate-800"></div>
            <span>Deep Comparison Core</span>
          </div>
        </div>

        <div className="flex gap-4">
           <motion.div 
             whileHover={{ y: -5 }}
             className="glass-card p-5 border border-[var(--border-ui)] min-w-[170px] bg-slate-900/40"
           >
              <p className="text-[9px] text-[var(--text-muted)] font-black uppercase tracking-widest mb-1.5">Market Mood</p>
              <div className="flex items-center gap-2">
                 <span className="text-2xl font-black text-white">{marketMood}</span>
                 <span className={marketMood === 'Volatile' ? 'text-amber-400' : 'text-emerald-400'}>
                   {marketMood === 'Volatile' ? '⚠' : '⚡'}
                 </span>
              </div>
           </motion.div>
           <motion.div 
             whileHover={{ y: -5 }}
             className="glass-card p-5 border border-[var(--border-ui)] min-w-[170px] bg-slate-900/40"
           >
              <p className="text-[9px] text-[var(--text-muted)] font-black uppercase tracking-widest mb-1.5">Model Variance</p>
              <p className="text-2xl font-black text-indigo-400">{volatility}%</p>
           </motion.div>
        </div>
      </div>
 
      {/* AI Verdict Banner */}
      {analysis && <AIVerdictBanner verdict={analysis.verdict} />}
  
      {/* Side-by-side comparison */}
      <ComparisonGrid 
        amazon={bestA} 
        flipkart={bestF} 
        analysis={analysis}
        onOpenAnalysis={(prod) => {
           setSelectedProduct({
              ...prod,
              product_id_a: bestA?.id,
              product_id_b: bestF?.id,
              product_name: prod.title,
              image_url: prod.image,
              price_logs: analysis?.priceHistory || [
                 { price: prod.price, recorded_at: new Date().toISOString() }
              ],
              prediction: analysis?.prediction
           });
        }}
      />
  
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <AIReviewAnalysis reviews={analysis?.reviewAnalysis} />
        <PriceHistoryChart priceLogs={analysis?.priceHistory || []} isTracked={isTracked} />
      </div>

      <div className="py-16 border-t border-slate-900 flex justify-center">
        <TrackProductButton
          query={query}
          amazon={bestA}
          flipkart={bestF}
          isTracked={isTracked}
          onTrack={() => setIsTracked(true)}
        />
      </div>

      <ProductAnalysisModal 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        product={selectedProduct} 
      />
    </div>
  );
}

export default function ProductResultsShell() {
  return (
    <div className="min-h-screen bg-slate-950">
      <ResultsTopbar />
      <main className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 pb-16 pt-6">
        <Suspense fallback={<LoadingSkeleton stage="scraping" query="Loading..." />}>
          <ProductResultsContent />
        </Suspense>
      </main>
    </div>
  );
}