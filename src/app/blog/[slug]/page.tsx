import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS, getBlogBySlug } from '@/data/blog';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { FooterStorefront } from '@/components/layout/FooterStorefront';
import { PillButton } from '@/components/ui/PillButton';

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
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <article className="bg-white pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="mx-auto max-w-[920px] px-5 md:px-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-brand uppercase hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Stories
          </Link>

          <p className="mt-6 text-xs font-bold tracking-[0.14em] text-brand/70 uppercase">
            {post.eyebrow} · {post.readTime}
          </p>
          <h1
            className="font-display-cond mt-3 leading-[1.02] text-brand"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)' }}
          >
            {post.title}
          </h1>
          <p className="mt-4 text-[18px] leading-relaxed text-brand/88 md:text-[20px]">
            {post.excerpt}
          </p>

          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-[28px] border border-brand/20 bg-brand-soft">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 880px"
              className="object-cover"
            />
          </div>

          <div className="mt-12 space-y-10">
            {post.sections.map((section, idx) => (
              <div key={section.heading}>
                <h2 className="font-display-cond text-3xl text-brand md:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4 text-[16px] leading-[1.75] text-brand/90 md:text-[17px]">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {idx === 1 && (
                  <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-brand/20 bg-brand-soft">
                    <Image
                      src={post.inlineImage}
                      alt={post.inlineAlt}
                      fill
                      sizes="(max-width: 960px) 100vw, 880px"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mini FAQ */}
          <div className="mt-14 rounded-3xl border border-brand/25 bg-brand-soft/45 p-7 md:p-9">
            <h2 className="font-display-cond text-3xl text-brand">Quick Answers</h2>
            <dl className="mt-6 space-y-5 divide-y divide-brand/15">
              {post.miniFaqs.map((item) => (
                <div key={item.q} className="pt-5 first:pt-0">
                  <dt className="text-[16px] font-bold text-brand">{item.q}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-brand/85">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Dual CTAs */}
          <div className="mt-12 flex flex-wrap gap-4 border-t border-brand/20 pt-8">
            <PillButton href="/products" variant="blue">
              Explore the Menu
            </PillButton>
            <PillButton href="/stores" variant="outline">
              Find a Store
            </PillButton>
          </div>
        </div>
      </article>

      <FooterStorefront />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
