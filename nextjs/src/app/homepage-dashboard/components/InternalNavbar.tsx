'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import NotificationCenter from './NotificationCenter';

interface InternalNavbarProps {
  notifications: any[];
}

export default function InternalNavbar({ notifications }: InternalNavbarProps) {
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) {
        // Redirection is handled by the API, but we'll manually push just in case
        router.push('/sign-up-login-screen');
      }
    } catch (err) {
      console.error('Logout failed:', err);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-2xl border-b border-slate-800/50 h-20">
      <div className="max-w-screen-2xl mx-auto px-6 h-full flex items-center justify-between">
        
        {/* Logo Section */}
        <div 
          onClick={() => router.push('/')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30 group-hover:scale-110 transition-transform">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
               <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
               <line x1="3" y1="6" x2="21" y2="6" stroke="white" strokeWidth="2" />
               <path d="M16 10a4 4 0 01-8 0" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h1 className="text-lg font-black text-white leading-none tracking-tighter">
              Smart<span className="text-indigo-400">Cart</span>
            </h1>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Alpha Terminal</p>
          </div>
        </div>

        {/* Navigation & Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 mr-6">
             <button onClick={() => router.push('/homepage-dashboard')} className="text-[10px] font-black text-indigo-400 uppercase tracking-widest transition-colors" suppressHydrationWarning>Overview</button>
             <button className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors" suppressHydrationWarning>Watchlist</button>
             <button className="text-[10px] font-black text-slate-500 hover:text-white uppercase tracking-widest transition-colors" suppressHydrationWarning>Log Cluster</button>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileMenu(false);
              }}
              className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center relative hover:bg-slate-800 transition-colors"
              suppressHydrationWarning
            >
              <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-[10px] font-black text-white flex items-center justify-center rounded-full shadow-lg border-2 border-slate-950">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute right-0 mt-4 w-80 z-50"
                >
                   <NotificationCenter 
                     notifications={notifications} 
                     onClose={() => setShowNotifications(false)}
                   />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button 
              onClick={() => {
                setShowProfileMenu(!showProfileMenu);
                setShowNotifications(false);
              }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 border border-slate-800 p-[1px] hover:scale-105 active:scale-95 transition-all shadow-xl"
              suppressHydrationWarning
            >
               <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center uppercase text-[10px] font-black text-indigo-400">
                  NP
               </div>
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute right-0 mt-4 w-56 z-50 glass-card border border-slate-800/60 shadow-2xl overflow-hidden p-1.5"
                  >
                    <div className="px-4 py-3 border-b border-slate-800/50 mb-1">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Session Active</p>
                      <p className="text-xs font-black text-white tracking-tight truncate">Nishant-stack19</p>
                    </div>

                    <div className="space-y-1">
                      <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-800/50 hover:text-white transition-all group">
                        <svg className="w-4 h-4 group-hover:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        Profile Settings
                      </button>
                      
                      <button 
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[10px] font-black text-rose-500 uppercase tracking-widest hover:bg-rose-500/10 transition-all group"
                      >
                        <svg className={`w-4 h-4 ${isLoggingOut ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          {isLoggingOut ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                          )}
                        </svg>
                        {isLoggingOut ? 'Terminating...' : 'Sign Out'}
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </nav>
  );
}
