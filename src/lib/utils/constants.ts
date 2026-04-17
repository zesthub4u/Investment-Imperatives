// ── Risk Management Thresholds ───────────────────────────────────────────────
export const RISK = {
  MAX_SINGLE_POSITION_PCT: 20,       // alert if any single position > 20%
  MAX_RISK_PER_TRADE_PCT: 5,         // screener: max capital at risk per trade
  MAX_PORTFOLIO_RISK_PCT: 8,         // screener: reject if portfolio risk would exceed this
  MIN_RISK_REWARD_RATIO: 2.0,        // screener: minimum R:R to qualify
  PARABOLIC_ATR_MULTIPLIER: 3.0,     // screener: skip if price moved > N * ATR recently
  STOP_LOSS_ALERT_BUFFER_PCT: 2,     // alert when price within 2% of stop-loss
  DRAWDOWN_WARNING_PCT: 10,          // warning at 10% drawdown
  DRAWDOWN_CRITICAL_PCT: 20,         // critical at 20% drawdown
} as const;

// ── Market Data Cache TTLs (seconds) ─────────────────────────────────────────
export const CACHE_TTL = {
  QUOTE: 5 * 60,          // 5 minutes
  HISTORICAL: 60 * 60,    // 1 hour
  MACRO: 4 * 60 * 60,     // 4 hours
} as const;

// ── Default Rebalancing Targets ───────────────────────────────────────────────
export const DEFAULT_ALLOCATIONS = {
  equity: 50,
  etf: 20,
  crypto: 10,
  bond: 15,
  cash: 5,
  other: 0,
} as const;

// ── Projection Config Defaults ────────────────────────────────────────────────
export const PROJECTION_DEFAULTS = {
  HORIZON_DAYS: 90,
  LOOKBACK_DAYS: 252,       // ~1 trading year
  STD_DEV_MULTIPLIER: 1.5,
  BASE_WEIGHT: 0.5,
  BEST_WEIGHT: 0.25,
  WORST_WEIGHT: 0.25,
} as const;

// ── Disclaimer Text ───────────────────────────────────────────────────────────
export const DISCLAIMER = {
  SHORT: 'For licensed professionals only. Not financial advice.',
  FULL: `Investment Imperatives is a software tool designed exclusively for use by
licensed financial professionals within their approved vendor ecosystem. All outputs
are algorithmic and informational in nature. This tool does NOT constitute financial
advice, investment recommendations, or solicitation to buy or sell any security.
Users are solely responsible for all investment decisions. Past performance is not
indicative of future results. By using this platform, you confirm that you are a
licensed professional operating within an approved vendor environment.`,
} as const;

// ── App Config ────────────────────────────────────────────────────────────────
export const APP = {
  NAME: 'Investment Imperatives',
  VERSION: '0.1.0',
  DEFAULT_CURRENCY: 'USD',
  DATE_FORMAT: 'MMM dd, yyyy',
  DATETIME_FORMAT: 'MMM dd, yyyy HH:mm',
} as const;
