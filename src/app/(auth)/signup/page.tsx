'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert } from '@/components/ui/alert';
import { DISCLAIMER } from '@/lib/utils/constants';

export default function SignupPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [licenseAccepted, setLicenseAccepted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!licenseAccepted) {
      setError('You must accept the licensing terms to continue.');
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          license_accepted: true,
        },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
  };

  if (success) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-8 text-center space-y-4">
        <div className="text-4xl">✅</div>
        <h2 className="text-lg font-semibold text-slate-100">Check your email</h2>
        <p className="text-sm text-slate-400">
          We&apos;ve sent a confirmation link to <strong className="text-slate-200">{email}</strong>.
          Click the link to activate your account.
        </p>
        <Link href="/login" className="text-sm text-emerald-400 hover:text-emerald-300">
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-8 space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-100">Create Account</h1>
        <p className="text-sm text-slate-500 mt-1">For licensed financial professionals only</p>
      </div>

      {error && (
        <Alert variant="danger" dismissible onDismiss={() => setError('')}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSignup} className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Jane Doe"
          autoComplete="name"
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
          autoComplete="email"
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Min. 8 characters"
          required
          minLength={8}
          autoComplete="new-password"
        />

        {/* License Acceptance */}
        <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-4 space-y-3">
          <p className="text-xs text-slate-500 leading-relaxed">{DISCLAIMER.FULL}</p>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={licenseAccepted}
              onChange={(e) => setLicenseAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-slate-800 text-emerald-600 focus:ring-emerald-500"
            />
            <span className="text-xs text-slate-400">
              I confirm I am a licensed financial professional operating within an approved vendor environment
              and agree to these terms.
            </span>
          </label>
        </div>

        <Button type="submit" loading={loading} disabled={!licenseAccepted} className="w-full">
          Create Account
        </Button>
      </form>

      <p className="text-sm text-slate-500 text-center">
        Already have an account?{' '}
        <Link href="/login" className="text-emerald-400 hover:text-emerald-300">
          Sign In
        </Link>
      </p>
    </div>
  );
}
