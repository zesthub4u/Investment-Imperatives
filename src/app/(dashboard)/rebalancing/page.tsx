import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DEFAULT_ALLOCATIONS } from '@/lib/utils/constants';

export default function RebalancingPage() {
  const allocEntries = Object.entries(DEFAULT_ALLOCATIONS).filter(([, v]) => v > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Rebalancing Engine</h1>
        <p className="text-sm text-slate-500 mt-1">Drift-triggered rebalancing against target allocations</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Default Target Allocations</CardTitle>
          <CardDescription>Customise these in Settings per portfolio</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {allocEntries.map(([cls, pct]) => (
              <div key={cls} className="rounded-lg border border-slate-700 bg-slate-900/40 p-4">
                <p className="text-xs text-slate-500 capitalize">{cls}</p>
                <p className="text-xl font-bold text-slate-100">{pct}%</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rebalancing Suggestions</CardTitle>
          <CardDescription>Coming in Phase 2 — requires live market prices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-dashed border-slate-700 p-10 text-center">
            <p className="text-slate-500 text-sm">
              Add positions, configure target allocations, and connect market data to generate rebalancing suggestions.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
