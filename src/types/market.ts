export interface MarketQuote {
  ticker: string;
  name?: string;
  price: number;
  change: number;
  change_pct: number;
  volume?: number;
  market_cap?: number;
  pe_ratio?: number;
  week_52_high?: number;
  week_52_low?: number;
  fetched_at: string;
}

export interface HistoricalPrice {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  adjusted_close?: number;
}

export interface MacroIndicator {
  name: string;
  value: number;
  previous_value?: number;
  unit?: string;
  source: string;
  fetched_at: string;
}

export interface DailyBriefing {
  id: string;
  tenant_id: string;
  portfolio_id: string;
  briefing_date: string;
  summary: string;
  market_conditions: string;
  portfolio_highlights: string;
  action_items: string[];
  risk_flags: string[];
  created_at: string;
}

export interface MarketDataCache {
  ticker: string;
  data_type: 'quote' | 'historical' | 'macro';
  data: Record<string, unknown>;
  expires_at: string;
  created_at: string;
}
