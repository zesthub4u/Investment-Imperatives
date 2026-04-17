import { createBrowserClient } from '@supabase/ssr';

// NOTE: Replace `any` with generated Database type after running:
//   npx supabase gen types typescript --project-id <id> > src/lib/supabase/types.generated.ts
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createClient() {
  return createBrowserClient<any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
