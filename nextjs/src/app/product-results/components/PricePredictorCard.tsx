'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { predictPrice, PredictionResult } from '@/lib/api/prediction';

interface PricePredictorCardProps {
  currentPrice: number;
  mrp?: number;
  history?: { price: number; recorded_at: string }[];
  onRangeChange?: (horizon: number) => void;
  onDateSelect?: (predicted: number, date: string) => void;
}

export default function PricePredictorCard({
  currentPrice,
  mrp,
  history = [],
  onRangeChange,
  onDateSelect
}: PricePredictorCardProps) {
  const [horizon, setHorizon] = useState<30 | 90 | 180>(30);
  const [sliderVal, setSliderVal] = useState(0);

  const prediction = useMemo(() => {
    return predictPrice(history, currentPrice, mrp, horizon);
  }, [currentPrice, mrp, history, horizon]);

  const selectedPoint = prediction.points[sliderVal] || prediction.points[0];

  const handleHorizonChange = (val: 30 | 90 | 180) => {
    setHorizon(val);
    setSliderVal(0);
    onRangeChange?.(val);
  };

  React.useEffect(() => {
    onDateSelect?.(selectedPoint.predicted, selectedPoint.date);
  }, [selectedPoint, onDateSelect]);

  const statusColor = prediction.bestDropWindow.depth > 5 ? 'text-emerald-400' : 'text-amber-400';

  return (
    <div className="glass-card p-6 border border-slate-800/50 mb-8 relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] rounded-full -mr-32 -mt-32 group-hover:bg-indigo-500/10 transition-colors" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest border border-indigo-500/20">
              ML Forecasting
            </span>
            <div className="flex gap-1">
              {[30, 90, 180].map((h) => (
                <button
                  key={h}
                  onClick={() => handleHorizonChange(h as any)}
                  className={`px-3 py-0.5 rounded-full text-[10px] font-bold transition-all border ${
                    horizon === h 
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                      : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {h === 30 ? '1M' : h === 90 ? '3M' : '6M'}
                </button>
              ))}
            </div>
          </div>
          
          <h2 className="text-xl font-black text-slate-100 tracking-tight mb-1">
            Predictive Analysis
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Projected market trends based on {history.length > 0 ? 'historical logs' : 'retail heuristics'}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:flex lg:items-center gap-8 lg:gap-12">
          <div className="text-right lg:text-left">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter mb-1">Confidence</p>
            <p className="text-xl font-black text-slate-100">{prediction.confidenceScore}%</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter mb-1">Best Buy Window</p>
            <p className={`text-xl font-black ${statusColor}`}>
              {prediction.bestDropWindow.startDate}
            </p>
          </div>
        </div>
      </div>

      {/* Insight Banner */}
      <motion.div 
        layout
        className="mt-6 p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-4"
      >
        <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20">
           <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
           </svg>
        </div>
        <div>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">AI Suggestion</p>
          <p className="text-sm text-slate-200 leading-snug">
            {prediction.bestDropWindow.depth > 7 
              ? `Wait to buy. A potential price drop of ${prediction.bestDropWindow.depth}% is predicted around ${prediction.bestDropWindow.startDate}.`
              : `Buy now. This product is currently at a low-variance point and major drops are unlikely in the next ${horizon} days.`
            }
          </p>
        </div>
      </motion.div>

      {/* Interactive Slider */}
      <div className="mt-8">
        <div className="flex justify-between items-end mb-4">
           <div>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter mb-1">Predicted Price on {selectedPoint.date}</p>
              <AnimatePresence mode="wait">
                <motion.p 
                  key={selectedPoint.predicted}
                  initial={{ y: 5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-2xl font-black text-indigo-400"
                >
                  ₹{selectedPoint.predicted.toLocaleString('en-IN')}
                </motion.p>
              </AnimatePresence>
           </div>
           <div className="text-right">
              <span className="text-[10px] text-slate-600 font-bold uppercase italic">
                {sliderVal === 0 ? 'Today' : `+${sliderVal} Days`}
              </span>
           </div>
        </div>
        
        <input 
          type="range" 
          min="0" 
          max={horizon} 
          value={sliderVal}
          onChange={(e) => setSliderVal(parseInt(e.target.value))}
          className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 outline-none hover:bg-slate-700 transition-colors"
        />
        <div className="flex justify-between mt-2">
           <span className="text-[10px] text-slate-700 font-bold">TODAY</span>
           <span className="text-[10px] text-slate-700 font-bold">{horizon} DAYS LATER</span>
        </div>
      </div>
    </div>
  );
}
