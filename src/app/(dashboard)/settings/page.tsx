import React from 'react';
import { createClient } from '@/lib/supabase/server';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DISCLAIMER } from '@/lib/utils/constants';

export default async function SettingsPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = user
    ? await supabase.from('profiles').select('*, tenants(*)').eq('id', user.id).single()
    : { data: null };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Account and tenant configuration</p>
      </div>

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-xs text-slate-500">Email</p>
            <p className="text-sm text-slate-200">{user?.email ?? '—'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Role</p>
            <p className="text-sm text-slate-200 capitalize">{(profile as Record<string, unknown>)?.role as string ?? '—'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Member since</p>
            <p className="text-sm text-slate-200">
              {user?.created_at
                ? new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(new Date(user.created_at))
                : '—'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Tenant */}
      <Card>
        <CardHeader>
          <CardTitle>Tenant</CardTitle>
          <CardDescription>Your organisation / vendor workspace</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-xs text-slate-500">Tenant Name</p>
            <p className="text-sm text-slate-200">{(profile as Record<string, unknown> | null)?.tenants ? ((profile as Record<string, unknown>).tenants as Record<string, unknown>)?.name as string : '—'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Plan</p>
            <p className="text-sm text-slate-200 capitalize">{(profile as Record<string, unknown> | null)?.tenants ? ((profile as Record<string, unknown>).tenants as Record<string, unknown>)?.plan as string : '—'}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">License Accepted</p>
            <p className="text-sm text-slate-200">
              {(profile as Record<string, unknown> | null)?.tenants && ((profile as Record<string, unknown>).tenants as Record<string, unknown>)?.license_accepted ? 'Yes ✓' : 'No'}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Card>
        <CardHeader>
          <CardTitle>Licensing & Disclaimer</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-slate-500 leading-relaxed">{DISCLAIMER.FULL}</p>
        </CardContent>
      </Card>
    </div>
  );
}
