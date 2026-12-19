import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { AboutUsExperience } from '@/components/sections/AboutUsExperience';

export const metadata = buildPageMetadata({
  title: 'About Us | Our Story & Vision',
  description:
    'Qasr Laban is an Egyptian-inspired dessert chain with 30+ outlets across Kerala and Tamil Nadu.',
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
