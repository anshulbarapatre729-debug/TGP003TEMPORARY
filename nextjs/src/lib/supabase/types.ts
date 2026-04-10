// ─── Database types generated from Supabase schema ──────────────────────────
// Re-generate with: npx supabase gen types typescript --project-id wfxjtiuhlsnydcouoeaa

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string | null;
          email: string | null;
          avatar_url: string | null;
          provider: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name?: string | null;
          email?: string | null;
          avatar_url?: string | null;
          provider?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string | null;
          email?: string | null;
          avatar_url?: string | null;
          provider?: string | null;
          updated_at?: string;
        };
      };
      tracked_products: {
        Row: {
          id: string;
          user_id: string;
          product_name: string;
          category: string | null;
          site_a_name: string | null;
          site_a_price: number | null;
          site_b_name: string | null;
          site_b_price: number | null;
          best_price: number | null;
          best_site: string | null;
          currency: string | null;
          product_url: string | null;
          image_url: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_name: string;
          category?: string | null;
          site_a_name?: string | null;
          site_a_price?: number | null;
          site_b_name?: string | null;
          site_b_price?: number | null;
          best_price?: number | null;
          best_site?: string | null;
          currency?: string | null;
          product_url?: string | null;
          image_url?: string | null;
          is_active?: boolean;
        };
        Update: {
          product_name?: string;
          category?: string | null;
          site_a_price?: number | null;
          site_b_price?: number | null;
          best_price?: number | null;
          best_site?: string | null;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      price_alerts: {
        Row: {
          id: string;
          user_id: string;
          tracked_product_id: string | null;
          target_price: number;
          is_triggered: boolean;
          triggered_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          tracked_product_id?: string | null;
          target_price: number;
          is_triggered?: boolean;
        };
        Update: {
          target_price?: number;
          is_triggered?: boolean;
          triggered_at?: string | null;
        };
      };
    };
  };
}
