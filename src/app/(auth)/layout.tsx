import React from 'react';
import Link from 'next/link';
import { DISCLAIMER, APP } from '@/lib/utils/constants';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Disclaimer Bar */}
      <div className="bg-amber-950/80 border-b border-amber-800/60 px-4 py-2 text-xs text-amber-300 text-center">
        ⚠️ {DISCLAIMER.SHORT}
      </div>

      {/* Logo */}
      <div className="px-6 py-4 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2 w-fit">
          <div className="h-8 w-8 rounded-md bg-emerald-600 flex items-center justify-center font-bold text-sm text-white">
            II
          </div>
          <span className="font-semibold text-slate-100">{APP.NAME}</span>
        </Link>
      </div>

      {/* Centered Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
