import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PROJECTION_DEFAULTS } from '@/lib/utils/constants';

export default function ProjectionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Projection Modeler</h1>
        <p className="text-sm text-slate-500 mt-1">Probability-weighted base / best / worst case scenarios</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Horizon</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{PROJECTION_DEFAULTS.HORIZON_DAYS}d</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Lookback Window</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{PROJECTION_DEFAULTS.LOOKBACK_DAYS}d</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Std Dev Multiplier</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">±{PROJECTION_DEFAULTS.STD_DEV_MULTIPLIER}σ</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Base Case', weight: PROJECTION_DEFAULTS.BASE_WEIGHT, color: 'text-sky-400' },
          { label: 'Best Case', weight: PROJECTION_DEFAULTS.BEST_WEIGHT, color: 'text-emerald-400' },
          { label: 'Worst Case', weight: PROJECTION_DEFAULTS.WORST_WEIGHT, color: 'text-red-400' },
        ].map((scenario) => (
          <Card key={scenario.label}>
            <CardContent className="pt-5">
              <p className={`text-sm font-semibold ${scenario.color}`}>{scenario.label}</p>
              <p className="text-2xl font-bold text-slate-100 mt-1">—</p>
              <p className="text-xs text-slate-500">Weight: {(scenario.weight * 100).toFixed(0)}%</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Projection Charts</CardTitle>
          <CardDescription>Requires historical price data — coming in Phase 2</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-dashed border-slate-700 p-10 text-center">
            <p className="text-slate-500 text-sm">
              Connect market data and add positions to generate probability-weighted projections.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
