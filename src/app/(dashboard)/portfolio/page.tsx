import React from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '@/components/ui/table';
import { formatCurrency, formatPercent, pnlColor } from '@/lib/utils/format';

export default async function PortfolioPage() {
  const supabase = await createClient();

  const { data: portfolios } = await supabase
    .from('portfolios')
    .select('*')
    .order('created_at', { ascending: false });

  const { data: positions } = await supabase
    .from('positions')
    .select('*')
    .order('ticker');

  const hasPortfolios = portfolios && portfolios.length > 0;
  const hasPositions = positions && positions.length > 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-100">Portfolio</h1>
          <p className="text-sm text-slate-500 mt-1">Track your positions and P&L</p>
        </div>
        <Link href="/portfolio/new">
          <Button size="sm">+ Add Position</Button>
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Total Value</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">
              {hasPositions ? '—' : formatCurrency(0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Total P&L</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">—</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Positions</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">
              {positions?.length ?? 0}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <p className="text-xs text-slate-500 uppercase tracking-wider">Portfolios</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">
              {portfolios?.length ?? 0}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Positions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Positions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {hasPositions ? (
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Ticker</TableHeader>
                  <TableHeader>Name</TableHeader>
                  <TableHeader>Class</TableHeader>
                  <TableHeader className="text-right">Qty</TableHeader>
                  <TableHeader className="text-right">Avg Cost</TableHeader>
                  <TableHeader className="text-right">Current</TableHeader>
                  <TableHeader className="text-right">P&L</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {positions.map((pos) => (
                  <TableRow key={pos.id}>
                    <TableCell className="font-mono font-semibold text-slate-200">
                      {pos.ticker}
                    </TableCell>
                    <TableCell>{pos.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{pos.asset_class}</Badge>
                    </TableCell>
                    <TableCell className="text-right">{pos.quantity}</TableCell>
                    <TableCell className="text-right">{formatCurrency(pos.avg_cost)}</TableCell>
                    <TableCell className="text-right text-slate-500">—</TableCell>
                    <TableCell className="text-right text-slate-500">—</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="p-12 text-center">
              <p className="text-slate-500 text-sm mb-4">No positions yet.</p>
              <Link href="/portfolio/new">
                <Button size="sm">Add Your First Position</Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>

      {!hasPortfolios && (
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-slate-500 text-sm">
              You don&apos;t have a portfolio yet. Create one to start tracking positions.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
