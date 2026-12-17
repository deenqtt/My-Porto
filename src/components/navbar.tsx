'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteProfile } from '@/data/projects';
import { useAppShell } from './theme-provider';

const navLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const { theme, mounted, toggleTheme, openCommand } = useAppShell();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="text-[14px] font-medium tracking-[-0.02em] text-[var(--ink)] hover:opacity-80 transition-opacity shrink-0"
        >
          {siteProfile.name}
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden sm:flex items-center gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <span aria-hidden="true" className="h-3.5 w-px bg-[var(--border)]" />

          <button
            type="button"
            onClick={openCommand}
            aria-label="Open command palette"
            className="inline-flex items-center h-7 px-2 rounded-md border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
          >
            ⌘K
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
          >
            {mounted ? (
              theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )
            ) : (
              <Sun className="h-3.5 w-3.5 opacity-0" />
            )}
          </button>

          <a
            href={siteProfile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center h-7 px-2.5 rounded-md bg-[var(--btn-bg)] text-[var(--btn-ink)] text-[12px] font-medium hover:opacity-90 transition-opacity"
          >
            CV
          </a>
        </nav>

        {/* Mobile controls */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={openCommand}
            aria-label="Open command palette"
            className="inline-flex items-center h-8 px-2 rounded-md border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] text-[var(--ink-secondary)]"
          >
            ⌘K
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)]"
          >
            {mounted ? (
              theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )
            ) : (
              <Sun className="h-3.5 w-3.5 opacity-0" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="sm:hidden border-t border-[var(--border)] bg-[var(--bg)] px-5 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-[var(--border)]">
            <a
              href={siteProfile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center w-full h-9 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-sm font-medium"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
