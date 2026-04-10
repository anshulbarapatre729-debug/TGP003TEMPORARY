'use client';
 
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';
 
// ─── Types ──────────────────────────────────────────────────────────────────
 
interface AuthContextValue {
  user: User | null;
  profile: any | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}
 
// ─── Context ────────────────────────────────────────────────────────────────
 
const AuthContext = createContext<AuthContextValue | null>(null);
 
// ─── Provider ───────────────────────────────────────────────────────────────
 
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();
 
  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      
      if (session?.user) {
        // Fetch profile
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        setProfile(data);
      }
      
      setIsLoading(false);
    };
 
    getSession();
 
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        setProfile(data);
      } else {
        setProfile(null);
      }
      setIsLoading(false);
    });
 
    return () => subscription.unsubscribe();
  }, []);
 
  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);
 
  const signup = useCallback(async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          data: { name }
        }
      });
      if (error) throw error;
      
      if (data.user) {
        // Insert initial profile if not handled by triggers
        await supabase.from('profiles').upsert({
          id: data.user.id,
          name,
          email
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);
 
  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }, [supabase]);
 
  return (
    <AuthContext.Provider
      value={{ 
        user, 
        profile,
        isAuthenticated: !!user, 
        isLoading, 
        login,
        signup,
        logout 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
 
// ─── Hook ───────────────────────────────────────────────────────────────────
 
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
