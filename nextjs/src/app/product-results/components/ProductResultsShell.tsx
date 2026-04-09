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
import { MOCK_PRODUCT_DATA } from '../data/mockProductData';

function ProductResultsContent() {
  const searchParams = useSearchParams();
  const query = searchParams?.get('q') || 'Sony WH-1000XM5';

  const [loadingStage, setLoadingStage] = useState<'scraping' | 'ai' | 'done'>('scraping');
  const [isTracked, setIsTracked] = useState(false);

  useEffect(() => {
    setLoadingStage('scraping');
    setIsTracked(false);

    // BACKEND INTEGRATION: Concurrent scraping API calls for Website A and Website B
    const t1 = setTimeout(() => setLoadingStage('ai'), 1800);
    // BACKEND INTEGRATION: LLM API call for review summary and verdict
    const t2 = setTimeout(() => setLoadingStage('done'), 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [query]);

  const product = MOCK_PRODUCT_DATA;

  if (loadingStage !== 'done') {
    return <LoadingSkeleton stage={loadingStage} query={query} />;
  }

  return (
    <div className="animate-fade-in-up">
      {/* Query header */}
      <div className="mb-6">
        <p className="text-xs text-slate-500 mb-1">Search results for</p>
        <h1 className="text-xl lg:text-2xl font-bold text-slate-100">{query}</h1>
        <p className="text-sm text-slate-500 mt-1">
          Compared across ShopNow and MegaMart · Updated just now
        </p>
      </div>
      {/* AI Verdict Banner */}
      <AIVerdictBanner verdict={product?.verdict} />
      {/* Side-by-side comparison */}
      <ComparisonGrid product={product} />
      {/* AI Review Analysis */}
      <AIReviewAnalysis reviews={product?.reviewAnalysis} />
      {/* Price History Chart */}
      <PriceHistoryChart priceHistory={product?.priceHistory} isTracked={isTracked} />
      {/* Track CTA */}
      <TrackProductButton
        product={product}
        isTracked={isTracked}
        onTrack={() => setIsTracked(true)}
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