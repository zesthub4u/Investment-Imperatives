import React from 'react';
import Link from 'next/link';
import { DISCLAIMER, APP } from '@/lib/utils/constants';

const FEATURES = [
  {
    title: 'Morning Report',
    description: 'AI-generated daily briefing: portfolio highlights, market conditions, and action items.',
    icon: '📋',
  },
  {
    title: 'Market Update',
    description: 'Live quotes, macro indicators, and sector performance powered by free-tier data feeds.',
    icon: '📈',
  },
  {
    title: 'Trade Screener',
    description: 'Rule-based screener enforcing minimum 2:1 R:R, position sizing, and parabolic move detection.',
    icon: '🔍',
  },
  {
    title: 'Rebalancing Engine',
    description: 'Drift-triggered rebalancing suggestions against your target asset-class allocations.',
    icon: '⚖️',
  },
  {
    title: 'Projection Modeler',
    description: 'Probability-weighted base/best/worst projections over customizable time horizons.',
    icon: '🔭',
  },
  {
    title: 'Risk Alert System',
    description: 'Real-time alerts for drawdowns, concentration risk, stop-loss proximity, and volatility spikes.',
    icon: '🚨',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Disclaimer Bar */}
      <div className="bg-amber-950/80 border-b border-amber-800/60 px-4 py-2 text-xs text-amber-300 text-center">
        ⚠️ {DISCLAIMER.SHORT}
      </div>

      {/* Nav */}
      <nav className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-emerald-600 flex items-center justify-center font-bold text-sm">II</div>
          <span className="font-semibold">{APP.NAME}</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">
            Sign In
          </Link>
          <Link
            href="/signup"
            className="text-sm bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-md transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-24 text-center max-w-4xl mx-auto">
        <div className="inline-block bg-emerald-900/40 border border-emerald-700/50 text-emerald-400 text-xs px-3 py-1 rounded-full mb-6">
          For Licensed Professionals Only
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-50 mb-6 leading-tight">
          Your Personal{' '}
          <span className="text-emerald-400">Hedge Fund Manager</span>
          <br />in a Web App
        </h1>
        <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
          A multi-tenant portfolio management platform designed for licensed financial vendors.
          Six integrated modules. Rule-based logic. Zero guesswork.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/signup"
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Start Free
          </Link>
          <Link
            href="/login"
            className="border border-slate-700 text-slate-300 hover:border-slate-600 hover:text-slate-100 px-8 py-3 rounded-lg font-medium transition-colors"
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold text-slate-200 text-center mb-12">Six Core Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 hover:border-slate-700 transition-colors">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-slate-200 mb-2">{f.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Licensing Notice */}
      <section className="px-6 py-12 border-t border-slate-800">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Licensing Notice</h3>
          <p className="text-xs text-slate-600 leading-relaxed">{DISCLAIMER.FULL}</p>
        </div>
      </section>
    </div>
  );
}
