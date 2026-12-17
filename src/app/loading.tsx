export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--bg)] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-[220px] space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-muted)]">
          <span>Deden Hidayat</span>
          <span className="tabular-nums">Loading</span>
        </div>
        <div className="h-0.5 w-full bg-[var(--border)] rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-[var(--ink)] rounded-full animate-loading" />
        </div>
      </div>
    </div>
  );
}
