'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import FeatureGrid from '@/components/landing/FeatureGrid';
import TrendingDeals from '@/components/landing/TrendingDeals';
import LandingFooter from '@/components/landing/LandingFooter';

export default function LandingPage() {
  const [trendingProducts, setTrendingProducts] = useState<any[]>([]);

  useEffect(() => {
    // Fetch trending products client-side so the landing page
    // always renders immediately without blocking on the scraper.
    async function loadTrending() {
      try {
        const res = await fetch('/api/trending');
        if (res.ok) {
          const data = await res.json();
          setTrendingProducts(data);
        }
      } catch {
        // Silently fail — TrendingDeals returns null when empty
      }
    }
    loadTrending();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeatureGrid />
      <TrendingDeals products={trendingProducts} />
      <LandingFooter />
    </div>
  );
}
