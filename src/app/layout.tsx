import type { Metadata } from 'next';
import { Rajdhani, Outfit, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-outfit',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://my-porto-coral.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Deden Hidayat — Software Engineer · Industrial IoT',
  description:
    'Software engineer building Industrial IoT systems across full-stack platforms, protocol middleware, realtime telemetry, OTA infrastructure, and device integration.',
  keywords: [
    'Software Engineer',
    'Industrial IoT Software Engineer',
    'Full-Stack IoT Engineer',
    'Industrial IoT',
    'Protocol Middleware',
    'MQTT',
    'Modbus',
    'BACnet',
    'Next.js',
    'TypeScript',
    'Embedded',
  ],
  authors: [{ name: 'Deden Hidayat', url: 'https://github.com/deenqtt' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Deden Hidayat — Software Engineer · Industrial IoT',
    description:
      'Industrial IoT software engineer building protocol middleware, realtime telemetry, OTA systems, and full-stack dashboards.',
    siteName: 'Deden Hidayat',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deden Hidayat — Software Engineer · Industrial IoT',
    description:
      'Industrial IoT software engineer building protocol middleware, realtime telemetry, OTA systems, and full-stack dashboards.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${rajdhani.variable} ${outfit.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
