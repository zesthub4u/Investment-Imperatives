import { z } from 'zod';

export const assetClassSchema = z.enum(['equity', 'etf', 'crypto', 'bond', 'cash', 'other']);

export const addPositionSchema = z.object({
  ticker: z
    .string()
    .min(1, 'Ticker is required')
    .max(10, 'Ticker too long')
    .toUpperCase()
    .trim(),
  name: z.string().min(1, 'Name is required').max(100),
  asset_class: assetClassSchema,
  quantity: z.number().positive('Quantity must be positive'),
  avg_cost: z.number().nonnegative('Cost must be ≥ 0'),
  target_allocation: z
    .number()
    .min(0)
    .max(100)
    .optional()
    .nullable(),
  notes: z.string().max(500).optional().nullable(),
});

export const createPortfolioSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  description: z.string().max(500).optional().nullable(),
  base_currency: z.string().length(3).default('USD'),
});

export const screenerConfigSchema = z.object({
  min_risk_reward: z.number().min(1).max(10).default(2.0),
  max_risk_per_trade_pct: z.number().min(0.5).max(20).default(5),
  max_portfolio_risk_pct: z.number().min(1).max(50).default(8),
  parabolic_atr_multiplier: z.number().min(1).max(10).default(3.0),
  watchlist: z.array(z.string().toUpperCase().trim()).max(50),
});

export const rebalancingRuleSchema = z.object({
  asset_class: assetClassSchema,
  target_pct: z.number().min(0).max(100),
  drift_threshold_pct: z.number().min(0.5).max(20).default(5),
});

export type AddPositionInput = z.infer<typeof addPositionSchema>;
export type CreatePortfolioInput = z.infer<typeof createPortfolioSchema>;
export type ScreenerConfigInput = z.infer<typeof screenerConfigSchema>;
export type RebalancingRuleInput = z.infer<typeof rebalancingRuleSchema>;
