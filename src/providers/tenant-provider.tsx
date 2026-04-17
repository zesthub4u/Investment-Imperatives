'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useSupabase } from './supabase-provider';
import type { Tenant, Profile, TenantContext } from '@/types/tenant';

const TenantCtx = createContext<TenantContext>({
  tenant: null,
  profile: null,
  isOwner: false,
  isAdmin: false,
  isLoading: true,
});

export function TenantProvider({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { user, isLoading: authLoading } = useSupabase();
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setTenant(null);
      setProfile(null);
      setIsLoading(false);
      return;
    }

    const load = async () => {
      // Fetch profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (!profileData) {
        setIsLoading(false);
        return;
      }

      setProfile(profileData as Profile);

      // Fetch tenant
      const { data: tenantData } = await supabase
        .from('tenants')
        .select('*')
        .eq('id', profileData.tenant_id)
        .single();

      setTenant(tenantData as Tenant);
      setIsLoading(false);
    };

    load();
  }, [user, authLoading, supabase]);

  return (
    <TenantCtx.Provider
      value={{
        tenant,
        profile,
        isOwner: profile?.role === 'owner',
        isAdmin: profile?.role === 'owner' || profile?.role === 'admin',
        isLoading,
      }}
    >
      {children}
    </TenantCtx.Provider>
  );
}

export function useTenant() {
  return useContext(TenantCtx);
}
