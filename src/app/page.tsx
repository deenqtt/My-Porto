import { ArrowUpRight, FileText } from 'lucide-react';
import {
  education,
  experience,
  siteProfile,
  stackColumns,
} from '@/data/projects';
import { Navbar } from '@/components/navbar';
import { HeroCinema } from '@/components/hero-cinema';
import { WorkShowcase } from '@/components/work-showcase';
import { ContactForm } from '@/components/contact-form';
import { CopyEmailButton } from '@/components/copy-email-button';
import { FooterCommandButton } from '@/components/footer-command-button';
import { BrandLogo } from '@/components/brand-logo';
import { ScrollReveal } from '@/components/scroll-effects';
import { MobileThumbDock } from '@/components/mobile-thumb-dock';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar />

      <main>
        <HeroCinema />

        <WorkShowcase />

        {/* Experience, Education & Core Stack */}
        <section
          id="experience"
          className="border-t border-[var(--border)] scroll-mt-14 py-24 sm:py-32"
        >
          <div className="container-shell space-y-20">
            <ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-12">
                <div className="space-y-2">
                  <p className="section-eyebrow">02 / Experience</p>
                  <h2 className="type-h2">Career Track</h2>
                  <p className="type-body">
                    From industrial electrical panels to full-stack IoT software.
                  </p>
                </div>

                <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {experience.map((item) => (
                    <div
                      key={`${item.period}-${item.role}`}
                      className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 sm:gap-6 py-6"
                    >
                      <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums pt-0.5">
                        {item.period}
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-[15px] font-medium text-[var(--ink)]">
                          {item.role}{' '}
                          <span className="text-[var(--ink-secondary)] font-normal">
                            · {item.org}
                          </span>
                        </h3>
                        <p className="type-body">{item.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.05}>
              <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-12">
                <div className="space-y-2">
                  <p className="section-eyebrow">03 / Education</p>
                  <h2 className="type-h2">Academic</h2>
                </div>

                <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {education.map((item) => (
                    <div
                      key={`${item.period}-${item.org}`}
                      className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 sm:gap-6 py-6"
                    >
                      <div className="font-mono text-xs text-[var(--ink-muted)] tabular-nums pt-0.5">
                        {item.period}
                      </div>
                      <div className="space-y-1.5">
                        <h3 className="text-[15px] font-medium text-[var(--ink)]">
                          {item.role}{' '}
                          <span className="text-[var(--ink-secondary)] font-normal">
                            · {item.org}
                          </span>
                        </h3>
                        <p className="type-body">{item.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Quiet 4-column core stack */}
            <ScrollReveal delay={0.08}>
              <div className="pt-8 border-t border-[var(--border)]">
                <p className="section-eyebrow mb-6">Core Stack</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                  {stackColumns.map((column) => (
                    <div key={column.label} className="space-y-3">
                      <h3 className="font-mono text-xs text-[var(--ink-muted)]">
                        {column.label}
                      </h3>
                      <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
                        {column.items.map((tech) => (
                          <li key={tech} className="text-[var(--ink)]/90">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-[var(--border)] scroll-mt-14 py-24 sm:py-32"
        >
          <div className="container-shell">
            <ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 items-start">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <p className="section-eyebrow">04 / Contact</p>
                    <h2 className="type-h2">
                      Let&apos;s build something reliable.
                    </h2>
                    <p className="type-lead max-w-md">
                      Open to IoT platforms, protocol middleware, and full-stack systems.
                    </p>
                  </div>

                  <div className="border-t border-[var(--border)]">
                    <CopyEmailButton />

                    <a
                      href={siteProfile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 py-3.5 min-h-[52px] border-b border-[var(--border)] group active:scale-[0.99] transition-transform"
                    >
                      <div>
                        <span className="block font-mono text-[11px] text-[var(--ink-muted)]">
                          GitHub
                        </span>
                        <span className="text-sm font-medium text-[var(--ink)] group-hover:opacity-80 transition-opacity">
                          github.com/deenqtt
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--ink)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>

                    <a
                      href={siteProfile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 py-3.5 min-h-[52px] border-b border-[var(--border)] group active:scale-[0.99] transition-transform"
                    >
                      <div>
                        <span className="block font-mono text-[11px] text-[var(--ink-muted)]">
                          LinkedIn
                        </span>
                        <span className="text-sm font-medium text-[var(--ink)] group-hover:opacity-80 transition-opacity">
                          Deden Hidayat
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--ink)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>

                    <a
                      href={siteProfile.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 py-3.5 min-h-[52px] border-b border-[var(--border)] group active:scale-[0.99] transition-transform"
                    >
                      <div>
                        <span className="block font-mono text-[11px] text-[var(--ink-muted)]">
                          Curriculum Vitae
                        </span>
                        <span className="text-sm font-medium text-[var(--ink)] group-hover:opacity-80 transition-opacity">
                          Download CV (PDF)
                        </span>
                      </div>
                      <FileText className="h-4 w-4 text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-colors" />
                    </a>
                  </div>
                </div>

                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Minimal Footer (extra bottom clearance on mobile for the floating thumb dock) */}
      <footer className="border-t border-[var(--border)] pb-24 sm:pb-0">
        <div className="container-shell py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <BrandLogo className="h-4 w-4 text-[var(--ink)] shrink-0" />
            <span className="text-[var(--ink)] font-medium">{siteProfile.name}</span>
            <span>·</span>
            <span>Jakarta ({siteProfile.timezone})</span>
            <span>·</span>
            <span>{siteProfile.role}</span>
            <span>·</span>
            <span className="font-mono tabular-nums">© 2026</span>
          </div>

          <FooterCommandButton />
        </div>
      </footer>

      {/* Mobile bottom ergonomic thumb-zone dock */}
      <MobileThumbDock />
    </div>
  );
}
