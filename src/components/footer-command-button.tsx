'use client';

import { useAppShell } from './theme-provider';

export function FooterCommandButton() {
  const { openCommand } = useAppShell();

  return (
    <button
      type="button"
      onClick={openCommand}
      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
    >
      <span>Command palette</span>
      <kbd className="px-1.5 py-0.5 rounded border border-[var(--border)] bg-[var(--surface)] text-[10px]">
        ⌘K
      </kbd>
    </button>
  );
}
