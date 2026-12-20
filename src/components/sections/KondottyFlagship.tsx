import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';
import { FEATURED_STORES } from '@/data/stores';
import { SITE } from '@/data/site';
import { AtelierButton } from '@/components/ui/AtelierButton';

/**
 * ORIGINAL SECTION: Flagship lounge spotlight prioritizing Qasr Laban Kondotty (No. 01).
 */
export function KondottyFlagship() {
  const [flagship, ...others] = FEATURED_STORES;

  return (
    <section id="locations" className="bg-obsidian py-20 text-[#f5f0e6] md:py-28">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#f5f0e6]/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-gold uppercase">
              Chapter III · Visit a Lounge
            </p>
            <h2 className="font-display-serif mt-3 text-[clamp(2.5rem,5vw,4.3rem)] leading-[0.98] font-normal">
              Start in <em className="text-gold italic">Kondotty,</em> find us across Kerala.
            </h2>
          </div>

          <AtelierButton href="/stores" tone="gold">
            All 25 Verified Outlets
          </AtelierButton>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Flagship No. 01 */}
          {flagship && (
            <div className="flex flex-col justify-between border border-gold/40 bg-obsidian-soft p-8 md:p-10 lg:col-span-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                  No. {flagship.number} · Flagship Lounge
                </p>
                <h3 className="font-display-serif mt-3 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.02] text-[#f5f0e6]">
                  {flagship.name}
                </h3>
                <p className="mt-2 font-mono text-[12px] tracking-[0.12em] text-linen uppercase">
                  {flagship.city}
                </p>

                <dl className="mt-8 space-y-4 border-t border-[#f5f0e6]/14 pt-6 text-[15px]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    <dd className="text-[#f5f0e6]/90">{flagship.address}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    <dd className="font-mono text-[13px] text-[#f5f0e6]/90">{flagship.hours}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                    <dd>
                      <a href={SITE.phoneHref} className="font-mono text-[13px] text-gold hover:underline">
                        {flagship.phone}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#f5f0e6]/14 pt-6">
                <AtelierButton href={flagship.mapUrl} tone="gold" external>
                  Open Directions
                </AtelierButton>
                <span className="font-mono text-[10px] tracking-[0.14em] text-linen uppercase">
                  Dine-In · Takeaway · Swiggy · Zomato
                </span>
              </div>
            </div>
          )}

          {/* Next 4 lounges */}
          <ul className="divide-y divide-[#f5f0e6]/14 border-y border-[#f5f0e6]/14 lg:col-span-6">
            {others.map((store) => (
              <li key={store.id}>
                <a
                  href={store.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-gold"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-gold">
                      {store.number}
                    </span>
                    <div>
                      <h3 className="font-display-serif text-[28px] leading-none text-[#f5f0e6] transition-colors group-hover:text-gold">
                        {store.name}
                      </h3>
                      <p className="mt-2 font-mono text-[11px] text-linen">
                        {store.city} · {store.hours}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-linen transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
