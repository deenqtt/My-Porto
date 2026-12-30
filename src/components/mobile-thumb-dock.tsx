'use client';

import { useEffect, useState } from 'react';
import { Briefcase, Command, FileText, Layers, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteProfile } from '@/data/projects';
import { useAppShell } from './theme-provider';

type SectionId = 'work' | 'experience' | 'contact';

export function MobileThumbDock() {
  const { openCommand, commandOpen, lightboxItem } = useAppShell();
  const [active, setActive] = useState<SectionId>('work');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds: SectionId[] = ['work', 'experience', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry?.target?.id) {
          setActive(visibleEntry.target.id as SectionId);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const hideDock = commandOpen || Boolean(lightboxItem);

  const navItems: Array<{ id: SectionId; label: string; href: string; icon: typeof Layers }> = [
    { id: 'work', label: 'Work', href: '#work', icon: Layers },
    { id: 'experience', label: 'Exp', href: '#experience', icon: Briefcase },
    { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
  ];

  return (
    <AnimatePresence>
      {visible && !hideDock && (
        <motion.nav
          aria-label="Mobile quick navigation"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          style={{
            boxShadow: 'var(--shadow-dock)',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
          className="sm:hidden fixed bottom-4 inset-x-4 z-30 mx-auto max-w-[380px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-glass)] backdrop-blur-xl px-2 py-1.5"
        >
          <div className="flex items-center justify-between gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative flex-1 min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10px] font-medium transition-colors active:scale-95 ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="thumb-dock-active"
                      transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                      className="absolute inset-0 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border)]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}

            <button
              type="button"
              onClick={openCommand}
              aria-label="Open quick command palette"
              className="min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl text-[10px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] active:scale-95 transition-transform"
            >
              <Command className="h-4 w-4" />
              <span>Find</span>
            </button>

            <a
              href={siteProfile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--btn-bg)] text-[var(--btn-ink)] text-xs font-medium active:scale-95 transition-transform shrink-0"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>CV</span>
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
