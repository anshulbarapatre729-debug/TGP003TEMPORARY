'use client';

import React, { useState, useEffect } from 'react';
import DashboardTopbar from './DashboardTopbar';
import SearchHero from './SearchHero';
import DashboardStats from './DashboardStats';
import TrackedProductsGrid from './TrackedProductsGrid';
import RecentActivity from './RecentActivity';

export default function DashboardShell() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950">
      <DashboardTopbar />

      <main className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 pb-16">
        {/* Search hero */}
        <SearchHero />

        {/* Stats row */}
        <DashboardStats isLoaded={isLoaded} />

        {/* Main content grid */}
        <div className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <TrackedProductsGrid isLoaded={isLoaded} />
          </div>
          <div className="xl:col-span-1">
            <RecentActivity isLoaded={isLoaded} />
          </div>
        </div>
      </main>
    </div>
  );
}