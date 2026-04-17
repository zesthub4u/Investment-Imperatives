import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function MarketPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Market Update</h1>
        <p className="text-sm text-slate-500 mt-1">Live quotes, macro indicators, and sector performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['S&P 500', 'NASDAQ', 'BTC/USD'].map((index) => (
          <Card key={index}>
            <CardContent className="pt-5">
              <p className="text-xs text-slate-500 uppercase tracking-wider">{index}</p>
              <p className="text-2xl font-bold text-slate-100 mt-1">—</p>
              <p className="text-xs text-slate-600 mt-0.5">Configure Supabase to load</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Market Data</CardTitle>
          <CardDescription>
            Connect your environment variables (Alpha Vantage, CoinGecko, Yahoo Finance) to enable live data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-dashed border-slate-700 p-10 text-center">
            <p className="text-slate-500 text-sm">
              Market data feeds are available once API keys are configured in <code className="text-slate-400">.env.local</code>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
