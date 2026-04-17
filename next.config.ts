import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  serverExternalPackages: ['yahoo-finance2'],
  images: {
    remotePatterns: [],
  },
  // Next.js 16 uses Turbopack by default
  turbopack: {},
  // Provide placeholder values at build time so static pages can prerender
  // without throwing. Real values must be set in .env.local / container env.
  env: {
    NEXT_PUBLIC_SUPABASE_URL:
      process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://placeholder.supabase.co',
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'placeholder-anon-key',
  },
};

export default nextConfig;
