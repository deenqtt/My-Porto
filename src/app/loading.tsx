import { BrandLogo } from '@/components/brand-logo';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center gap-4">
        <BrandLogo className="h-12 w-12 text-[var(--ink)] animate-pulse" />
        <div className="w-36 space-y-2">
          <div className="h-0.5 w-full bg-[var(--border)] rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-[var(--accent)] rounded-full animate-loading" />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            <span>Deden Hidayat</span>
            <span>Sync</span>
          </div>
        </div>
      </div>
    </div>
  );
}
