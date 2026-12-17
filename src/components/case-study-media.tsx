'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Maximize2, Pause, Play } from 'lucide-react';
import type { Project } from '@/data/projects';
import { OtaRolloutWidget, ProtocolRouterWidget } from './engineering-widgets';
import { useAppShell } from './theme-provider';

export function CaseStudyMedia({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [shotIndex, setShotIndex] = useState(0);
  const { openLightbox } = useAppShell();

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  const shots = project.screenshots ?? [];
  const activeShot = shots[shotIndex] ?? shots[0];

  return (
    <div className="space-y-6">
      {/* Primary video if present */}
      {project.video && (
        <div
          className={
            project.video.tone === 'light'
              ? 'rounded-2xl border border-[var(--border)] bg-[var(--media-mat)] p-2.5 sm:p-4'
              : 'rounded-2xl border border-[var(--border)] bg-[#08080a] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
          }
        >
          <div
            className={`relative aspect-video overflow-hidden bg-[#08080a] ${
              project.video.tone === 'light' ? 'rounded-xl ring-1 ring-black/10' : ''
            }`}
          >
            <video
              ref={videoRef}
              src={project.video.src}
              poster={project.video.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={paused ? 'Play video' : 'Pause video'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/60 backdrop-blur-sm text-white hover:bg-black/80 transition-colors"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() =>
                  openLightbox({
                    type: 'video',
                    src: project.video!.src,
                    poster: project.video!.poster,
                    alt: project.video!.alt,
                    title: project.title,
                    caption: project.outcome,
                  })
                }
                aria-label="Expand video"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/60 backdrop-blur-sm text-white hover:bg-black/80 transition-colors"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Screenshots switcher if present */}
      {activeShot && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            {shots.length > 1 ? (
              <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5">
                {shots.map((shot, idx) => (
                  <button
                    key={shot.label}
                    type="button"
                    onClick={() => setShotIndex(idx)}
                    className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      idx === shotIndex
                        ? 'text-[var(--btn-ink)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {idx === shotIndex && (
                      <motion.span
                        layoutId={`case-shot-tab-${project.slug}`}
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute inset-0 rounded-md bg-[var(--btn-bg)]"
                      />
                    )}
                    <span className="relative z-10">{shot.label}</span>
                  </button>
                ))}
              </div>
            ) : (
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                {activeShot.label}
              </span>
            )}

            <button
              type="button"
              onClick={() =>
                openLightbox({
                  type: 'image',
                  src: activeShot.src,
                  alt: activeShot.alt,
                  title: `${project.title} — ${activeShot.label}`,
                  caption: project.outcome,
                  width: activeShot.width,
                  height: activeShot.height,
                })
              }
              className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-[var(--border)] text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Inspect
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              openLightbox({
                type: 'image',
                src: activeShot.src,
                alt: activeShot.alt,
                title: `${project.title} — ${activeShot.label}`,
                caption: project.outcome,
                width: activeShot.width,
                height: activeShot.height,
              })
            }
            className={`group block w-full text-left ${
              activeShot.tone === 'light'
                ? 'rounded-2xl border border-[var(--border)] bg-[var(--media-mat)] p-2.5 sm:p-4'
                : 'rounded-2xl border border-[var(--border)] bg-[#08080a] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
            }`}
          >
            <div
              className={`overflow-hidden ${
                activeShot.tone === 'light' ? 'rounded-xl ring-1 ring-black/10 bg-white' : ''
              }`}
            >
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.01]"
              />
            </div>
          </button>
        </div>
      )}

      {/* Interactive engineering widgets for headless/control-plane systems */}
      {project.widget === 'protocol-router' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              Interactive 11-Protocol Router
            </span>
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              Select a protocol to inspect
            </span>
          </div>
          <ProtocolRouterWidget layoutId={`detail-protocol-${project.slug}`} />
        </div>
      )}

      {project.widget === 'ota-rollout' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              Interactive Canary Rollout &amp; Auto-Rollback Simulator
            </span>
          </div>
          <OtaRolloutWidget />
        </div>
      )}
    </div>
  );
}
