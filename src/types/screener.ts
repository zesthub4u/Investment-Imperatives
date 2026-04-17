export type ScreenerSignal = 'long' | 'short';
export type ScreenerStatus = 'pending' | 'active' | 'closed' | 'rejected';

export interface TradeProposal {
  id: string;
  tenant_id: string;
  portfolio_id: string;
  ticker: string;
  signal: ScreenerSignal;
  entry_price: number;
  stop_loss: number;
  take_profit: number;
  risk_reward_ratio: number;
  position_size_pct: number;
  position_size_usd: number;
  rationale: string;
  status: ScreenerStatus;
  created_at: string;
  updated_at: string;
}

export interface ScreenerConfig {
  min_risk_reward: number;       // default 2.0
  max_risk_per_trade_pct: number; // default 5%
  max_portfolio_risk_pct: number; // default 8%
  parabolic_atr_multiplier: number; // default 3.0 — skip if recent move > N * ATR
  watchlist: string[];
}

export interface ScreenerResult {
  proposals: TradeProposal[];
  skipped: Array<{ ticker: string; reason: string }>;
  screened_at: string;
}
