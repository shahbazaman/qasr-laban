import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SITE } from '@/data/site';
import {
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
  getSiteUrl,
  isPreviewDeployment,
} from '@/lib/seo';
import { Header } from '@/components/layout/Header';
import { AnalyticsGate } from '@/components/layout/AnalyticsGate';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { SkipLink } from '@/components/ui/SkipLink';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0f1412',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE.name} — Egyptian-Inspired Dessert Lounges in Kerala & Tamil Nadu`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  manifest: '/manifest.webmanifest',
  robots: isPreviewDeployment()
    ? { index: false, follow: false, nocache: true }
    : { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    siteName: SITE.name,
    title: `${SITE.name} — Egyptian-Inspired Dessert Lounges`,
    description: SITE.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — Egyptian-Inspired Dessert Lounges`,
    description: SITE.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgLd = buildOrganizationJsonLd();
  const webLd = buildWebsiteJsonLd();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-alabaster font-sans text-espresso antialiased">
        <SkipLink />
        <SmoothScroll />
        <Header />
        <main id="main-content" className="animate-page-in">
          {children}
        </main>
        <AnalyticsGate />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webLd) }}
        />
      </body>
    </html>
  );
}
