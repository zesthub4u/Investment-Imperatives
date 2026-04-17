-- Create risk alerts table
CREATE TABLE IF NOT EXISTS public.risk_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  portfolio_id UUID NOT NULL REFERENCES public.portfolios(id) ON DELETE CASCADE,
  alert_type TEXT NOT NULL CHECK (alert_type IN (
    'stop_loss_breach', 'take_profit_hit', 'position_overweight',
    'portfolio_drawdown', 'high_volatility', 'margin_call_risk',
    'concentration_risk', 'correlation_spike'
  )),
  severity TEXT NOT NULL DEFAULT 'info' CHECK (severity IN ('info', 'warning', 'critical')),
  ticker TEXT,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  threshold_value NUMERIC(18, 4),
  actual_value NUMERIC(18, 4),
  acknowledged BOOLEAN NOT NULL DEFAULT FALSE,
  acknowledged_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_risk_alerts_tenant_id ON public.risk_alerts(tenant_id);
CREATE INDEX idx_risk_alerts_portfolio_id ON public.risk_alerts(portfolio_id);
CREATE INDEX idx_risk_alerts_severity ON public.risk_alerts(severity);
CREATE INDEX idx_risk_alerts_acknowledged ON public.risk_alerts(acknowledged);
