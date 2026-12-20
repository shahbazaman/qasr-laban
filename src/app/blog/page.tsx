import Link from 'next/link';
import { BLOG_POSTS } from '@/data/blog';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { AtelierFooter } from '@/components/layout/AtelierFooter';
import { AtelierButton } from '@/components/ui/AtelierButton';
import { ArtPlate } from '@/components/ui/ArtPlate';

export const metadata = buildPageMetadata({
  title: 'Journal',
  description: 'Menu guides, pairing notes, and stories from Qasr Laban.',
  path: '/blog',
});

export default function BlogPage() {
  const featured = BLOG_POSTS[0];
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Journal', path: '/blog' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Guides & Stories"
        title="The Journal"
        subtitle="Notes on chilled milk puddings, flavour pairings, and late-night dessert culture."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Journal' }]}
      />

      <section className="bg-alabaster py-16 text-espresso md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          {featured && (
            <article className="grid grid-cols-1 border border-espresso/14 bg-ivory lg:grid-cols-12">
              <Link href={`/blog/${featured.slug}`} className="lg:col-span-6">
                <ArtPlate
                  mood="saffron"
                  variant="rect"
                  indexLabel={`FEATURED · ${featured.eyebrow.toUpperCase()}`}
                  title={featured.title}
                  className="aspect-[16/10] h-full w-full lg:aspect-auto lg:min-h-[420px]"
                />
              </Link>
              <div className="flex flex-col justify-between p-8 md:p-12 lg:col-span-6">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-bronze uppercase">
                    Featured · {featured.eyebrow}
                  </p>
                  <h2 className="font-display-serif mt-4 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] text-espresso">
                    <Link href={`/blog/${featured.slug}`} className="hover:text-bronze">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.7] text-umber">{featured.excerpt}</p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/12 pt-6">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-umber uppercase">
                    {featured.readTime}
                  </span>
                  <AtelierButton href={`/blog/${featured.slug}`} tone="dark">
                    Read Guide
                  </AtelierButton>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      <AtelierFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
