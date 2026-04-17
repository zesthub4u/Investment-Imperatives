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
      tenants: {
        Row: {
          id: string;
          name: string;
          slug: string;
          license_accepted: boolean;
          license_accepted_at: string | null;
          plan: 'hobbyist' | 'professional' | 'enterprise';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          license_accepted?: boolean;
          license_accepted_at?: string | null;
          plan?: 'hobbyist' | 'professional' | 'enterprise';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          license_accepted?: boolean;
          license_accepted_at?: string | null;
          plan?: 'hobbyist' | 'professional' | 'enterprise';
          updated_at?: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          tenant_id: string;
          email: string;
          full_name: string | null;
          role: 'owner' | 'admin' | 'viewer';
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          tenant_id: string;
          email: string;
          full_name?: string | null;
          role?: 'owner' | 'admin' | 'viewer';
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          tenant_id?: string;
          email?: string;
          full_name?: string | null;
          role?: 'owner' | 'admin' | 'viewer';
          avatar_url?: string | null;
          updated_at?: string;
        };
      };
      portfolios: {
        Row: {
          id: string;
          tenant_id: string;
          name: string;
          description: string | null;
          base_currency: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          name: string;
          description?: string | null;
          base_currency?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          name?: string;
          description?: string | null;
          base_currency?: string;
          updated_at?: string;
        };
      };
      positions: {
        Row: {
          id: string;
          portfolio_id: string;
          tenant_id: string;
          ticker: string;
          name: string;
          asset_class: 'equity' | 'etf' | 'crypto' | 'bond' | 'cash' | 'other';
          quantity: number;
          avg_cost: number;
          target_allocation: number | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          portfolio_id: string;
          tenant_id: string;
          ticker: string;
          name: string;
          asset_class?: 'equity' | 'etf' | 'crypto' | 'bond' | 'cash' | 'other';
          quantity: number;
          avg_cost: number;
          target_allocation?: number | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          ticker?: string;
          name?: string;
          asset_class?: 'equity' | 'etf' | 'crypto' | 'bond' | 'cash' | 'other';
          quantity?: number;
          avg_cost?: number;
          target_allocation?: number | null;
          notes?: string | null;
          updated_at?: string;
        };
      };
      market_data_cache: {
        Row: {
          ticker: string;
          data_type: 'quote' | 'historical' | 'macro';
          data: Json;
          expires_at: string;
          created_at: string;
        };
        Insert: {
          ticker: string;
          data_type: 'quote' | 'historical' | 'macro';
          data: Json;
          expires_at: string;
          created_at?: string;
        };
        Update: {
          data?: Json;
          expires_at?: string;
        };
      };
      trade_proposals: {
        Row: {
          id: string;
          tenant_id: string;
          portfolio_id: string;
          ticker: string;
          signal: 'long' | 'short';
          entry_price: number;
          stop_loss: number;
          take_profit: number;
          risk_reward_ratio: number;
          position_size_pct: number;
          position_size_usd: number;
          rationale: string | null;
          status: 'pending' | 'active' | 'closed' | 'rejected';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          portfolio_id: string;
          ticker: string;
          signal: 'long' | 'short';
          entry_price: number;
          stop_loss: number;
          take_profit: number;
          risk_reward_ratio: number;
          position_size_pct: number;
          position_size_usd: number;
          rationale?: string | null;
          status?: 'pending' | 'active' | 'closed' | 'rejected';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          status?: 'pending' | 'active' | 'closed' | 'rejected';
          updated_at?: string;
        };
      };
      risk_alerts: {
        Row: {
          id: string;
          tenant_id: string;
          portfolio_id: string;
          alert_type: string;
          severity: 'info' | 'warning' | 'critical';
          ticker: string | null;
          title: string;
          message: string;
          threshold_value: number | null;
          actual_value: number | null;
          acknowledged: boolean;
          acknowledged_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          portfolio_id: string;
          alert_type: string;
          severity?: 'info' | 'warning' | 'critical';
          ticker?: string | null;
          title: string;
          message: string;
          threshold_value?: number | null;
          actual_value?: number | null;
          acknowledged?: boolean;
          acknowledged_at?: string | null;
          created_at?: string;
        };
        Update: {
          acknowledged?: boolean;
          acknowledged_at?: string | null;
        };
      };
      daily_briefings: {
        Row: {
          id: string;
          tenant_id: string;
          portfolio_id: string;
          briefing_date: string;
          summary: string;
          market_conditions: string | null;
          portfolio_highlights: string | null;
          action_items: Json;
          risk_flags: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          portfolio_id: string;
          briefing_date: string;
          summary: string;
          market_conditions?: string | null;
          portfolio_highlights?: string | null;
          action_items?: Json;
          risk_flags?: Json;
          created_at?: string;
        };
        Update: {
          summary?: string;
          market_conditions?: string | null;
          portfolio_highlights?: string | null;
          action_items?: Json;
          risk_flags?: Json;
        };
      };
    };
    Views: Record<string, never>;
    Functions: {
      get_tenant_id: {
        Args: Record<string, never>;
        Returns: string;
      };
    };
    Enums: Record<string, never>;
  };
}
