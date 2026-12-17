'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderKanban,
  Moon,
  Navigation,
  Search,
  Sun,
} from 'lucide-react';
import { projects, siteProfile } from '@/data/projects';
import { useAppShell } from './theme-provider';

interface CommandItem {
  id: string;
  group: 'Navigate' | 'Projects' | 'Actions';
  label: string;
  meta?: string;
  keywords?: string;
  icon: 'nav' | 'project' | 'copy' | 'cv' | 'theme' | 'external';
  run: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, theme, toggleTheme } = useAppShell();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navigateTo = (href: string) => {
      setCommandOpen(false);
      router.push(href);
    };

    const openExternal = (url: string) => {
      setCommandOpen(false);
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    return [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Home',
        meta: '/',
        icon: 'nav',
        run: () => navigateTo('/'),
      },
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Selected Work',
        meta: '#work',
        icon: 'nav',
        run: () => navigateTo('/#work'),
      },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Experience & Education',
        meta: '#experience',
        icon: 'nav',
        run: () => navigateTo('/#experience'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact',
        meta: '#contact',
        icon: 'nav',
        run: () => navigateTo('/#contact'),
      },
      ...projects.map<CommandItem>((project) => ({
        id: `project-${project.slug}`,
        group: 'Projects',
        label: project.title,
        meta: project.category,
        keywords: `${project.tech.join(' ')} ${project.outcome}`,
        icon: 'project',
        run: () => navigateTo(`/work/${project.slug}`),
      })),
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copied ? 'Copied email address' : 'Copy email address',
        meta: siteProfile.email,
        keywords: 'email contact mail',
        icon: 'copy',
        run: () => {
          navigator.clipboard?.writeText(siteProfile.email).catch(() => {});
          setCopied(true);
          window.setTimeout(() => {
            setCopied(false);
            setCommandOpen(false);
          }, 650);
        },
      },
      {
        id: 'action-cv',
        group: 'Actions',
        label: 'Download CV (PDF)',
        meta: 'CV-DedenHidayat.pdf',
        keywords: 'resume curriculum vitae pdf',
        icon: 'cv',
        run: () => openExternal(siteProfile.cvUrl),
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme',
        meta: theme === 'dark' ? 'Swiss Light' : 'Editorial Dark',
        keywords: 'appearance dark light mode',
        icon: 'theme',
        run: () => {
          toggleTheme();
          setCommandOpen(false);
        },
      },
      {
        id: 'action-demo',
        group: 'Actions',
        label: 'Open SMARTRACK Live Demo',
        meta: 'smartrack-software.vercel.app',
        keywords: 'dcim live demo preview',
        icon: 'external',
        run: () => openExternal('https://smartrack-software.vercel.app/'),
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        meta: 'github.com/deenqtt',
        icon: 'external',
        run: () => openExternal(siteProfile.github),
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        meta: 'linkedin.com',
        icon: 'external',
        run: () => openExternal(siteProfile.linkedin),
      },
    ];
  }, [copied, router, setCommandOpen, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const haystack = `${item.label} ${item.meta ?? ''} ${item.keywords ?? ''} ${item.group}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, commandOpen]);

  useEffect(() => {
    if (!commandOpen) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [commandOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setCommandOpen(false);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen, filtered, activeIndex, setCommandOpen]);

  const groups: Array<CommandItem['group']> = ['Navigate', 'Projects', 'Actions'];

  const renderIcon = (kind: CommandItem['icon']) => {
    switch (kind) {
      case 'nav':
        return <Navigation className="h-3.5 w-3.5" />;
      case 'project':
        return <FolderKanban className="h-3.5 w-3.5" />;
      case 'copy':
        return copied ? <Check className="h-3.5 w-3.5 text-[#22c55e]" /> : <Copy className="h-3.5 w-3.5" />;
      case 'cv':
        return <FileText className="h-3.5 w-3.5" />;
      case 'theme':
        return theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />;
      case 'external':
        return <ArrowUpRight className="h-3.5 w-3.5" />;
    }
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm px-4 pt-[14vh]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[520px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 h-12 border-b border-[var(--border)]">
              <Search className="h-4 w-4 text-[var(--ink-muted)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Type a command or search projects..."
                aria-label="Search commands and projects"
                className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded border border-[var(--border)] font-mono text-[10px] text-[var(--ink-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--ink-muted)]">
                  No matching commands.
                </p>
              ) : (
                groups.map((group) => {
                  const groupItems = filtered.filter((item) => item.group === group);
                  if (!groupItems.length) return null;

                  return (
                    <div key={group} className="mb-2 last:mb-0">
                      <div className="px-2.5 py-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
                        {group}
                      </div>
                      {groupItems.map((item) => {
                        const globalIndex = filtered.indexOf(item);
                        const isActive = globalIndex === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIndex)}
                            onClick={item.run}
                            className={`w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left text-sm transition-colors ${
                              isActive
                                ? 'bg-[var(--surface-elevated)] text-[var(--ink)]'
                                : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span className="text-[var(--ink-muted)] shrink-0">
                                {renderIcon(item.icon)}
                              </span>
                              <span className="truncate font-medium">{item.label}</span>
                            </span>
                            {item.meta && (
                              <span className="font-mono text-[11px] text-[var(--ink-muted)] shrink-0 truncate max-w-[160px]">
                                {item.meta}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-[11px] text-[var(--ink-muted)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
