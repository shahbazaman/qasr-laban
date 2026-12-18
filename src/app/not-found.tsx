import { PillButton } from '@/components/ui/PillButton';
import { FooterCompact } from '@/components/layout/FooterCompact';

export default function NotFound() {
  return (
    <>
      <section className="flex min-h-[75vh] flex-col items-center justify-center bg-white px-5 pt-32 pb-20 text-center md:px-10">
        <p className="text-xs font-bold tracking-[0.16em] text-brand/70 uppercase">Error 404</p>
        <h1
          className="font-display-cond mt-3 text-outline-blue leading-none"
          style={{ fontSize: 'clamp(5.5rem, 16vw, 12rem)' }}
        >
          404
        </h1>
        <h2 className="font-display-cond mt-3 text-3xl text-brand md:text-5xl">
          This Spoon Came Up Empty
        </h2>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-brand/85">
          The page you are looking for might have moved or never existed. Head back home or explore
          our full menu.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <PillButton href="/" variant="blue">
            Back to Home
          </PillButton>
          <PillButton href="/products" variant="outline">
            Explore Menu
          </PillButton>
        </div>
      </section>
      <FooterCompact />
    </>
  );
}
