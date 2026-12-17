'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-5">
        <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">
          Error {error.digest ? `· ${error.digest}` : ''}
        </p>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-tight">
          Something went wrong
        </h1>
        <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">
          An unexpected error occurred while rendering this view. Try reloading or return home.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-sm font-medium transition-opacity hover:opacity-90"
          >
            <RotateCcw className="h-4 w-4" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-[var(--border-strong)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-elevated)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
