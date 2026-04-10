'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Horizon = 30 | 90 | 180;
type Currency = 'INR' | 'USD';
type Platform = 'Auto' | 'Amazon' | 'Flipkart';

interface PreferencesContextType {
  horizon: Horizon;
  setHorizon: (h: Horizon) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  platform: Platform;
  setPlatform: (p: Platform) => void;
}

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined);

export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [horizon, setHorizonState] = useState<Horizon>(30);
  const [currency, setCurrencyState] = useState<Currency>('INR');
  const [platform, setPlatformState] = useState<Platform>('Auto');

  useEffect(() => {
    const saved = localStorage.getItem('smart-cart-prefs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.horizon) setHorizonState(parsed.horizon);
        if (parsed.currency) setCurrencyState(parsed.currency);
        if (parsed.platform) setPlatformState(parsed.platform);
      } catch (e) {
        console.error('Failed to parse prefs', e);
      }
    }
  }, []);

  const save = (updates: any) => {
    const current = { horizon, currency, platform, ...updates };
    localStorage.setItem('smart-cart-prefs', JSON.stringify(current));
  };

  const setHorizon = (h: Horizon) => {
    setHorizonState(h);
    save({ horizon: h });
  };

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    save({ currency: c });
  };

  const setPlatform = (p: Platform) => {
    setPlatformState(p);
    save({ platform: p });
  };

  return (
    <PreferencesContext.Provider value={{ horizon, setHorizon, currency, setCurrency, platform, setPlatform }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (context === undefined) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
}
