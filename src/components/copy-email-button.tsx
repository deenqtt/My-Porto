'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { siteProfile } from '@/data/projects';

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(siteProfile.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="w-full flex items-center justify-between gap-3 py-3 border-b border-[var(--border)] text-left group"
    >
      <div className="min-w-0">
        <span className="block font-mono text-[11px] text-[var(--ink-muted)]">Email</span>
        <span className="text-sm font-medium text-[var(--ink)] group-hover:opacity-80 transition-opacity truncate block">
          {siteProfile.email}
        </span>
      </div>
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] text-[var(--ink-secondary)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--ink)] transition-colors shrink-0">
        {copied ? (
          <>
            <Check className="h-3 w-3 text-[#22c55e]" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" />
            Copy
          </>
        )}
      </span>
    </button>
  );
}
