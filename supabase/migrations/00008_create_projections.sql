-- Create projections table
CREATE TABLE IF NOT EXISTS public.projections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  portfolio_id UUID NOT NULL REFERENCES public.portfolios(id) ON DELETE CASCADE,
  ticker TEXT,
  scenario TEXT NOT NULL CHECK (scenario IN ('base', 'best', 'worst')),
  horizon_days INTEGER NOT NULL,
  projected_value NUMERIC(18, 2) NOT NULL,
  projected_return_pct NUMERIC(10, 4) NOT NULL,
  probability_weight NUMERIC(5, 4) NOT NULL,
  annualized_return NUMERIC(10, 4),
  volatility NUMERIC(10, 4),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_projections_tenant_id ON public.projections(tenant_id);
CREATE INDEX idx_projections_portfolio_id ON public.projections(portfolio_id);
