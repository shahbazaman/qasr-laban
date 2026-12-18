import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/data/blog';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { FooterStorefront } from '@/components/layout/FooterStorefront';
import { PillButton } from '@/components/ui/PillButton';

export const metadata = buildPageMetadata({
  title: 'Blog',
  description: 'Menu guides, pairing ideas, and stories behind our chilled laban dessert craft.',
  path: '/blog',
});

export default function BlogPage() {
  const featured = BLOG_POSTS[0];
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Journal & Guides"
        title="Our Blog"
        subtitle="Short reads covering classic laban traditions, flavour pairings, and expansion stories."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          {featured && (
            <article className="grid grid-cols-1 overflow-hidden rounded-[32px] border border-brand/20 bg-brand text-white shadow-xl lg:grid-cols-12">
              <Link
                href={`/blog/${featured.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-brand-soft lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
              >
                <Image
                  src={featured.coverImage}
                  alt={featured.coverAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </Link>
              <div className="on-blue flex flex-col justify-between p-8 md:p-12 lg:col-span-5">
                <div>
                  <span className="inline-flex rounded-full border border-white/35 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] uppercase">
                    Featured · {featured.eyebrow}
                  </span>
                  <h2 className="font-display-cond mt-5 text-4xl leading-[1.03] text-white md:text-[46px]">
                    <Link href={`/blog/${featured.slug}`} className="hover:underline">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-white/90">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-6">
                  <span className="text-xs font-bold tracking-[0.12em] text-white/80 uppercase">
                    {featured.readTime}
                  </span>
                  <PillButton href={`/blog/${featured.slug}`} variant="white">
                    Read Story
                  </PillButton>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      <FooterStorefront />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
