'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';

export type Theme = 'dark' | 'light';

export interface LightboxMedia {
  type: 'video' | 'image';
  src: string;
  poster?: string;
  alt: string;
  title: string;
  caption?: string;
  width?: number;
  height?: number;
}

interface AppShellContextValue {
  theme: Theme;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  openCommand: () => void;
  lightboxItem: LightboxMedia | null;
  openLightbox: (item: LightboxMedia) => void;
  closeLightbox: () => void;
}

const AppShellContext = createContext<AppShellContextValue | null>(null);

export function AppShellProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxMedia | null>(null);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setThemeState(isDark ? 'dark' : 'light');
    setMounted(true);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      window.localStorage.setItem('theme', next);
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const openLightbox = useCallback((item: LightboxMedia) => setLightboxItem(item), []);
  const closeLightbox = useCallback(() => setLightboxItem(null), []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AppShellContext.Provider
      value={{
        theme,
        mounted,
        toggleTheme,
        setTheme,
        commandOpen,
        setCommandOpen,
        openCommand,
        lightboxItem,
        openLightbox,
        closeLightbox,
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppShellContext.Provider>
  );
}

export function useAppShell(): AppShellContextValue {
  const ctx = useContext(AppShellContext);
  if (!ctx) {
    throw new Error('useAppShell must be used within AppShellProvider');
  }
  return ctx;
}
