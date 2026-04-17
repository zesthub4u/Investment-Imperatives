import { createClient } from '@supabase/supabase-js';

/**
 * Service-role client — bypasses RLS.
 * ONLY use in trusted server contexts (API routes, cron jobs, cache writes).
 * Never expose to the browser.
 *
 * NOTE: Replace `any` with generated Database type after running:
 *   npx supabase gen types typescript --project-id <id> > src/lib/supabase/types.generated.ts
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createAdminClient() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set');
  }
  return createClient<any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
