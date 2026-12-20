import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS, getBlogBySlug } from '@/data/blog';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { AtelierFooter } from '@/components/layout/AtelierFooter';
import { AtelierButton } from '@/components/ui/AtelierButton';
import { ArtPlate } from '@/components/ui/ArtPlate';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Journal', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <article className="bg-alabaster pt-32 pb-20 text-espresso md:pt-40 md:pb-28">
        <div className="mx-auto max-w-[880px] px-5 md:px-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-bronze uppercase hover:text-espresso"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>All Journal Stories</span>
          </Link>

          <p className="mt-6 font-mono text-[10px] tracking-[0.2em] text-umber uppercase">
            {post.eyebrow} · {post.readTime}
          </p>
          <h1 className="font-display-serif mt-3 text-[clamp(2.4rem,5.2vw,4.3rem)] leading-[1.02] text-espresso">
            {post.title}
          </h1>
          <p className="mt-4 text-[18px] leading-[1.65] text-umber">{post.excerpt}</p>

          <div className="mt-10 border border-espresso/14 bg-ivory p-3">
            <ArtPlate
              mood="saffron"
              variant="rect"
              indexLabel="JOURNAL FEATURE"
              title={post.eyebrow}
              className="aspect-[16/9] w-full"
            />
          </div>

          <div className="mt-12 space-y-10">
            {post.sections.map((section, idx) => (
              <div key={section.heading}>
                <h2 className="font-display-serif text-[32px] leading-tight text-espresso md:text-[38px]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-[16px] leading-[1.78] text-umber">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {idx === 1 && (
                  <div className="mt-8 border border-espresso/14 bg-ivory p-3">
                    <ArtPlate
                      mood="pistachio"
                      variant="rect"
                      indexLabel="LAYER STUDY"
                      title="Contrast: cream, crunch & cocoa"
                      className="aspect-[16/9] w-full"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-14 border border-espresso/14 bg-ivory p-7 md:p-9">
            <h2 className="font-display-serif text-3xl text-espresso">Quick Answers</h2>
            <dl className="mt-6 space-y-5 divide-y divide-espresso/12">
              {post.miniFaqs.map((item) => (
                <div key={item.q} className="pt-5 first:pt-0">
                  <dt className="text-[16px] font-medium text-espresso">{item.q}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-umber">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-12 flex flex-wrap gap-4 border-t border-espresso/14 pt-8">
            <AtelierButton href="/products" tone="dark">
              Explore the Menu
            </AtelierButton>
            <AtelierButton href="/stores" tone="ghost-light">
              Locate a Lounge
            </AtelierButton>
          </div>
        </div>
      </article>

      <AtelierFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
