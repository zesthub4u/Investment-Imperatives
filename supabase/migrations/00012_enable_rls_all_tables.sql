-- Enable RLS on all tenant-scoped tables

ALTER TABLE public.tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolios ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.positions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.trade_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rebalancing_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.risk_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_briefings ENABLE ROW LEVEL SECURITY;
-- NOTE: market_data_cache is intentionally public (no RLS) — shared cache

-- ── TENANTS ──────────────────────────────────────────────────────────────────
CREATE POLICY "tenants_select_own" ON public.tenants
  FOR SELECT USING (id = public.get_tenant_id());

CREATE POLICY "tenants_update_own" ON public.tenants
  FOR UPDATE USING (id = public.get_tenant_id());

-- ── PROFILES ─────────────────────────────────────────────────────────────────
CREATE POLICY "profiles_select_own_tenant" ON public.profiles
  FOR SELECT USING (tenant_id = public.get_tenant_id());

CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (id = auth.uid());

-- ── PORTFOLIOS ───────────────────────────────────────────────────────────────
CREATE POLICY "portfolios_all_own_tenant" ON public.portfolios
  FOR ALL USING (tenant_id = public.get_tenant_id());

-- ── POSITIONS ─────────────────────────────────────────────────────────────────
CREATE POLICY "positions_all_own_tenant" ON public.positions
  FOR ALL USING (tenant_id = public.get_tenant_id());

-- ── TRADE PROPOSALS ───────────────────────────────────────────────────────────
CREATE POLICY "trade_proposals_all_own_tenant" ON public.trade_proposals
  FOR ALL USING (tenant_id = public.get_tenant_id());

-- ── REBALANCING RULES ─────────────────────────────────────────────────────────
CREATE POLICY "rebalancing_rules_all_own_tenant" ON public.rebalancing_rules
  FOR ALL USING (tenant_id = public.get_tenant_id());

-- ── PROJECTIONS ───────────────────────────────────────────────────────────────
CREATE POLICY "projections_all_own_tenant" ON public.projections
  FOR ALL USING (tenant_id = public.get_tenant_id());

-- ── RISK ALERTS ───────────────────────────────────────────────────────────────
CREATE POLICY "risk_alerts_all_own_tenant" ON public.risk_alerts
  FOR ALL USING (tenant_id = public.get_tenant_id());

-- ── DAILY BRIEFINGS ───────────────────────────────────────────────────────────
CREATE POLICY "daily_briefings_all_own_tenant" ON public.daily_briefings
  FOR ALL USING (tenant_id = public.get_tenant_id());
