import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/layout/PageHero';
import { AtelierFooter } from '@/components/layout/AtelierFooter';
import { CraftTimeline } from '@/components/sections/CraftTimeline';
import { EditorialBento } from '@/components/sections/EditorialBento';
import { AtelierButton } from '@/components/ui/AtelierButton';
import { ArtPlate } from '@/components/ui/ArtPlate';

export const metadata = buildPageMetadata({
  title: 'Our Craft',
  description:
    'Qasr Laban is an Egyptian-inspired dessert chain with 30+ outlets across Kerala and Tamil Nadu.',
  path: '/about-us',
});

export default function AboutUsPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Our Craft', path: '/about-us' },
  ]);

  return (
    <>
      <PageHero
        eyebrow="Our Craft · Est. Kerala"
        title="The palace of chilled milk."
        subtitle="An Egyptian-inspired dessert house with 30+ lounges across Kerala and Tamil Nadu, offering dine-in, takeaway, Swiggy, and Zomato."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Our Craft' }]}
      />

      <CraftTimeline />

      <section className="bg-obsidian py-20 text-[#f5f0e6] md:py-24">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ArtPlate
              mood="obsidian"
              variant="arch"
              indexLabel="30+ OUTLETS · 2 STATES"
              title="From Kondotty to Kochi"
              subtitle="Consistent cold-chain ratios across every counter."
              className="aspect-[4/5] w-full max-w-[380px]"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
              Looking Ahead
            </p>
            <h2 className="font-display-serif mt-4 text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.04]">
              More ways to gather <em className="text-gold italic">after dark.</em>
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.72] text-linen">
              Our kitchen continues to refine balanced sweetness, seasonal fruit toppings, and
              late-night lounge hospitality while keeping every outlet true to its slow-steeped
              milk foundation.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <AtelierButton href="/franchise" tone="gold">
                Partner With Us
              </AtelierButton>
              <AtelierButton href="/stores" tone="ghost-dark">
                Explore All Outlets
              </AtelierButton>
            </div>
          </div>
        </div>
      </section>

      <EditorialBento />
      <AtelierFooter />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
    </>
  );
}
