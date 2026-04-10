'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import AuthLeftPanel from './AuthLeftPanel';

export default function AuthScreen() {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden">
      {/* Decorative vertical divider for peak alignment */}
      <div className="absolute inset-y-0 left-1/2 w-px bg-slate-800/20 z-0 hidden lg:block" />

      {/* Left decorative panel */}
      <AuthLeftPanel />

      {/* Right auth panel */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 relative z-10"
      >
        <div className="w-full max-w-md">
          {/* Logo Section */}
          <div className="flex items-center gap-3 mb-10 group cursor-default">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-500/20 group-hover:scale-110 transition-transform">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                 <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
               </svg>
            </div>
            <div>
              <h1 className="text-xl font-black text-white leading-none tracking-tighter">
                Smart<span className="text-indigo-400">Cart</span>
              </h1>
              <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest mt-1">Unified Auth Cluster</p>
            </div>
          </div>

          {/* Premium Tab switcher */}
          <div className="flex gap-8 mb-10 relative border-b border-slate-900">
            <button
              onClick={() => setActiveTab('login')}
              className={`text-[10px] font-black uppercase tracking-[0.2em] pb-4 transition-all relative ${
                activeTab === 'login' ? 'text-white' : 'text-slate-600 hover:text-slate-400'
              }`}
            >
              Sign In
              {activeTab === 'login' && (
                <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`text-[10px] font-black uppercase tracking-[0.2em] pb-4 transition-all relative ${
                activeTab === 'signup' ? 'text-white' : 'text-slate-600 hover:text-slate-400'
              }`}
            >
              Create Identity
              {activeTab === 'signup' && (
                <motion.div layoutId="tab-active" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              )}
            </button>
          </div>

          <AnimatePresence mode="wait">
             <motion.div
               key={activeTab}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               transition={{ duration: 0.2 }}
             >
                {activeTab === 'login' ? (
                  <LoginForm onSwitchToSignup={() => setActiveTab('signup')} />
                ) : (
                  <SignupForm onSwitchToLogin={() => setActiveTab('login')} />
                )}
             </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}