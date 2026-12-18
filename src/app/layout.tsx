import type { Metadata, Viewport } from 'next';
import { Big_Shoulders, Bricolage_Grotesque, Public_Sans } from 'next/font/google';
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
import { Preloader } from '@/components/motion/Preloader';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { SkipLink } from '@/components/ui/SkipLink';

const bigShoulders = Big_Shoulders({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-big-shoulders',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-public-sans',
  display: 'swap',
});

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#015de6',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE.name} | Creamy Laban Desserts, Cakes & Thick Shakes`,
    template: `%s | ${SITE.name}`,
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
    title: `${SITE.name} | Creamy Laban Desserts, Cakes & Thick Shakes`,
    description: SITE.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Creamy Laban Desserts, Cakes & Thick Shakes`,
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
      className={`${bigShoulders.variable} ${publicSans.variable} ${bricolage.variable}`}
    >
      <body className="min-h-screen bg-paper font-sans text-brand antialiased">
        <SkipLink />
        <Preloader />
        <SmoothScroll />
        <CustomCursor />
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
