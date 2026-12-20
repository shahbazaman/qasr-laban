import { AtelierButton } from '@/components/ui/AtelierButton';
import { AtelierFooter } from '@/components/layout/AtelierFooter';

export default function NotFound() {
  return (
    <>
      <section className="flex min-h-[76vh] flex-col items-center justify-center bg-obsidian px-5 pt-32 pb-20 text-center text-[#f5f0e6]">
        <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">Error 404</p>
        <h1 className="font-display-serif mt-4 text-[clamp(5rem,14vw,10rem)] leading-none text-gold italic">
          404
        </h1>
        <h2 className="font-display-serif mt-2 text-3xl text-[#f5f0e6] md:text-5xl">
          This table could not be found.
        </h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-linen">
          The page you are looking for may have moved. Head back to the main lounge or browse our
          chilled dessert menu.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <AtelierButton href="/" tone="gold">
            Return Home
          </AtelierButton>
          <AtelierButton href="/products" tone="ghost-dark">
            Explore Menu
          </AtelierButton>
        </div>
      </section>
      <AtelierFooter />
    </>
  );
}
