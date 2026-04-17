'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Alert } from '@/components/ui/alert';
import { addPositionSchema } from '@/lib/utils/validators';

const ASSET_CLASS_OPTIONS = [
  { value: 'equity', label: 'Equity (Stock)' },
  { value: 'etf', label: 'ETF' },
  { value: 'crypto', label: 'Crypto' },
  { value: 'bond', label: 'Bond / Fixed Income' },
  { value: 'cash', label: 'Cash / Money Market' },
  { value: 'other', label: 'Other' },
];

export default function AddPositionPage() {
  const router = useRouter();
  const supabase = createClient();

  const [ticker, setTicker] = useState('');
  const [name, setName] = useState('');
  const [assetClass, setAssetClass] = useState('equity');
  const [quantity, setQuantity] = useState('');
  const [avgCost, setAvgCost] = useState('');
  const [targetAlloc, setTargetAlloc] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setApiError('');

    const parsed = addPositionSchema.safeParse({
      ticker,
      name,
      asset_class: assetClass,
      quantity: Number(quantity),
      avg_cost: Number(avgCost),
      target_allocation: targetAlloc ? Number(targetAlloc) : null,
      notes: notes || null,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        if (issue.path[0]) fieldErrors[issue.path[0] as string] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);

    // Get the user's first portfolio (or we'll create one)
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setApiError('Not authenticated');
      setLoading(false);
      return;
    }

    // Get or create portfolio
    let { data: portfolio } = await supabase
      .from('portfolios')
      .select('id, tenant_id')
      .limit(1)
      .single();

    if (!portfolio) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('tenant_id')
        .eq('id', user.id)
        .single();

      if (!profile) {
        setApiError('Profile not found. Please contact support.');
        setLoading(false);
        return;
      }

      const { data: newPortfolio, error: portfolioError } = await supabase
        .from('portfolios')
        .insert({ name: 'My Portfolio', tenant_id: profile.tenant_id })
        .select()
        .single();

      if (portfolioError) {
        setApiError(portfolioError.message);
        setLoading(false);
        return;
      }
      portfolio = newPortfolio;
    }

    if (!portfolio) {
      setApiError('Could not find or create portfolio.');
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from('positions').insert({
      ...parsed.data,
      portfolio_id: portfolio.id,
      tenant_id: portfolio.tenant_id,
    });

    if (insertError) {
      setApiError(insertError.message);
      setLoading(false);
      return;
    }

    router.push('/portfolio');
    router.refresh();
  };

  return (
    <div className="max-w-lg">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-100">Add Position</h1>
        <p className="text-sm text-slate-500 mt-1">Add a new holding to your portfolio</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Position Details</CardTitle>
        </CardHeader>
        <CardContent>
          {apiError && (
            <Alert variant="danger" dismissible onDismiss={() => setApiError('')} className="mb-4">
              {apiError}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Ticker Symbol"
                value={ticker}
                onChange={(e) => setTicker(e.target.value.toUpperCase())}
                placeholder="AAPL"
                error={errors.ticker}
                required
              />
              <Select
                label="Asset Class"
                value={assetClass}
                onChange={(e) => setAssetClass(e.target.value)}
                options={ASSET_CLASS_OPTIONS}
                error={errors.asset_class}
              />
            </div>

            <Input
              label="Company / Asset Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Apple Inc."
              error={errors.name}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Quantity"
                type="number"
                step="any"
                min="0.00000001"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="10"
                error={errors.quantity}
                required
              />
              <Input
                label="Avg. Cost (USD)"
                type="number"
                step="any"
                min="0"
                value={avgCost}
                onChange={(e) => setAvgCost(e.target.value)}
                placeholder="150.00"
                error={errors.avg_cost}
                required
              />
            </div>

            <Input
              label="Target Allocation % (optional)"
              type="number"
              step="0.01"
              min="0"
              max="100"
              value={targetAlloc}
              onChange={(e) => setTargetAlloc(e.target.value)}
              placeholder="5.0"
              helper="Your desired portfolio weight for this position"
              error={errors.target_allocation}
            />

            <Input
              label="Notes (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Entry rationale, thesis, etc."
              error={errors.notes}
            />

            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={loading}>
                Add Position
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => router.push('/portfolio')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
