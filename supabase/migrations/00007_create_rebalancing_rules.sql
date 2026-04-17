-- Create rebalancing rules table
CREATE TABLE IF NOT EXISTS public.rebalancing_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  portfolio_id UUID NOT NULL REFERENCES public.portfolios(id) ON DELETE CASCADE,
  asset_class TEXT NOT NULL,
  target_pct NUMERIC(5, 2) NOT NULL CHECK (target_pct >= 0 AND target_pct <= 100),
  drift_threshold_pct NUMERIC(5, 2) NOT NULL DEFAULT 5.0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(portfolio_id, asset_class)
);

CREATE INDEX idx_rebalancing_rules_tenant_id ON public.rebalancing_rules(tenant_id);
CREATE INDEX idx_rebalancing_rules_portfolio_id ON public.rebalancing_rules(portfolio_id);

CREATE TRIGGER rebalancing_rules_updated_at
  BEFORE UPDATE ON public.rebalancing_rules
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
