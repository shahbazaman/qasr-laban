'use client';

import Image from 'next/image';
import { ScrambleText } from '@/components/motion/ScrambleText';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { RevealBlock } from '@/components/motion/RevealBlock';
import { PageHero } from '@/components/layout/PageHero';
import { FooterCompact } from '@/components/layout/FooterCompact';

const STACKED_CARDS = [
  {
    number: '01',
    title: 'Original Concept',
    body: 'Every dessert begins with a focused, unmistakably creamy idea built to stand out in a crowded category.',
    theme: 'white' as const,
    tilt: '-rotate-[1.5deg]',
    topOffset: 'lg:top-[116px]',
  },
  {
    number: '02',
    title: 'A Versatile Creamy Core',
    body: 'The rich, creamy character of laban is at the heart of what we create. It gives us the freedom to experiment with recipes, introduce flavours from around the world and develop new desserts.',
    theme: 'blue' as const,
    tilt: 'rotate-[1deg]',
    topOffset: 'lg:top-[132px]',
  },
  {
    number: '03',
    title: 'Attention to Every Layer',
    body: 'Rich chocolate, pistachio, delicate layers and creamy fillings. We pay attention to how every ingredient comes together to create desserts that taste as good as they look.',
    theme: 'white' as const,
    tilt: '-rotate-[1deg]',
    topOffset: 'lg:top-[148px]',
  },
  {
    number: '04',
    title: 'Global Inspiration, Local Love',
    body: 'International dessert inspirations brought together thoughtfully with locally familiar flavours people reach for again and again.',
    theme: 'white' as const,
    tilt: 'rotate-[1.2deg]',
    topOffset: 'lg:top-[164px]',
  },
  {
    number: '05',
    title: 'Always More to Discover',
    body: 'As we bring new desserts to the menu, we look forward to giving you more reasons to visit, more flavours to try and the same quality you have come to expect from Qasr Laban.',
    theme: 'blue' as const,
    tilt: '-rotate-[0.8deg]',
    topOffset: 'lg:top-[180px]',
  },
];

const WHY_CARDS = [
  {
    title: 'A Signature Laban Concept',
    body: "We've taken the rich, creamy taste of laban and made it our own through carefully developed recipes and flavour combinations you can find at Qasr Laban.",
  },
  {
    title: 'More Ways to Experience Laban',
    body: "Whether you love the richness of chocolate, the nutty taste of pistachio or something light and fruity, there's plenty on our menu to suit your taste.",
  },
  {
    title: 'Developed for the Indian Palate',
    body: 'We understand the flavours people in India love. Our own recipes bring those familiar tastes together with dessert traditions from around the world.',
  },
  {
    title: 'Sugar-Balanced Dessert Choices',
    body: 'Love desserts but mindful of your sugar intake? Our sugar-balanced, diet-friendly options give you more freedom to enjoy your sweet cravings while keeping your dietary preferences in mind.',
  },
  {
    title: 'Continuous Product Innovation',
    body: "There's always something new in our kitchen. We're constantly working on new recipes, seasonal specials and flavour combinations to bring you more of what you love about dessert.",
  },
  {
    title: 'Consistency Across Every Outlet',
    body: 'Every Qasr Laban outlet follows the same recipes, ingredient standards and preparation methods, with desserts prepared in-house to maintain the quality and taste you know us for.',
  },
];

