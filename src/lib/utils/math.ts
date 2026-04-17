import type { PositionWithPnL, Position } from '@/types/portfolio';

/**
 * Calculate unrealized P&L for a position
 */
export function calcUnrealizedPnL(
  quantity: number,
  avgCost: number,
  currentPrice: number
): { pnl: number; pnlPct: number } {
  const costBasis = quantity * avgCost;
  const marketValue = quantity * currentPrice;
  const pnl = marketValue - costBasis;
  const pnlPct = costBasis > 0 ? (pnl / costBasis) * 100 : 0;
  return { pnl, pnlPct };
}

/**
 * Enrich positions with current price and P&L
 */
export function enrichPositions(
  positions: Position[],
  priceMap: Record<string, number>
): PositionWithPnL[] {
  const totalValue = positions.reduce((sum, p) => {
    const price = priceMap[p.ticker] ?? p.avg_cost;
    return sum + p.quantity * price;
  }, 0);

  return positions.map((p) => {
    const currentPrice = priceMap[p.ticker] ?? p.avg_cost;
    const marketValue = p.quantity * currentPrice;
    const { pnl, pnlPct } = calcUnrealizedPnL(p.quantity, p.avg_cost, currentPrice);
    return {
      ...p,
      current_price: currentPrice,
      market_value: marketValue,
      unrealized_pnl: pnl,
      unrealized_pnl_pct: pnlPct,
      portfolio_weight: totalValue > 0 ? (marketValue / totalValue) * 100 : 0,
    };
  });
}

/**
 * Calculate position size in USD given portfolio value and risk parameters
 * Kelly-fraction approach: risk = position_size * (entry - stop) / entry
 */
export function calcPositionSize(
  portfolioValue: number,
  riskPct: number,
  entryPrice: number,
  stopLoss: number
): { usd: number; pct: number } {
  const riskPerShare = Math.abs(entryPrice - stopLoss);
  if (riskPerShare === 0) return { usd: 0, pct: 0 };
  const riskUSD = portfolioValue * (riskPct / 100);
  const shares = riskUSD / riskPerShare;
  const positionUSD = shares * entryPrice;
  const positionPct = (positionUSD / portfolioValue) * 100;
  return { usd: positionUSD, pct: positionPct };
}

/**
 * Calculate Risk:Reward ratio
 */
export function calcRiskReward(
  entryPrice: number,
  stopLoss: number,
  takeProfit: number
): number {
  const risk = Math.abs(entryPrice - stopLoss);
  const reward = Math.abs(takeProfit - entryPrice);
  if (risk === 0) return 0;
  return reward / risk;
}

/**
 * Simple moving average
 */
export function sma(prices: number[], period: number): number[] {
  const result: number[] = [];
  for (let i = period - 1; i < prices.length; i++) {
    const slice = prices.slice(i - period + 1, i + 1);
    result.push(slice.reduce((a, b) => a + b, 0) / period);
  }
  return result;
}

/**
 * Population standard deviation
 */
export function stdDev(values: number[]): number {
  if (values.length === 0) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

/**
 * Daily returns from price series
 */
export function dailyReturns(prices: number[]): number[] {
  const returns: number[] = [];
  for (let i = 1; i < prices.length; i++) {
    returns.push((prices[i] - prices[i - 1]) / prices[i - 1]);
  }
  return returns;
}

/**
 * Maximum drawdown from a price series
 */
export function maxDrawdown(prices: number[]): number {
  if (prices.length < 2) return 0;
  let peak = prices[0];
  let maxDD = 0;
  for (const price of prices) {
    if (price > peak) peak = price;
    const dd = (peak - price) / peak;
    if (dd > maxDD) maxDD = dd;
  }
  return maxDD * 100; // as percentage
}

/**
 * Annualized return from total return and days held
 */
export function annualizeReturn(totalReturnPct: number, days: number): number {
  if (days <= 0) return 0;
  return ((1 + totalReturnPct / 100) ** (365 / days) - 1) * 100;
}
