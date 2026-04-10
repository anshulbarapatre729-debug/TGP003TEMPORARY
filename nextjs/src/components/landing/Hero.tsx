'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-950">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[900px] h-[900px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-8 relative z-10"
      >
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div variants={itemVars} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800 text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mb-8 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
              Proprietary Engine v2.4 Active
            </motion.div>
            
            <motion.h1 variants={itemVars} className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.85] mb-10">
              Master the <br />
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-flow italic">Retail Pulse.</span>
            </motion.h1>
            
            <motion.p variants={itemVars} className="text-lg md:text-xl text-slate-400 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-12">
              Deploy advanced machine learning to intercept price drops before they happen. SmartCart aggregates live telemetry from the web's largest retailers into a single, high-fidelity terminal.
            </motion.p>

            <motion.div variants={itemVars} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <Link 
                href="/sign-up-login-screen" 
                className="w-full sm:w-auto px-12 py-5 rounded-2xl bg-white text-slate-950 font-black hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-indigo-500/10 flex items-center justify-center gap-4 group"
              >
                INITIALIZE ACCESS
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link 
                href="#trending" 
                className="w-full sm:w-auto px-12 py-5 rounded-2xl bg-slate-900 border border-slate-800 text-white font-black hover:bg-slate-800 transition-all flex items-center justify-center gap-4"
              >
                EXPLORE DATA
              </Link>
            </motion.div>

            <motion.div variants={itemVars} className="mt-16 flex items-center justify-center lg:justify-start gap-12 border-t border-slate-900 pt-10">
               {[
                 { val: '98.4%', label: 'Forecasting' },
                 { val: '₹4.2Cr', label: 'Captured' },
                 { val: '24/7', label: 'Telemetry' }
               ].map((stat, i) => (
                 <div key={i} className="flex flex-col">
                    <span className="text-2xl font-black text-white tracking-tighter">{stat.val}</span>
                    <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest">{stat.label}</span>
                 </div>
               ))}
            </motion.div>
          </div>

          {/* Right Visuals - High Fidelity Concept */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="flex-1 relative w-full max-w-xl mx-auto hidden lg:block"
          >
             <div className="glass-card p-8 border border-indigo-500/20 shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full" />
                
                <div className="flex items-center justify-between mb-10">
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-800 shadow-xl group-hover:scale-110 transition-transform">
                         <span className="text-2xl font-bold">🍎</span>
                      </div>
                      <div>
                         <h4 className="text-sm font-black text-white tracking-tight">iPhone 15 Pro Max</h4>
                         <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">Prediction active</p>
                      </div>
                   </div>
                   <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[9px] font-black uppercase tracking-widest">
                      Optimal Window
                   </div>
                </div>

                <div className="h-44 w-full bg-slate-900/80 rounded-2xl border border-slate-800/50 mb-8 flex items-end p-4 gap-1.5 overflow-hidden relative">
                   <div className="absolute inset-0 bg-[linear-gradient(transparent_0%,rgba(99,102,241,0.05)_100%)]" />
                   {[30, 50, 40, 65, 45, 80, 75, 60, 35, 55, 90, 40, 20, 35].map((h, i) => (
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1, delay: 0.8 + (i * 0.05) }}
                        key={i} 
                        className={`flex-1 rounded-full ${i === 12 ? 'bg-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.6)]' : 'bg-slate-800'}`} 
                      ></motion.div>
                   ))}
                </div>

                <div className="flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Market Floor</span>
                      <span className="text-3xl font-black text-white tracking-tighter">₹1,29,900</span>
                   </div>
                   <div className="text-right flex flex-col items-end">
                      <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest mb-1">Buy Efficiency</span>
                      <span className="text-3xl font-black text-white tracking-tighter group-hover:text-indigo-400 transition-colors">94%</span>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
