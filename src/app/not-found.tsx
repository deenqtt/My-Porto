import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-5">
        <p className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">404 · Not Found</p>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-tight">
          Page not found
        </h1>
        <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">
          The page you requested doesn&apos;t exist or has moved to another route.
        </p>
        <div className="pt-2 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-sm font-medium transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
