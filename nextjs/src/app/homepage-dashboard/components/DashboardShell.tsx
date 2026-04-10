'use client';
 
import React, { useState, useEffect } from 'react';
import SearchHero from './SearchHero';
import DashboardStats from './DashboardStats';
import TrackedProductsGrid from './TrackedProductsGrid';
import RecentActivity from './RecentActivity';
import DashboardAnalytics from './DashboardAnalytics';
import { getTrackedProducts, refreshTrackedPrices } from '@/app/actions/product';
import InternalNavbar from './InternalNavbar';
 
export default function DashboardShell() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
 
  useEffect(() => {
    async function loadData() {
      try {
        // 1. Load from DB
        const data = await getTrackedProducts();
        setProducts(data);
        setIsLoaded(true);
 
        // 2. Background Refresh
        refreshTrackedPrices().then(async (res) => {
          if (res?.success && (res.refreshed ?? 0) > 0) {
            const updated = await getTrackedProducts();
            setProducts(updated);
            
            // 3. Generate Notifications locally from updated data
            const alerts: any[] = [];
            updated.forEach((p: any) => {
              const logs = p.price_logs || [];
              if (logs.length > 1) {
                const latest = logs[logs.length - 1].price;
                const prev = logs[logs.length - 2].price;
                if (latest < prev) {
                  alerts.push({
                    id: `${p.id}-drop-${Date.now()}`,
                    title: 'Price Drop!',
                    message: `${p.product_name} is now ₹${latest.toLocaleString('en-IN')}`,
                    type: 'drop',
                    timestamp: 'JUST NOW',
                    isRead: false
                  });
                }
              }
            });
            setNotifications(alerts);
          }
        });
      } catch (err) {
        console.error('Dashboard Init Error:', err);
        setIsLoaded(true);
      }
    }
    loadData();
  }, []);
 
  return (
    <div className="min-h-screen bg-[var(--bg-page)]">
      <InternalNavbar notifications={notifications} />
 
      <main className="max-w-screen-2xl mx-auto px-6 lg:px-8 xl:px-10 2xl:px-16 pb-16">
        <SearchHero />
        <DashboardStats isLoaded={isLoaded} products={products} />
        <DashboardAnalytics products={products} />
 
        <div className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <TrackedProductsGrid 
              isLoaded={isLoaded} 
              products={products} 
              onRemove={(id) => setProducts(prev => prev.filter(p => p.id !== id))}
            />
          </div>
          <div className="xl:col-span-1">
            <RecentActivity isLoaded={isLoaded} />
          </div>
        </div>
      </main>
    </div>
  );
}