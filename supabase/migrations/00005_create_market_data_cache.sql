-- Create market data cache (shared across all tenants — no RLS)
CREATE TABLE IF NOT EXISTS public.market_data_cache (
  ticker TEXT NOT NULL,
  data_type TEXT NOT NULL CHECK (data_type IN ('quote', 'historical', 'macro')),
  data JSONB NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (ticker, data_type)
);

CREATE INDEX idx_market_data_cache_expires ON public.market_data_cache(expires_at);
