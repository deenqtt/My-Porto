import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { siteProfile } from '@/data/projects';
import { AppShellProvider } from '@/components/theme-provider';
import { CommandPalette } from '@/components/command-palette';
import { MediaLightbox } from '@/components/media-lightbox';
import { LogoIntro } from '@/components/logo-intro';
import { ScrollProgressBar } from '@/components/scroll-effects';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteProfile.siteUrl),
  title: {
    default: 'Deden Hidayat — IoT Developer',
    template: '%s · Deden Hidayat',
  },
  description:
    'IoT Developer building industrial platforms, 11-protocol edge gateways, GitOps OTA fleet infrastructure, and real-time full-stack web dashboards.',
  keywords: [
    'Deden Hidayat',
    'IoT Developer',
    'Industrial IoT',
    'Protocol Middleware',
    'MQTT',
    'Modbus',
    'BACnet',
    'OPC-UA',
    'OTA Fleet Control',
    'DCIM',
    'Next.js',
    'TypeScript',
    'Full-Stack IoT',
  ],
  authors: [{ name: siteProfile.name, url: siteProfile.github }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteProfile.siteUrl,
    title: 'Deden Hidayat — IoT Developer',
    description:
      'IoT Developer building industrial platforms, protocol gateways, GitOps OTA fleet control planes, and real-time dashboards.',
    siteName: siteProfile.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deden Hidayat — IoT Developer',
    description:
      'IoT Developer building industrial platforms, protocol gateways, GitOps OTA fleet control planes, and real-time dashboards.',
  },
  robots: { index: true, follow: true },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`dark ${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased overflow-x-hidden bg-[var(--bg)] text-[var(--ink)] font-sans">
        <AppShellProvider>
          <LogoIntro />
          <ScrollProgressBar />
          {children}
          <CommandPalette />
          <MediaLightbox />
        </AppShellProvider>
      </body>
    </html>
  );
}
