'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteProfile } from '@/data/projects';
import { BrandLogo } from './brand-logo';
import { useAppShell } from './theme-provider';

const navLinks = [
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
] as const;

export function Navbar() {
  const { theme, mounted, toggleTheme, openCommand } = useAppShell();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-22% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[var(--surface-glass)] backdrop-blur-xl border-b border-[var(--border)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-shell h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-[14px] font-medium tracking-[-0.02em] text-[var(--ink)] hover:opacity-90 active:scale-[0.98] transition-all shrink-0"
        >
          <BrandLogo interactive className="h-[22px] w-[22px] shrink-0" />
          <span>{siteProfile.name}</span>
        </Link>

        {/* Desktop navigation with scroll-spy indicator */}
        <nav aria-label="Primary" className="hidden sm:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 rounded-lg text-[13px] transition-colors ${
                  isActive
                    ? 'text-[var(--ink)] font-medium'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}

          <span aria-hidden="true" className="mx-3 h-3.5 w-px bg-[var(--border)]" />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openCommand}
              aria-label="Open command palette"
              className="inline-flex items-center h-8 px-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink)] active:scale-[0.97] transition-all"
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-[var(--ink-secondary)] hover:text-[var(--ink)] active:scale-[0.95] transition-all"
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
              className="inline-flex items-center h-8 px-3 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-[12px] font-medium hover:opacity-90 active:scale-[0.97] transition-all"
            >
              CV
            </a>
          </div>
        </nav>

        {/* Mobile top controls (40px ergonomic hit targets; primary actions also in bottom thumb dock) */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] active:scale-95 transition-transform"
          >
            {mounted ? (
              theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <Sun className="h-4 w-4 opacity-0" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] active:scale-95 transition-transform"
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
              className="flex items-center min-h-[44px] text-sm text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-[var(--border)] flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openCommand();
              }}
              className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-xs text-[var(--ink)]"
            >
              ⌘K
            </button>
            <a
              href={siteProfile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center flex-1 min-h-[44px] rounded-xl bg-[var(--btn-bg)] text-[var(--btn-ink)] text-sm font-medium"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
