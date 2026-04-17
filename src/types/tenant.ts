export type UserRole = 'owner' | 'admin' | 'viewer';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  license_accepted: boolean;
  license_accepted_at?: string;
  plan: 'hobbyist' | 'professional' | 'enterprise';
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  tenant_id: string;
  email: string;
  full_name?: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface TenantContext {
  tenant: Tenant | null;
  profile: Profile | null;
  isOwner: boolean;
  isAdmin: boolean;
  isLoading: boolean;
}
