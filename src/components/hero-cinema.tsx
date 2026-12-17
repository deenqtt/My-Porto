'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Maximize2, Pause, Play } from 'lucide-react';
import { siteProfile } from '@/data/projects';
import { useAppShell } from './theme-provider';

export function HeroCinema() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const { openCommand, openLightbox } = useAppShell();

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
    <section className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-16 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Availability line */}
        <div className="inline-flex items-center gap-2.5 text-[13px] text-[var(--ink-secondary)] mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22c55e]" />
          </span>
          <span>{siteProfile.availability}</span>
        </div>

        {/* Bold editorial headline */}
        <h1 className="text-[clamp(2.1rem,4.9vw,3.65rem)] font-medium tracking-[-0.04em] leading-[1.06] text-[var(--ink)] max-w-[820px]">
          {siteProfile.headline}
        </h1>

        {/* Action row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Explore work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center h-10 px-4 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-elevated)] transition-colors"
            >
              Get in touch
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[13px] text-[var(--ink-secondary)]">
            <a
              href={siteProfile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors inline-flex items-center gap-1"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href={siteProfile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors inline-flex items-center gap-1"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href={`mailto:${siteProfile.email}`}
              className="hover:text-[var(--ink)] transition-colors"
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

      {/* Featured Cinema Showreel Stage */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 sm:mt-10 relative rounded-2xl border border-[var(--border)] bg-[#08080a] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] group"
      >
        <div className="relative aspect-video max-h-[520px] w-full bg-[#08080a]">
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
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 sm:px-6 pt-14 pb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e] shrink-0" />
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/50 backdrop-blur-sm text-white hover:bg-black/75 transition-colors"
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/50 backdrop-blur-sm text-white hover:bg-black/75 transition-colors"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>

              <a
                href="https://smartrack-software.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-white text-[#050505] text-xs font-medium hover:bg-white/90 transition-colors"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <Link
                href="/work/smartrack"
                className="hidden sm:inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-white/15 bg-black/50 backdrop-blur-sm text-white text-xs font-medium hover:bg-black/75 transition-colors"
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
