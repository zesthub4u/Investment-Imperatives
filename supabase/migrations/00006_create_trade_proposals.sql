-- Create trade proposals table (screener output)
CREATE TABLE IF NOT EXISTS public.trade_proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  portfolio_id UUID NOT NULL REFERENCES public.portfolios(id) ON DELETE CASCADE,
  ticker TEXT NOT NULL,
  signal TEXT NOT NULL CHECK (signal IN ('long', 'short')),
  entry_price NUMERIC(18, 8) NOT NULL,
  stop_loss NUMERIC(18, 8) NOT NULL,
  take_profit NUMERIC(18, 8) NOT NULL,
  risk_reward_ratio NUMERIC(8, 4) NOT NULL,
  position_size_pct NUMERIC(5, 2) NOT NULL,
  position_size_usd NUMERIC(18, 2) NOT NULL,
  rationale TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'closed', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_trade_proposals_tenant_id ON public.trade_proposals(tenant_id);
CREATE INDEX idx_trade_proposals_portfolio_id ON public.trade_proposals(portfolio_id);
CREATE INDEX idx_trade_proposals_status ON public.trade_proposals(status);

CREATE TRIGGER trade_proposals_updated_at
  BEFORE UPDATE ON public.trade_proposals
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
