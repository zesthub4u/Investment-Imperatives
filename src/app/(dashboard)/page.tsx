import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const MORNING_CARDS = [
  { title: 'Portfolio Value', value: '—', subtitle: 'Connect your Supabase to load data' },
  { title: 'Daily P&L', value: '—', subtitle: 'Today vs. yesterday close' },
  { title: 'Active Alerts', value: '—', subtitle: 'Unacknowledged risk flags' },
  { title: 'Open Proposals', value: '—', subtitle: 'Trade screener pending review' },
];

export default function MorningReportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Morning Report</h1>
        <p className="text-sm text-slate-500 mt-1">
          Your daily portfolio intelligence briefing
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MORNING_CARDS.map((card) => (
          <Card key={card.title}>
            <CardContent className="pt-5">
              <p className="text-xs text-slate-500 uppercase tracking-wider">{card.title}</p>
              <p className="text-2xl font-bold text-slate-100 mt-1">{card.value}</p>
              <p className="text-xs text-slate-600 mt-0.5">{card.subtitle}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Briefing Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Briefing</CardTitle>
          <CardDescription>
            Daily briefings are generated once portfolio data is connected
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-dashed border-slate-700 p-8 text-center">
            <p className="text-slate-500 text-sm">
              No briefing yet. Add your first portfolio and positions to get started.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
