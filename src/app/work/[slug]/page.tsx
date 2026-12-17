import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProject, projects } from '@/data/projects';
import { Navbar } from '@/components/navbar';
import { CaseStudyMedia } from '@/components/case-study-media';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: project.title,
    description: project.outcome,
    openGraph: {
      title: `${project.title} · Deden Hidayat`,
      description: project.outcome,
    },
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />

      <main className="max-w-[1000px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-20 sm:pb-28">
        {/* Back link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Selected Work
        </Link>

        {/* Header */}
        <header className="space-y-5 mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-muted)]">
            {project.status === 'Live Demo' && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
            )}
            <span>{project.eyebrow}</span>
          </div>

          <h1 className="text-[clamp(2rem,4.8vw,3.15rem)] font-medium tracking-[-0.04em] leading-[1.06] text-[var(--ink)]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
            {project.outcome}
          </p>

          {(project.demo || project.repo) && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-[var(--btn-bg)] text-[var(--btn-ink)] text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-sm font-medium text-[var(--ink)] hover:bg-[var(--surface-elevated)] transition-colors"
                >
                  View Source
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </header>

        {/* Full-width Media & Interactive Stage */}
        <section aria-label="Project showcase" className="mb-12">
          <CaseStudyMedia project={project} />
        </section>

        {/* 4-column Spec Strip */}
        <section
          aria-label="Project specifications"
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-6 border-t border-b border-[var(--border)] mb-12"
        >
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">Role</p>
            <p className="text-sm font-medium text-[var(--ink)]">{project.role}</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">Category</p>
            <p className="text-sm font-medium text-[var(--ink)]">{project.category}</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">Scope</p>
            <p className="text-sm font-medium text-[var(--ink)]">{project.scope}</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[11px] text-[var(--ink-muted)]">Year / Status</p>
            <p className="text-sm font-medium text-[var(--ink)] tabular-nums">
              {project.year} · {project.status}
            </p>
          </div>
        </section>

        {/* Scannable Technical Body */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs text-[var(--ink-muted)]">Overview</h2>
            <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">
              {project.overview}
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-xs text-[var(--ink-muted)]">
              Hard Engineering Problem
            </h2>
            <p className="text-[15px] text-[var(--ink-secondary)] leading-relaxed">
              {project.hardProblem}
            </p>
          </section>
        </div>

        <section className="space-y-4 mb-12 pt-8 border-t border-[var(--border)]">
          <h2 className="font-mono text-xs text-[var(--ink-muted)]">Key Deliverables</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-sm text-[var(--ink-secondary)] leading-relaxed"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 mb-16">
          <h2 className="font-mono text-xs text-[var(--ink-muted)]">Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-xs text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Other projects"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-[var(--border)]"
        >
          <Link
            href={`/work/${prevProject.slug}`}
            className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 hover:border-[var(--border-strong)] transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
              <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
              Previous project
            </span>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-[var(--ink)]">
              {prevProject.shortTitle}
            </p>
          </Link>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 hover:border-[var(--border-strong)] transition-colors sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
              Next project
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </span>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-[var(--ink)]">
              {nextProject.shortTitle}
            </p>
          </Link>
        </nav>
      </main>
    </div>
  );
}
