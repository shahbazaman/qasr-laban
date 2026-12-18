import Image from 'next/image';
import Link from 'next/link';
import { GALLERY_ITEMS } from '@/data/gallery';
import { PillButton } from '@/components/ui/PillButton';
import { SplitHeading } from '@/components/motion/SplitHeading';

export function GalleryPreview() {
  const preview = GALLERY_ITEMS.slice(0, 4);

  return (
    <section id="gallery" className="overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-center justify-between gap-6 px-5 md:px-10 lg:px-[72px]">
          <SplitHeading
            as="h2"
            lines={[['GALLERY']]}
            srOnlyText="GALLERY"
            className="font-display text-[clamp(2.75rem,5.625vw,4.5rem)] leading-[1.05] font-black text-brand uppercase"
          />
          <PillButton href="/gallery" variant="blue" className="w-[150px]">
            View Gallery
          </PillButton>
        </div>

        <ul
          aria-label="Gallery photos"
          className="scrollbar-none mt-6 flex gap-[14px] overflow-x-auto overscroll-x-contain px-5 select-none focus-visible:outline-2 focus-visible:outline-brand md:px-10 lg:mt-[25px] lg:px-[73px]"
        >
          {preview.map((item) => (
            <li key={item.id} className="shrink-0">
              <Link href="/gallery" data-cursor="VIEW" className="block rounded-[32px]">
                <figure className="group relative aspect-[362/400] w-[78vw] max-w-[362px] overflow-hidden rounded-[32px] bg-white">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 78vw, 362px"
                    className="pointer-events-none object-cover transition-[scale] duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                  />
                </figure>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
