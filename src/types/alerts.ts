export type AlertType =
  | 'stop_loss_breach'
  | 'take_profit_hit'
  | 'position_overweight'
  | 'portfolio_drawdown'
  | 'high_volatility'
  | 'margin_call_risk'
  | 'concentration_risk'
  | 'correlation_spike';

export type AlertSeverity = 'info' | 'warning' | 'critical';

export interface RiskAlert {
  id: string;
  tenant_id: string;
  portfolio_id: string;
  alert_type: AlertType;
  severity: AlertSeverity;
  ticker?: string;
  title: string;
  message: string;
  threshold_value?: number;
  actual_value?: number;
  acknowledged: boolean;
  acknowledged_at?: string;
  created_at: string;
}

export interface RiskSummary {
  portfolio_id: string;
  active_alerts: RiskAlert[];
  critical_count: number;
  warning_count: number;
  info_count: number;
  overall_risk_score: number; // 0-100
  largest_drawdown_pct: number;
  max_single_position_pct: number;
  generated_at: string;
}
