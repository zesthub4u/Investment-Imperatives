-- Create daily briefings table
CREATE TABLE IF NOT EXISTS public.daily_briefings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES public.tenants(id) ON DELETE CASCADE,
  portfolio_id UUID NOT NULL REFERENCES public.portfolios(id) ON DELETE CASCADE,
  briefing_date DATE NOT NULL,
  summary TEXT NOT NULL,
  market_conditions TEXT,
  portfolio_highlights TEXT,
  action_items JSONB NOT NULL DEFAULT '[]',
  risk_flags JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(portfolio_id, briefing_date)
);

CREATE INDEX idx_daily_briefings_tenant_id ON public.daily_briefings(tenant_id);
CREATE INDEX idx_daily_briefings_portfolio_id ON public.daily_briefings(portfolio_id);
CREATE INDEX idx_daily_briefings_date ON public.daily_briefings(briefing_date DESC);
