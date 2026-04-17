import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { SupabaseProvider } from '@/providers/supabase-provider';
import { TenantProvider } from '@/providers/tenant-provider';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Investment Imperatives',
  description: 'Portfolio management tool for licensed financial professionals.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-100`}>
        <SupabaseProvider>
          <TenantProvider>
            {children}
          </TenantProvider>
        </SupabaseProvider>
      </body>
    </html>
  );
}
