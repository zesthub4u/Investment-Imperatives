'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils/cn';

type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  children: React.ReactNode;
}

const variantClasses: Record<AlertVariant, string> = {
  info: 'border-sky-700/50 bg-sky-900/20 text-sky-300',
  success: 'border-emerald-700/50 bg-emerald-900/20 text-emerald-300',
  warning: 'border-amber-700/50 bg-amber-900/20 text-amber-300',
  danger: 'border-red-700/50 bg-red-900/20 text-red-300',
};

const titleClasses: Record<AlertVariant, string> = {
  info: 'text-sky-200',
  success: 'text-emerald-200',
  warning: 'text-amber-200',
  danger: 'text-red-200',
};

export function Alert({ variant = 'info', title, dismissible, onDismiss, className, children, ...props }: AlertProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss?.();
  };

  return (
    <div
      role="alert"
      className={cn(
        'rounded-lg border px-4 py-3 text-sm',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          {title && (
            <p className={cn('font-semibold mb-0.5', titleClasses[variant])}>{title}</p>
          )}
          {children}
        </div>
        {dismissible && (
          <button
            onClick={handleDismiss}
            className="shrink-0 opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Dismiss"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
