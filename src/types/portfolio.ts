export type AssetClass = 'equity' | 'etf' | 'crypto' | 'bond' | 'cash' | 'other';

export interface Position {
  id: string;
  portfolio_id: string;
  tenant_id: string;
  ticker: string;
  name: string;
  asset_class: AssetClass;
  quantity: number;
  avg_cost: number;
  current_price?: number;
  target_allocation?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Portfolio {
  id: string;
  tenant_id: string;
  name: string;
  description?: string;
  base_currency: string;
  created_at: string;
  updated_at: string;
}

export interface PositionWithPnL extends Position {
  current_price: number;
  market_value: number;
  unrealized_pnl: number;
  unrealized_pnl_pct: number;
  portfolio_weight: number;
}

export interface PortfolioSummary {
  portfolio: Portfolio;
  positions: PositionWithPnL[];
  total_value: number;
  total_cost: number;
  total_unrealized_pnl: number;
  total_unrealized_pnl_pct: number;
  top_winner?: PositionWithPnL;
  top_loser?: PositionWithPnL;
  asset_class_breakdown: Record<AssetClass, number>;
}
