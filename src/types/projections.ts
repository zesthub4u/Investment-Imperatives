export type ProjectionScenario = 'base' | 'best' | 'worst';

export interface Projection {
  id: string;
  tenant_id: string;
  portfolio_id: string;
  ticker?: string;
  scenario: ProjectionScenario;
  horizon_days: number;
  projected_value: number;
  projected_return_pct: number;
  probability_weight: number;
  annualized_return?: number;
  volatility?: number;
  created_at: string;
}

export interface ProjectionConfig {
  horizon_days: number;        // e.g. 30, 90, 365
  lookback_days: number;       // historical window for mean/std dev calc
  std_dev_multiplier: number;  // default 1.5 for best/worst
  base_weight: number;         // e.g. 0.5
  best_weight: number;         // e.g. 0.25
  worst_weight: number;        // e.g. 0.25
}

export interface ProjectionSet {
  portfolio_id: string;
  ticker?: string;
  base: Projection;
  best: Projection;
  worst: Projection;
  probability_weighted_return: number;
  config: ProjectionConfig;
  generated_at: string;
}
