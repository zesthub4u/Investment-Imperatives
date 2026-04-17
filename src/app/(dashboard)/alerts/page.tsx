import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { RISK } from '@/lib/utils/constants';
import type { RiskAlert } from '@/types/alerts';

export default async function AlertsPage() {
  const supabase = await createClient();

  const { data: rawAlerts } = await supabase
    .from('risk_alerts')
    .select('*')
    .eq('acknowledged', false)
    .order('created_at', { ascending: false })
    .limit(50);

  const alerts = (rawAlerts ?? []) as RiskAlert[];
  const critical = alerts.filter((a) => a.severity === 'critical');
  const warnings = alerts.filter((a) => a.severity === 'warning');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Risk Alerts</h1>
        <p className="text-sm text-slate-500 mt-1">Active risk flags requiring attention</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Critical</p>
            <p className="text-2xl font-bold text-red-400 mt-1">{critical.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Warnings</p>
            <p className="text-2xl font-bold text-amber-400 mt-1">{warnings.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Max DD Threshold</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{RISK.DRAWDOWN_CRITICAL_PCT}%</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Alerts</CardTitle>
          <CardDescription>
            {alerts && alerts.length > 0
              ? `${alerts.length} unacknowledged alert${alerts.length !== 1 ? 's' : ''}`
              : 'No active alerts'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {alerts && alerts.length > 0 ? (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="rounded-lg border border-slate-700 bg-slate-900/40 p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge
                        variant={
                          alert.severity === 'critical'
                            ? 'danger'
                            : alert.severity === 'warning'
                            ? 'warning'
                            : 'info'
                        }
                      >
                        {alert.severity}
                      </Badge>
                      {alert.ticker && (
                        <span className="text-xs font-mono text-slate-400">{alert.ticker}</span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-slate-200">{alert.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{alert.message}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-700 p-10 text-center">
              <p className="text-slate-500 text-sm">
                No active alerts. Add positions and connect market data to enable risk monitoring.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
