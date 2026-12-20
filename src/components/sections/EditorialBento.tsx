import { ArtPlate } from '@/components/ui/ArtPlate';
import { EditorialReveal } from '@/components/motion/EditorialReveal';

const PILLARS = [
  {
    index: '01',
    title: 'Egyptian Heritage, Malabar Warmth',
    body: 'We pair Cairo-style chilled milk custards with the fruits, nuts, and spices beloved across Kerala and Tamil Nadu.',
  },
  {
    index: '02',
    title: 'Same Recipe in Every City',
    body: 'Whether you drop in at Kondotty, Mamangalam, Feroke, or West Fort, every bowl follows the exact same chilled ratio.',
  },
  {
    index: '03',
    title: 'Built for Every Way You Order',
    body: 'Stay for late-night dine-in, grab a crisp takeaway box, or order chilled straight to your door on Swiggy and Zomato.',
  },
  {
    index: '04',
    title: 'Texture Over Sugar',
    body: 'Balanced sweetness lets roasted pistachio, toasted kunafa, dark cocoa, and fresh mango shine without heaviness.',
  },
];

export function EditorialBento() {
  return (
    <section className="bg-alabaster py-20 text-espresso md:py-28">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-espresso/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-bronze uppercase">
              House Philosophy
            </p>
            <h2 className="font-display-serif mt-3 text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1] font-normal">
              Quiet craft, <em className="text-bronze italic">unmistakable</em> layers.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-umber">
            Four standards guide every kitchen counter across our 30+ lounges.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ArtPlate
              mood="pistachio"
              variant="arch"
              indexLabel="ATELIER STANDARD"
              title="Pistachio, cream & crisp kunafa"
              subtitle="Composed fresh for dine-in, takeaway, Swiggy & Zomato."
              className="aspect-[4/5] h-full w-full min-h-[380px]"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar, idx) => (
              <EditorialReveal key={pillar.index} delayMs={idx * 65}>
                <article className="flex h-full flex-col justify-between border border-espresso/14 bg-ivory p-7 transition-colors duration-300 hover:border-bronze md:p-8">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-bronze">
                    {pillar.index}
                  </span>
                  <div className="mt-10">
                    <h3 className="font-display-serif text-[28px] leading-[1.08] text-espresso">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.7] text-umber">{pillar.body}</p>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
