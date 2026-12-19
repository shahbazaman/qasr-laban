import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { AboutUsExperience } from '@/components/sections/AboutUsExperience';

export const metadata = buildPageMetadata({
  title: 'About Us | Our Story & Vision',
  description:
    'Learn how Qasr Laban brought Egyptian dessert traditions to 90+ outlets across 60+ cities.',
  path: '/about-us',
});

export default function AboutUsPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
  ]);

  return (
    <>
      <AboutUsExperience />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
