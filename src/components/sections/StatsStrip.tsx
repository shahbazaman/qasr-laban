import { HOME_STATS } from '@/data/pages';
import { RevealBlock } from '@/components/motion/RevealBlock';

export function StatsStrip() {
  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <RevealBlock className="text-center">
          <h2 className="text-xs font-bold tracking-[0.16em] text-brand uppercase md:text-[13px]">
            A Growing Brand With a Clear Vision
          </h2>

          <div className="mt-6 grid grid-cols-1 divide-y divide-brand/20 rounded-3xl border border-brand/30 bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
            {HOME_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center px-6 py-8 md:py-11"
              >
                <span
                  className="font-display-cond leading-none text-brand"
                  style={{ fontSize: 'clamp(3.5rem, 6.2vw, 5.125rem)' }}
                >
                  {stat.value}
                </span>
                <span className="mt-2 text-xs font-bold tracking-[0.14em] text-brand/80 uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
