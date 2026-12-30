'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Maximize2, Pause, Play } from 'lucide-react';
import { projects, type Project, type ProjectCategory } from '@/data/projects';
import { OtaRolloutWidget, ProtocolRouterWidget } from './engineering-widgets';
import { useAppShell } from './theme-provider';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['All', 'Platforms', 'Protocols & Fleet', 'Side Projects'];

function TechTags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.slice(0, 4).map((tag) => (
        <span
          key={tag}
          className="px-2 py-0.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-[11px] text-[var(--ink-secondary)]"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function SmartrackCard({ project }: { project: Project }) {
  const [tabIndex, setTabIndex] = useState(0);
  const { openLightbox } = useAppShell();
  const shots = project.screenshots ?? [];
  const activeShot = shots[tabIndex] ?? shots[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="md:col-span-12 surface-card-interactive overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] items-center gap-6 p-5 sm:p-7">
        {/* Left: Dark-framed interactive screenshot switcher */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5">
              {shots.map((shot, idx) => (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() => setTabIndex(idx)}
                  className={`relative px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    idx === tabIndex
                      ? 'text-[var(--btn-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {idx === tabIndex && (
                    <motion.span
                      layoutId="smartrack-ui-tab"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-md bg-[var(--btn-bg)]"
                    />
                  )}
                  <span className="relative z-10">{shot.label}</span>
                </button>
              ))}
            </div>

            {activeShot && (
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
                aria-label={`Inspect ${activeShot.label} screenshot`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {activeShot && (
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
              className="group relative block w-full rounded-xl border border-[var(--border)] bg-[#08080a] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-left"
            >
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
          )}
        </div>

        {/* Right: Scannable summary */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{project.eyebrow}</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              <Link href={`/work/${project.slug}`} className="hover:opacity-80 transition-opacity">
                {project.title}
              </Link>
            </h3>
            <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">
              {project.outcome}
            </p>
          </div>

          <TechTags items={project.tech} />

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-xs font-medium hover:opacity-90 transition-opacity"
            >
              Case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 h-9 px-3.5 rounded-lg border border-[var(--border-strong)] text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-elevated)] transition-colors"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function OtaCentralCard({ project }: { project: Project }) {
  const [mode, setMode] = useState<'console' | 'simulate'>('console');
  const { openLightbox } = useAppShell();
  const shot = project.screenshots?.[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="md:col-span-7 surface-card-interactive overflow-hidden flex flex-col justify-between p-5 sm:p-6 gap-5"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5">
            {(
              [
                { id: 'console', label: 'Live Console' },
                { id: 'simulate', label: 'Simulate Rollout' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`relative px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  mode === tab.id
                    ? 'text-[var(--btn-ink)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {mode === tab.id && (
                  <motion.span
                    layoutId="ota-mode-tab"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-md bg-[var(--btn-bg)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {mode === 'console' && shot && (
            <button
              type="button"
              onClick={() =>
                openLightbox({
                  type: 'image',
                  src: shot.src,
                  alt: shot.alt,
                  title: project.title,
                  caption: project.outcome,
                  width: shot.width,
                  height: shot.height,
                })
              }
              aria-label="Inspect OTA Operations Console"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {mode === 'console' && shot ? (
          <button
            type="button"
            onClick={() =>
              openLightbox({
                type: 'image',
                src: shot.src,
                alt: shot.alt,
                title: project.title,
                caption: project.outcome,
                width: shot.width,
                height: shot.height,
              })
            }
            className="group relative block w-full rounded-xl border border-[var(--border)] bg-[#08080a] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-left"
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </button>
        ) : (
          <OtaRolloutWidget />
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">{project.eyebrow}</p>
            <h3 className="text-lg sm:text-xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              <Link href={`/work/${project.slug}`} className="hover:opacity-80 transition-opacity">
                {project.title}
              </Link>
            </h3>
          </div>
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors shrink-0 pt-1"
          >
            Case study
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="text-[14px] text-[var(--ink-secondary)] leading-relaxed">
          {project.outcome}
        </p>

        <TechTags items={project.tech} />
      </div>
    </motion.article>
  );
}

function ProtocolOutCard({ project }: { project: Project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="md:col-span-5 surface-card-interactive overflow-hidden flex flex-col justify-between p-5 sm:p-6 gap-5"
    >
      <ProtocolRouterWidget layoutId="home-protocol-pill" />

      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">{project.eyebrow}</p>
            <h3 className="text-lg sm:text-xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              <Link href={`/work/${project.slug}`} className="hover:opacity-80 transition-opacity">
                {project.title}
              </Link>
            </h3>
          </div>
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors shrink-0 pt-1"
          >
            Case study
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <p className="text-[14px] text-[var(--ink-secondary)] leading-relaxed">
          {project.outcome}
        </p>

        <TechTags items={project.tech} />
      </div>
    </motion.article>
  );
}

function LightMatPlatformCard({
  project,
  layoutTabId,
}: {
  project: Project;
  layoutTabId: string;
}) {
  const [tabIndex, setTabIndex] = useState(0);
  const { openLightbox } = useAppShell();
  const shots = project.screenshots ?? [];
  const activeShot = shots[tabIndex] ?? shots[0];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="md:col-span-6 surface-card-interactive overflow-hidden flex flex-col justify-between p-5 sm:p-6 gap-5"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 min-h-[30px]">
          {shots.length > 1 ? (
            <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5">
              {shots.map((shot, idx) => (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() => setTabIndex(idx)}
                  className={`relative px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    idx === tabIndex
                      ? 'text-[var(--btn-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {idx === tabIndex && (
                    <motion.span
                      layoutId={layoutTabId}
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-md bg-[var(--btn-bg)]"
                    />
                  )}
                  <span className="relative z-10">{shot.label}</span>
                </button>
              ))}
            </div>
          ) : (
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">{project.eyebrow}</span>
          )}

          {activeShot && (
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
              aria-label={`Inspect ${project.title} screenshot`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Recessed gallery mat for light-mode UI screenshots */}
        {activeShot && (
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
            className="group block w-full rounded-xl border border-[var(--border)] bg-[var(--media-mat)] p-2 sm:p-3 text-left"
          >
            <div className="overflow-hidden rounded-lg ring-1 ring-black/10 aspect-[16/10] bg-white">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </button>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            {shots.length > 1 && (
              <p className="font-mono text-[11px] text-[var(--ink-muted)]">{project.eyebrow}</p>
            )}
            <h3 className="text-lg sm:text-xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              <Link href={`/work/${project.slug}`} className="hover:opacity-80 transition-opacity">
                {project.title}
              </Link>
            </h3>
          </div>
          <div className="flex items-center gap-3 shrink-0 pt-1">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              Case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <p className="text-[14px] text-[var(--ink-secondary)] leading-relaxed">
          {project.outcome}
        </p>

        <TechTags items={project.tech} />
      </div>
    </motion.article>
  );
}

function AmrFleetCard({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [tabIndex, setTabIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { openLightbox } = useAppShell();

  const video = project.video;
  const shots = project.screenshots ?? [];
  const tabs: Array<
    | { kind: 'video'; label: string }
    | { kind: 'image'; label: string; shotIndex: number }
  > = [
    ...(video ? [{ kind: 'video' as const, label: 'Demo Reel' }] : []),
    ...shots.map((shot, idx) => ({
      kind: 'image' as const,
      label: shot.label,
      shotIndex: idx,
    })),
  ];

  const activeTab = tabs[tabIndex] ?? tabs[0];
  const activeShot =
    activeTab?.kind === 'image' ? shots[activeTab.shotIndex] : undefined;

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

  const handleTabSelect = (idx: number) => {
    setTabIndex(idx);
    setPaused(false);
  };

  const openActiveLightbox = () => {
    if (activeTab?.kind === 'video' && video) {
      openLightbox({
        type: 'video',
        src: video.src,
        poster: video.poster,
        alt: video.alt,
        title: project.title,
        caption: project.outcome,
      });
    } else if (activeShot) {
      openLightbox({
        type: 'image',
        src: activeShot.src,
        alt: activeShot.alt,
        title: `${project.title} — ${activeShot.label}`,
        caption: project.outcome,
        width: activeShot.width,
        height: activeShot.height,
      });
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="md:col-span-6 surface-card-interactive overflow-hidden flex flex-col justify-between p-5 sm:p-6 gap-5"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 min-h-[30px]">
          <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5">
            {tabs.map((tab, idx) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => handleTabSelect(idx)}
                className={`relative px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  idx === tabIndex
                    ? 'text-[var(--btn-ink)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                }`}
              >
                {idx === tabIndex && (
                  <motion.span
                    layoutId="amr-ui-tab"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-md bg-[var(--btn-bg)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {activeTab && (
            <button
              type="button"
              onClick={openActiveLightbox}
              aria-label={`Inspect ${project.title} ${activeTab.label}`}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {activeTab?.kind === 'video' && video ? (
          <div className="relative aspect-[16/10] w-full rounded-xl border border-[var(--border)] bg-[#08080a] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={paused ? 'Play AMR demo reel' : 'Pause AMR demo reel'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-black/60 backdrop-blur-sm text-white hover:bg-black/80 transition-colors"
              >
                {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              </button>
            </div>
          </div>
        ) : (
          activeShot && (
            <button
              type="button"
              onClick={openActiveLightbox}
              className="group relative block aspect-[16/10] w-full rounded-xl border border-[var(--border)] bg-[#08080a] overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] text-left"
            >
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
          )
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">{project.eyebrow}</p>
            <h3 className="text-lg sm:text-xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              <Link href={`/work/${project.slug}`} className="hover:opacity-80 transition-opacity">
                {project.title}
              </Link>
            </h3>
          </div>
          <div className="flex items-center gap-3 shrink-0 pt-1">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              Case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <p className="text-[14px] text-[var(--ink-secondary)] leading-relaxed">
          {project.outcome}
        </p>

        <TechTags items={project.tech} />
      </div>
    </motion.article>
  );
}

function MoteWorkbenchCard({ project }: { project: Project }) {
  const [tabIndex, setTabIndex] = useState(0);
  const { openLightbox } = useAppShell();
  const shots = project.screenshots ?? [];
  const activeShot = shots[tabIndex] ?? shots[0];
  const isLightShot = activeShot?.tone === 'light';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="md:col-span-12 surface-card-interactive overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] items-center gap-6 p-5 sm:p-7">
        {/* Left: Dark / Light live desktop UI switcher */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5">
              {shots.map((shot, idx) => (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() => setTabIndex(idx)}
                  className={`relative px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    idx === tabIndex
                      ? 'text-[var(--btn-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {idx === tabIndex && (
                    <motion.span
                      layoutId="mote-ui-tab"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-md bg-[var(--btn-bg)]"
                    />
                  )}
                  <span className="relative z-10">{shot.label}</span>
                </button>
              ))}
            </div>

            {activeShot && (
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
                aria-label={`Inspect Mote ${activeShot.label} screenshot`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {activeShot && (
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
              className={`group relative block w-full rounded-xl border border-[var(--border)] overflow-hidden text-left transition-colors ${
                isLightShot
                  ? 'bg-[var(--media-mat)] p-2 sm:p-2.5'
                  : 'bg-[#08080a] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
              }`}
            >
              <div
                className={
                  isLightShot
                    ? 'overflow-hidden rounded-lg ring-1 ring-black/10 bg-white'
                    : 'overflow-hidden'
                }
              >
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  width={activeShot.width}
                  height={activeShot.height}
                  className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </button>
          )}
        </div>

        {/* Right: Scannable summary & measured specs */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            <span>{project.eyebrow}</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.025em] text-[var(--ink)]">
              <Link href={`/work/${project.slug}`} className="hover:opacity-80 transition-opacity">
                {project.title}
              </Link>
            </h3>
            <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">
              {project.outcome}
            </p>
          </div>

          {/* Empirical benchmark strip */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { value: '3.9 MB', label: 'Linux .deb' },
              { value: '166 ms', label: 'Cold start' },
              { value: '10k/s', label: 'Sustained' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-2"
              >
                <div className="font-mono text-xs font-medium text-[var(--ink)] tabular-nums">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] text-[var(--ink-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <TechTags items={project.tech} />

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-xs font-medium hover:opacity-90 active:scale-[0.97] transition-all"
            >
              Case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 h-9 px-3.5 rounded-lg border border-[var(--border-strong)] text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface-elevated)] active:scale-[0.97] transition-all"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
              >
                Releases
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function SideProjectHardwareStrip({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const { openLightbox } = useAppShell();
  const video = project.video;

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

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className="md:col-span-12 surface-card-interactive overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-[360px_1fr] items-center gap-5 sm:gap-7 p-4 sm:p-5">
        {video && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--media-mat)] p-2">
            <div className="relative aspect-video overflow-hidden rounded-lg ring-1 ring-black/10 bg-[#08080a] group">
              <video
                ref={videoRef}
                src={video.src}
                poster={video.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-2 right-2 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={togglePlayback}
                  aria-label={paused ? 'Play hardware reel' : 'Pause hardware reel'}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-black/60 backdrop-blur-sm text-white hover:bg-black/80 transition-colors"
                >
                  {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openLightbox({
                      type: 'video',
                      src: video.src,
                      poster: video.poster,
                      alt: video.alt,
                      title: project.title,
                      caption: project.outcome,
                    })
                  }
                  aria-label="Expand hardware video"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-black/60 backdrop-blur-sm text-white hover:bg-black/80 transition-colors"
                >
                  <Maximize2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-[var(--ink-muted)]">
              {project.eyebrow}
            </span>
            <div className="flex items-center gap-3">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
              >
                Case study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <h3 className="text-lg sm:text-xl font-medium tracking-[-0.025em] text-[var(--ink)]">
            <Link href={`/work/${project.slug}`} className="hover:opacity-80 transition-opacity">
              {project.title}
            </Link>
          </h3>

          <p className="text-[14px] text-[var(--ink-secondary)] leading-relaxed max-w-[600px]">
            {project.outcome}
          </p>

          <TechTags items={project.tech} />
        </div>
      </div>
    </motion.article>
  );
}

export function WorkShowcase() {
  const [filter, setFilter] = useState<FilterTab>('All');

  const visibleProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter);

  const renderCard = (project: Project) => {
    switch (project.slug) {
      case 'smartrack':
        return <SmartrackCard key={project.slug} project={project} />;
      case 'ota-central':
        return <OtaCentralCard key={project.slug} project={project} />;
      case 'protocol-out':
        return <ProtocolOutCard key={project.slug} project={project} />;
      case 'iotbomlist':
        return (
          <LightMatPlatformCard
            key={project.slug}
            project={project}
            layoutTabId="iotbomlist-ui-tab"
          />
        );
      case 'amr':
        return <AmrFleetCard key={project.slug} project={project} />;
      case 'mote':
        return <MoteWorkbenchCard key={project.slug} project={project} />;
      case 'usbc-pd-smart-psu':
        return <SideProjectHardwareStrip key={project.slug} project={project} />;
      default:
        return null;
    }
  };

  return (
    <section
      id="work"
      className="border-t border-[var(--border)] scroll-mt-14 py-24 sm:py-32"
    >
      <div className="container-shell">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <p className="section-eyebrow">01 / Selected Work</p>
            <h2 className="type-h2">Production Systems</h2>
            <p className="type-lead max-w-[540px]">
              Industrial IoT platforms, protocol middleware, fleet control planes, and side experiments.
            </p>
          </div>

          {/* Shared-element filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-1 self-start sm:self-auto max-w-full overflow-x-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab)}
                  className={`relative min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 active:scale-[0.97] transition-all ${
                    isActive
                      ? 'text-[var(--btn-ink)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-[var(--btn-bg)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6"
        >
          {visibleProjects.map(renderCard)}
        </motion.div>

        {/* Quiet 1-line pointer to additional open-source tools without visual bloat */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em]">
            More Open Source on GitHub
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="https://github.com/deenqtt/edgenote"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              <span className="font-medium text-[var(--ink)]">EdgeNote</span>
              <span>— GNOME &amp; Rust floating scratchpad</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
            <a
              href="https://github.com/deenqtt/hardware-pcb-design"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              <span className="font-medium text-[var(--ink)]">hardware-pcb-design</span>
              <span>— KiCad 10 AI agent skill</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
