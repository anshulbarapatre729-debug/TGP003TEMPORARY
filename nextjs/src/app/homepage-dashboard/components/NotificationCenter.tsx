'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'drop' | 'info';
  timestamp: string;
  isRead: boolean;
}

interface NotificationCenterProps {
  notifications: Notification[];
  onClose?: () => void;
}

export default function NotificationCenter({ notifications = [], onClose }: NotificationCenterProps) {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-3xl">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
        <h3 className="text-[10px] font-black text-white uppercase tracking-widest opacity-80">Recent Alerts</h3>
        <span className="text-[10px] text-indigo-500 font-black">{unreadCount} UNREAD</span>
      </div>

      <div className="max-h-[360px] overflow-y-auto custom-scrollbar">
        {notifications.length === 0 ? (
          <div className="p-10 text-center text-slate-500 opacity-50">
            <p className="text-[10px] font-bold uppercase tracking-widest">No active price drops</p>
          </div>
        ) : (
          notifications.map((n) => (
            <div 
              key={n.id}
              className={`p-4 border-b border-slate-800 hover:bg-slate-800/50 transition-colors cursor-pointer group ${!n.isRead ? 'bg-indigo-500/5' : ''}`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.type === 'drop' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-indigo-500'}`} />
                <div>
                  <p className="text-xs font-black text-white mb-1 leading-snug group-hover:text-indigo-400 transition-colors">{n.title}</p>
                  <p className="text-[10px] text-slate-500 leading-relaxed font-bold opacity-80">{n.message}</p>
                  <p className="text-[9px] text-slate-600 mt-2 font-black uppercase tracking-widest opacity-50">{n.timestamp}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-3 bg-slate-900/80 border-t border-slate-800 text-center">
        <button className="text-[10px] text-indigo-400 font-black uppercase tracking-widest hover:text-indigo-300 transition-all hover:scale-105 active:scale-95">
          View All Activity
        </button>
      </div>
    </div>
  );
}
