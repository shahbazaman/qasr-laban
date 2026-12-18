import Image from 'next/image';
import Link from 'next/link';
import { GALLERY_ITEMS } from '@/data/gallery';
import { PillButton } from '@/components/ui/PillButton';

export function GalleryPreview() {
  const preview = GALLERY_ITEMS.slice(0, 4);

  return (
    <section className="overflow-hidden bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2
            className="font-display-cond leading-[1.02] text-brand"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)' }}
          >
            Gallery
          </h2>
          <PillButton href="/gallery" variant="blue">
            View Gallery
          </PillButton>
        </div>

        <div className="no-scrollbar mt-10 flex gap-5 overflow-x-auto pb-4 lg:mr-[-120px] lg:pr-[120px]">
          {preview.map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              data-cursor="VIEW"
              className="group relative aspect-[4/5] w-[260px] shrink-0 overflow-hidden rounded-[26px] border border-brand/20 bg-brand-soft sm:w-[300px] lg:w-[320px]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="320px"
                className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#011c4f]/75 via-[#011c4f]/25 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-sm font-semibold text-white">{item.caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
