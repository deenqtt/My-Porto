'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const SESSION_KEY = 'dh_signal_intro_seen_v1';

export function LogoIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Proceed even if storage is unavailable
    }

    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1180);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        setVisible(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] cursor-pointer select-none"
        >
          <div className="flex flex-col items-center gap-5">
            {/* Animated Signal Gateway Logo Assembly */}
            <motion.svg
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-20 w-20 sm:h-24 sm:w-24 text-[var(--ink)]"
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Top modular rack bar */}
              <motion.path
                d="M24 16H61.333C70.538 16 78 23.462 78 32.667C78 34.508 76.508 36 74.667 36H20C17.791 36 16 34.209 16 32V24C16 19.582 19.582 16 24 16Z"
                fill="currentColor"
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Middle left spine node */}
              <motion.rect
                x="16"
                y="50"
                width="20"
                height="20"
                rx="6"
                fill="currentColor"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '26px 60px' }}
              />

              {/* Middle active signal channel */}
              <motion.rect
                x="44"
                y="50"
                width="38"
                height="20"
                rx="10"
                fill="currentColor"
                initial={{ opacity: 0, scaleX: 0.15, x: -10 }}
                animate={{ opacity: 1, scaleX: 1, x: 0 }}
                transition={{ duration: 0.32, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '44px 60px' }}
              />

              {/* Bottom modular rack bar */}
              <motion.path
                d="M20 84H74.667C76.508 84 78 85.492 78 87.333C78 96.538 70.538 104 61.333 104H24C19.582 104 16 100.418 16 96V88C16 85.791 17.791 84 20 84Z"
                fill="currentColor"
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.32, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Expanding telemetry signal ripple */}
              <motion.circle
                cx="98"
                cy="60"
                r="10"
                stroke="var(--accent)"
                strokeWidth="2.5"
                fill="none"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: [0, 0.75, 0], scale: [0.9, 2.1, 2.5] }}
                transition={{ duration: 0.58, delay: 0.42, ease: 'easeOut' }}
                style={{ transformOrigin: '98px 60px' }}
              />

              {/* Emitted live telemetry packet */}
              <motion.circle
                cx="98"
                cy="60"
                r="10"
                fill="var(--accent)"
                initial={{ opacity: 0, x: -24, scale: 0.5 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 24,
                  delay: 0.34,
                }}
                style={{ transformOrigin: '98px 60px' }}
              />
            </motion.svg>

            {/* Minimal typographic confirmation */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-1.5"
            >
              <span className="text-[14px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                Deden Hidayat
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                IoT Developer · Systems
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
