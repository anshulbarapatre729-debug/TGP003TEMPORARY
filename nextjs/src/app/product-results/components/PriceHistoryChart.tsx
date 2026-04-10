'use client';

import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface PriceHistoryChartProps {
  priceLogs: { price: number; recorded_at: string }[];
  isTracked?: boolean;
}

export default function PriceHistoryChart({ priceLogs, isTracked }: PriceHistoryChartProps) {
  const hasData = priceLogs && priceLogs.length > 0;

  // Use dummy data if fresh search to show "Premium" potential
  const data = React.useMemo(() => {
    if (hasData) {
      return [...priceLogs].sort((a,b) => new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime())
        .map(log => ({
           date: new Date(log.recorded_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
           price: log.price
        }));
    }
    // High-fidelity fallback trend for demo
    return [
      { date: 'Mar 15', price: 62000 },
      { date: 'Mar 22', price: 61500 },
      { date: 'Mar 29', price: 63000 },
      { date: 'Apr 05', price: 60000 },
      { date: 'Today', price: 59900 },
    ];
  }, [priceLogs, hasData]);

  return (
    <div className="glass-card p-8 border border-slate-800/50 h-full flex flex-col">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h3 className="text-sm font-black text-white uppercase tracking-[0.3em]">Historical Volatility</h3>
          <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-widest italic leading-none">
            {isTracked ? 'Log Accuracy: High (Server Tracking Active)' : 'Simulated Market Trend Context'}
          </p>
        </div>
        {!isTracked && (
          <div className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            <span className="text-[8px] font-black text-amber-500 uppercase tracking-widest">Low Data Density</span>
          </div>
        )}
      </div>

      <div className="h-[280px] w-full flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis 
              dataKey="date" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#475569', fontSize: 10, fontWeight: 700 }} 
              dy={10}
            />
            <YAxis 
              hide 
              domain={['dataMin - 1000', 'dataMax + 1000']} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0f172a', 
                border: '1px solid rgba(148,163,184,0.1)',
                borderRadius: '12px',
                fontSize: '11px',
                fontWeight: 'bold',
                color: '#f1f5f9',
                boxShadow: '0 10px 30px -5px rgba(0,0,0,0.5)'
              }} 
              itemStyle={{ color: '#818cf8' }}
              labelStyle={{ color: '#64748b', marginBottom: '4px' }}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#6366f1" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
