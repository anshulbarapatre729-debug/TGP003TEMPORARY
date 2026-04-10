'use client';

import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Precision Forecasting',
    description: 'Intercept market movements. Our custom ML models analyze historic telemetry to predict future trends with calibrated accuracy.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
      </svg>
    ),
    color: 'indigo'
  },
  {
    title: 'Cluster Comparison',
    description: 'Instantly aggregate Amazon and Flipkart data streams. Synchronized search ensures zero-latency retail parity.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
    color: 'purple'
  },
  {
    title: 'Sensor Watchlist',
    description: 'Deploy real-time price sensors. We monitor the mesh 24/7 and alert your terminal the microsecond floor thresholds are breached.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    color: 'emerald'
  },
  {
    title: 'Core Synthesis',
    description: 'AI-driven review sentiment mapping. Automatically distill thousands of customer data points into one actionable verdict.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'rose'
  }
];

export default function FeatureGrid() {
  return (
    <section id="features" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Structural Accents */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-slate-900/50 hidden lg:block" />
      <div className="absolute top-0 left-2/4 w-px h-full bg-slate-900/50 hidden lg:block" />
      <div className="absolute top-0 left-3/4 w-px h-full bg-slate-900/50 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
             <div className="w-1.5 h-6 bg-indigo-500 rounded-full" />
             <h2 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">Integrated Ecosystem</h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter max-w-3xl leading-[0.9]"
          >
            Smarter infrastructure <br />
            for <span className="text-slate-500 italic">decisive</span> shopping.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-slate-900 rounded-3xl overflow-hidden bg-slate-900/10 backdrop-blur-3xl shadow-3xl">
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 group hover:bg-slate-900/40 transition-all cursor-default border-slate-900 border-r last:border-r-0 md:border-b lg:border-b-0"
            >
              <div className={`w-14 h-14 rounded-2xl bg-${f.color}-500/10 border border-${f.color}-500/20 flex items-center justify-center text-${f.color}-400 mb-8 group-hover:scale-110 group-hover:bg-${f.color}-500/20 transition-all shadow-xl`}>
                {f.icon}
              </div>
              <h3 className="text-sm font-black text-white mb-4 tracking-widest uppercase">
                {f.title}
              </h3>
              <p className="text-xs text-slate-500 font-bold leading-relaxed group-hover:text-slate-300 transition-colors">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
