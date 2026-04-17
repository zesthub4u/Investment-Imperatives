-- Create positions table
CREATE TABLE IF NOT EXISTS public.positions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  portfolio_id UUID NOT NULL REFERENCES public.portfolios(id) ON DELETE CASCADE,
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  ticker TEXT NOT NULL,
  name TEXT NOT NULL,
  asset_class TEXT NOT NULL DEFAULT 'equity' CHECK (asset_class IN ('equity', 'etf', 'crypto', 'bond', 'cash', 'other')),
  quantity NUMERIC(18, 8) NOT NULL CHECK (quantity > 0),
  avg_cost NUMERIC(18, 8) NOT NULL CHECK (avg_cost >= 0),
  target_allocation NUMERIC(5, 2) CHECK (target_allocation >= 0 AND target_allocation <= 100),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(portfolio_id, ticker)
);

CREATE INDEX idx_positions_portfolio_id ON public.positions(portfolio_id);
CREATE INDEX idx_positions_tenant_id ON public.positions(tenant_id);
CREATE INDEX idx_positions_ticker ON public.positions(ticker);

CREATE TRIGGER positions_updated_at
  BEFORE UPDATE ON public.positions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
