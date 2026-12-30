'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Maximize2, Pause, Play } from 'lucide-react';
import { siteProfile } from '@/data/projects';
import { useAppShell } from './theme-provider';

export function HeroCinema() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const { openCommand, openLightbox } = useAppShell();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  // Subtle GPU-composited scroll parallax/scale on the cinema stage
  const stageScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.982, 1, 0.99]);
  const stageY = useTransform(scrollYProgress, [0, 1], [12, -16]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  return (
    <section className="container-shell pt-10 sm:pt-16 pb-20 sm:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Semantic availability pill */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-[12px] font-medium text-[var(--ink)] mb-5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
          </span>
          <span>{siteProfile.availability}</span>
        </div>

        {/* Bold editorial display headline */}
        <h1 className="type-display max-w-[840px]">
          {siteProfile.headline}
        </h1>

        {/* Action row with tactile micro-interactions & ergonomic 44px mobile touch targets */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <motion.a
              href="#work"
              whileTap={{ scale: 0.97 }}
              className="group inline-flex flex-1 sm:flex-none items-center justify-center gap-2 min-h-[44px] sm:min-h-[42px] px-5 rounded-xl bg-[var(--btn-bg)] text-[var(--btn-ink)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <span>Explore work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.a>
            <motion.a
              href="#contact"
              whileTap={{ scale: 0.97 }}
              className="inline-flex flex-1 sm:flex-none items-center justify-center min-h-[44px] sm:min-h-[42px] px-5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-elevated)] transition-colors"
            >
              Get in touch
            </motion.a>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] text-[var(--ink-secondary)]">
            <a
              href={siteProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors inline-flex items-center gap-1 py-1"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href={siteProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors inline-flex items-center gap-1 py-1"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href={`mailto:${siteProfile.email}`}
              className="hover:text-[var(--ink)] transition-colors py-1"
            >
              Email
            </a>
            <button
              type="button"
              onClick={openCommand}
              className="hidden sm:inline-flex items-center gap-1.5 text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors font-mono text-[11px]"
            >
              Press ⌘K
            </button>
          </div>
        </div>
      </motion.div>

      {/* Featured Cinema Showreel Stage with subtle scroll-linked motion */}
      <motion.div
        ref={stageRef}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        style={prefersReduced ? undefined : { scale: stageScale, y: stageY }}
        className="mt-10 sm:mt-12 relative rounded-2xl border border-[var(--border-strong)] bg-[#08080a] overflow-hidden shadow-[0_24px_64px_-24px_rgba(0,0,0,0.65)] group"
      >
        <div className="relative aspect-video max-h-[540px] w-full bg-[#08080a]">
          <video
            ref={videoRef}
            src="/media/smartrack-demo.mp4"
            poster="/media/smartrack-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />

          {/* Bottom floating control bar */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-4 sm:px-6 pt-16 pb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span className="text-[13px] font-medium text-white">SMARTRACK DCIM</span>
                <span className="hidden md:inline text-[12px] text-white/70">
                  · Live telemetry, 3D rack HMI &amp; BMS Protocol OUT
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={paused ? 'Play showreel' : 'Pause showreel'}
                className="inline-flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-white/15 bg-black/55 backdrop-blur-sm text-white hover:bg-black/80 active:scale-95 transition-all"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() =>
                  openLightbox({
                    type: 'video',
                    src: '/media/smartrack-demo.mp4',
                    poster: '/media/smartrack-poster.webp',
                    alt: 'SMARTRACK DCIM showreel',
                    title: 'SMARTRACK — DCIM Platform',
                    caption: '3D rack HMI, real-time overview, rPDU power telemetry & BMS integration',
                  })
                }
                aria-label="Expand showreel"
                className="inline-flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-white/15 bg-black/55 backdrop-blur-sm text-white hover:bg-black/80 active:scale-95 transition-all"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>

              <a
                href="https://smartrack-software.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 h-9 sm:h-8 px-3.5 rounded-lg bg-white text-[#050505] text-xs font-medium hover:bg-white/90 active:scale-95 transition-all"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <Link
                href="/work/smartrack"
                className="hidden sm:inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-white/15 bg-black/55 backdrop-blur-sm text-white text-xs font-medium hover:bg-black/80 active:scale-95 transition-all"
              >
                Case study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
