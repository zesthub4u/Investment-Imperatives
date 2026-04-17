export type RebalanceAction = 'buy' | 'sell' | 'hold';

export interface RebalanceSuggestion {
  ticker: string;
  asset_class: string;
  current_weight: number;
  target_weight: number;
  drift: number;
  action: RebalanceAction;
  trade_value: number;
  trade_quantity: number;
  current_price: number;
  rationale: string;
}

export interface RebalancingRule {
  id: string;
  tenant_id: string;
  portfolio_id: string;
  asset_class: string;
  target_pct: number;
  drift_threshold_pct: number;
  created_at: string;
  updated_at: string;
}

export interface RebalanceResult {
  portfolio_id: string;
  total_portfolio_value: number;
  suggestions: RebalanceSuggestion[];
  estimated_tax_impact?: string;
  generated_at: string;
}