export function AboutUsExperience() {
  return (
    <>
      {/* 1. Hero Section */}
      <PageHero
        eyebrow="ABOUT US"
        title="OUR STORY"
        subtitle="An Egyptian-inspired dessert chain with 30+ outlets across Kerala and Tamil Nadu."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />

      {/* 2. Layered Tilted Photo Deck + Narrative with Vertical Blue Line */}
      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 px-5 md:px-10 lg:grid-cols-12 lg:items-start lg:px-[72px]">
          {/* Left: Physical layered rotated photograph frames */}
          <div className="relative flex justify-center lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative w-full max-w-[400px] py-4">
              {/* Background rotated cream & blue cards */}
              <div
                aria-hidden="true"
                className="absolute inset-4 -rotate-6 rounded-[28px] bg-brand/90 shadow-lg"
              />
              <div
                aria-hidden="true"
                className="absolute inset-3 rotate-3 rounded-[28px] border border-brand/15 bg-[#f4e9da] shadow-md"
              />
              <div className="relative z-10 -rotate-2 overflow-hidden rounded-[28px] border-[6px] border-white bg-[#f8efe3] shadow-[0_32px_68px_-24px_rgba(1,93,230,0.3)] transition-transform duration-700 ease-[var(--ease-out-expo)] hover:rotate-0">
                <Image
                  src="/images/real/mango.jpg"
                  alt="Qasr Laban layered mango dessert cup"
                  width={560}
                  height={700}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -right-4 -bottom-6 z-20 hidden w-36 rotate-6 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl sm:block">
                <Image
                  src="/images/real/lotus-shake.jpg"
                  alt="Qasr Laban thick caramel shake"
                  width={320}
                  height={400}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Editorial heading + vertical blue accent line + story */}
          <RevealBlock className="lg:col-span-7">
            <h2 className="font-grotesque text-[clamp(1.65rem,3vw,2.5rem)] leading-[1.28] font-bold tracking-[-0.02em] text-brand">
              A group of friends, drawn to the rich and creamy desserts of Egypt, wanted to bring
              that experience to India while giving it a taste of their own.
            </h2>

            <div className="mt-8 space-y-5 border-l-2 border-brand pl-6 text-[16px] leading-[1.7] text-brand/90 sm:text-[17px]">
              <p>
                We developed our own recipes, pairing the creamy base of laban with flavours people
                in India knew and loved. Today, our menu draws from dessert traditions around the
                world, giving people more ways to enjoy Qasr Laban.
              </p>
              <p>
                Our journey started with just two dishes. From experimenting with recipes to getting
                the flavours just right, we put our hearts into creating desserts people would love
                coming back for.
              </p>
              <p>
                Early customers loved our desserts, believed in our brand, and helped shape the
                first wave of Qasr Laban franchise partners.
              </p>
              <p>
                <a
                  href="https://www.instagram.com/qasr_laban/reels/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
                >
                  Qasr Laban
                </a>{' '}
                is an Egyptian-inspired dessert chain with 30+ outlets across Kerala and Tamil
                Nadu, reachable via their central helpline at{' '}
                <a
                  href="tel:+917736171519"
                  className="font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
                >
                  +91 77361 71519
                </a>{' '}
                and online on{' '}
                <a
                  href="https://www.instagram.com/qasr_laban/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
                >
                  Qasr Laban Official Instagram
                </a>
                .
              </p>
              <p>
                Known for creamy milk puddings and viral Middle Eastern treats, the brand offers
                dine-in, takeaway, and delivery through Swiggy and Zomato.
              </p>
              <p className="font-semibold text-brand">
                From Kondotty and Kozhikode to Kochi, Thrissur, and Thiruvananthapuram, our
                vision remains simple:
              </p>
            </div>

            {/* 3. Brand Vision Quote Section */}
            <div className="mt-10">
              <span
                aria-hidden="true"
                className="block font-display text-[72px] leading-none font-black text-brand"
              >
                &ldquo;
              </span>
              <blockquote className="font-display -mt-4 text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.02] font-black text-brand uppercase">
                India&apos;s favourite laban today. The world&apos;s favourite tomorrow.
              </blockquote>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 4. One Concept. Endless Possibilities. — Sticky Left + 5 Overlapping Stacked Cards */}
      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:px-[72px]">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="font-display text-[15px] font-bold tracking-[0.08em] text-brand uppercase sm:text-[17px]">
                <ScrambleText text="BUILT AROUND A FOCUSED CONCEPT" />
              </p>
              <SplitHeading
                as="h2"
                lines={[['ONE', 'CONCEPT.'], ['ENDLESS'], ['POSSIBILITIES.']]}
                srOnlyText="ONE CONCEPT. ENDLESS POSSIBILITIES."
                className="mt-3 font-display text-[clamp(2.75rem,5.2vw,4.5rem)] leading-[0.98] font-black text-brand uppercase"
              />
            </div>
          </div>

          {/* 5 Sticky Overlapping Stacked Cards */}
          <div className="space-y-6 pb-8 lg:col-span-7">
            {STACKED_CARDS.map((card) => {
              const isBlue = card.theme === 'blue';
              return (
                <article
                  key={card.number}
                  className={`sticky rounded-[28px] border p-8 transition-transform duration-500 ease-[var(--ease-out-expo)] hover:rotate-0 md:p-10 ${card.topOffset} ${card.tilt} ${
                    isBlue
                      ? 'on-blue border-brand bg-brand text-white shadow-[0_30px_60px_-24px_rgba(1,93,230,0.45)]'
                      : 'border-brand bg-white text-brand shadow-[0_24px_54px_-24px_rgba(1,93,230,0.2)]'
                  }`}
                >
                  <span
                    className={`block font-display text-[68px] leading-none font-black md:text-[84px] ${
                      isBlue
                        ? 'text-outline [--stroke:#ffffff]'
                        : 'text-outline [--stroke:var(--color-brand)]'
                    }`}
                  >
                    {card.number}
                  </span>
                  <h3
                    className={`mt-5 font-display text-[30px] leading-none font-black uppercase md:text-[34px] ${
                      isBlue ? 'text-white' : 'text-brand'
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`mt-3 text-[16px] leading-[1.65] font-medium md:text-[18px] ${
                      isBlue ? 'text-white/92' : 'text-brand/88'
                    }`}
                  >
                    {card.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. More Ways to Enjoy What You Love — Blue Band + Giant Outlined Marquee Behind */}
      <section className="on-blue relative isolate overflow-hidden bg-brand py-20 text-white md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center overflow-hidden opacity-[0.14]"
        >
          <div className="flex w-max animate-marquee-left gap-12 font-display text-[clamp(8rem,18vw,16rem)] leading-none font-black uppercase whitespace-nowrap">
            <span>LOOK AHEAD ✳ LABAN</span>
            <span>LOOK AHEAD ✳ LABAN</span>
            <span>LOOK AHEAD ✳ LABAN</span>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-5 md:px-10 lg:grid-cols-12 lg:items-center lg:px-[72px]">
          <div className="lg:col-span-9">
            <p className="font-display text-[15px] font-bold tracking-[0.1em] text-white/85 uppercase">
              <ScrambleText text="LOOKING AHEAD: A FRESH CHAPTER" />
            </p>
            <SplitHeading
              as="h2"
              lines={[
                ['MORE', 'WAYS', 'TO'],
                ['ENJOY', 'WHAT', 'YOU', 'LOVE'],
              ]}
              srOnlyText="MORE WAYS TO ENJOY WHAT YOU LOVE"
              className="mt-3 font-display text-[clamp(2.5rem,5.6vw,4.75rem)] leading-[0.98] font-black text-white uppercase"
            />
            <p className="mt-6 max-w-2xl text-[17px] leading-[1.65] text-white/92 md:text-[18px]">
              Great desserts should cater to different tastes and preferences. As we expand our
              menu, sugar-free desserts are among the additions we&apos;re looking forward to
              bringing you.
            </p>
          </div>
          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <div className="rounded-[28px] bg-white p-4 shadow-2xl">
              <Image
                src="/images/real/logo.png"
                alt="Qasr Laban"
                width={120}
                height={120}
                className="size-24 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Qasr Laban? — 3×2 Grid */}
      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10 lg:px-[72px]">
          <p className="font-display text-[15px] font-bold tracking-[0.08em] text-brand uppercase sm:text-[17px]">
            <ScrambleText text="WHY QASR LABAN" />
          </p>
          <SplitHeading
            as="h2"
            lines={[['WHY', 'QASR', 'LABAN?']]}
            srOnlyText="WHY QASR LABAN?"
            className="mt-2 font-display text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1] font-black text-brand uppercase"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CARDS.map((card, i) => (
              <RevealBlock key={card.title} delayMs={i * 55}>
                <article className="flex h-full flex-col rounded-[28px] border border-line bg-white p-7 transition-[translate,border-color,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_24px_50px_-24px_rgba(1,93,230,0.22)] md:p-8">
                  <h3 className="font-display text-[26px] leading-[1.08] font-black text-brand uppercase md:text-[28px]">
                    {card.title}
                  </h3>
                  <p className="mt-3.5 text-[15px] leading-[1.65] text-brand/88">{card.body}</p>
                </article>
              </RevealBlock>
            ))}
          </div>

          {/* 7. Growing Through the Right Partnerships */}
          <RevealBlock delayMs={120} className="mt-12">
            <div className="on-blue grid grid-cols-1 gap-6 rounded-[28px] bg-brand p-8 text-white md:p-12 lg:grid-cols-12 lg:items-center">
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.1rem)] leading-[1.02] font-black uppercase lg:col-span-5">
                Growing Through the Right Partnerships
              </h2>
              <p className="text-[16px] leading-[1.68] text-white/92 md:text-[17px] lg:col-span-7">
                Behind every Qasr Laban outlet are people who share our love for great desserts and
                our commitment to quality. Together with our partners, we&apos;re bringing Qasr
                Laban to more places while keeping the same care and attention in everything we
                serve.
              </p>
            </div>
          </RevealBlock>

          {/* 8. Rounded Sky/Trees Promotional Image Banner (image_07.png) */}
          <RevealBlock delayMs={140} className="mt-12">
            <div className="on-blue relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-[36px] bg-brand px-6 py-20 text-center text-white md:min-h-[460px]">
              <Image
                src="/images/real/cta-bg.jpg"
                alt="Qasr Laban storefront beneath blue sky and trees"
                fill
                sizes="(max-width: 1280px) 100vw, 1136px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/20 to-black/35"
              />
              <SplitHeading
                as="h2"
                lines={[
                  ['SOMETHING', 'SWEET'],
                  ['ON', 'YOUR', 'MIND?'],
                ]}
                srOnlyText="SOMETHING SWEET ON YOUR MIND?"
                className="relative z-10 font-display text-[clamp(2.75rem,6.4vw,5.25rem)] leading-[1.02] font-black text-white uppercase drop-shadow-md"
              />
            </div>
          </RevealBlock>
        </div>
      </section>

      <FooterCompact />
    </>
  );
}
