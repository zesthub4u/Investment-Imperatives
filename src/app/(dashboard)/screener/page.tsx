import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RISK } from '@/lib/utils/constants';

export default function ScreenerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Trade Screener</h1>
        <p className="text-sm text-slate-500 mt-1">Rule-based trade proposal generator</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Min R:R Ratio</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{RISK.MIN_RISK_REWARD_RATIO}:1</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Max Risk / Trade</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{RISK.MAX_RISK_PER_TRADE_PCT}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Max Portfolio Risk</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{RISK.MAX_PORTFOLIO_RISK_PCT}%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trade Proposals</CardTitle>
          <CardDescription>
            Screening engine enforces minimum {RISK.MIN_RISK_REWARD_RATIO}:1 R:R, max {RISK.MAX_RISK_PER_TRADE_PCT}% position risk, and parabolic move detection
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-dashed border-slate-700 p-10 text-center">
            <p className="text-slate-500 text-sm">
              Screener engine coming in Phase 2. Add positions and configure your watchlist to enable.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
