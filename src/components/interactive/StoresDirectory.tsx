'use client';

import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { ArrowUpRight, Clock, MapPin, Phone, Search, X } from 'lucide-react';
import { STORE_REGIONS, STORES, type StoreRegion } from '@/data/stores';

export function StoresDirectory() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const rawRegion = searchParams.get('region') || 'All';
  const activeRegion: StoreRegion = STORE_REGIONS.includes(rawRegion as StoreRegion)
    ? (rawRegion as StoreRegion)
    : 'All';
  const query = searchParams.get('q') || '';

  const updateParams = (updates: { region?: StoreRegion; q?: string }) => {
    const params = new URLSearchParams(searchParams.toString());
    if (updates.region !== undefined) {
      if (updates.region === 'All') params.delete('region');
      else params.set('region', updates.region);
    }
    if (updates.q !== undefined) {
      if (!updates.q.trim()) params.delete('q');
      else params.set('q', updates.q);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const regionCounts = useMemo(() => {
    const map: Record<string, number> = { All: STORES.length };
    for (const r of STORE_REGIONS) {
      if (r === 'All') continue;
      map[r] = STORES.filter((s) => s.state === r).length;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return STORES.filter((store) => {
      const matchesRegion = activeRegion === 'All' || store.state === activeRegion;
      if (!matchesRegion) return false;
      if (!needle) return true;
      return `${store.name} ${store.area} ${store.city} ${store.state} ${store.address} ${store.phone} ${store.hours}`
        .toLowerCase()
        .includes(needle);
    });
  }, [activeRegion, query]);

  return (
    <section className="bg-alabaster py-16 text-espresso md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex flex-col gap-5 border-b border-espresso/14 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter stores by district"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
          >
            {STORE_REGIONS.map((region) => {
              const active = activeRegion === region;
              return (
                <button
                  key={region}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => updateParams({ region })}
                  className={`inline-flex shrink-0 items-center gap-2 border px-3.5 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-all ${
                    active
                      ? 'border-espresso bg-espresso text-[#f5f0e6]'
                      : 'border-espresso/18 bg-ivory text-espresso hover:border-bronze hover:text-bronze'
                  }`}
                >
                  <span>{region}</span>
                  <span className={active ? 'text-gold' : 'text-umber'}>
                    {regionCounts[region] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[340px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-umber"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              id="store-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => updateParams({ q: e.target.value })}
              placeholder="Search district, city, address..."
              aria-label="Search stores"
              className="h-11 w-full appearance-none border border-espresso/25 bg-ivory pr-10 pl-11 text-[14px] text-espresso placeholder:text-umber/65 focus:border-bronze focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParams({ q: '' })}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-umber hover:text-espresso"
              >
                <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p
          className="mt-6 font-mono text-[11px] tracking-[0.14em] text-umber uppercase"
          aria-live="polite"
        >
          Showing {filtered.length} {filtered.length === 1 ? 'outlet' : 'outlets'}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-10 border border-dashed border-espresso/25 bg-ivory p-12 text-center">
            <MapPin className="mx-auto h-7 w-7 text-bronze" strokeWidth={1.4} aria-hidden="true" />
            <h2 className="font-display-serif mt-3 text-3xl text-espresso">No matching outlets</h2>
            <p className="mt-2 text-sm text-umber">
              Clear your search or select another district to browse all {STORES.length} outlets.
            </p>
            <button
              type="button"
              onClick={() => updateParams({ region: 'All', q: '' })}
              className="mt-6 bg-espresso px-6 py-2.5 font-mono text-[11px] tracking-[0.14em] text-[#f5f0e6] uppercase"
            >
              Show All Outlets
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((store) => {
              const isFlagship = store.id === 'kondotty';
              return (
                <div
                  key={store.id}
                  className={`flex flex-col justify-between gap-4 border p-6 transition-all duration-300 md:p-7 ${
                    isFlagship
                      ? 'border-bronze bg-obsidian text-[#f5f0e6]'
                      : 'border-espresso/14 bg-ivory text-espresso hover:border-bronze'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-[11px] tracking-[0.14em] ${
                          isFlagship ? 'text-gold' : 'text-bronze'
                        }`}
                      >
                        {store.number}
                      </span>
                      <div>
                        <p
                          className={`font-mono text-[10px] tracking-[0.16em] uppercase ${
                            isFlagship ? 'text-gold' : 'text-umber'
                          }`}
                        >
                          {store.state}
                          {isFlagship ? ' · Flagship' : ''}
                        </p>
                        <h2 className="font-display-serif mt-1 text-[30px] leading-none">
                          <a
                            href={store.mapUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {store.name}
                          </a>
                        </h2>
                        <p
                          className={`mt-1.5 text-[13px] ${
                            isFlagship ? 'text-linen' : 'text-umber'
                          }`}
                        >
                          {store.area}, {store.city}
                        </p>
                      </div>
                    </div>
                    <a
                      href={store.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${store.name} on Google Maps`}
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors ${
                        isFlagship
                          ? 'border-gold/50 text-gold hover:bg-gold hover:text-obsidian'
                          : 'border-espresso/20 text-espresso hover:border-espresso hover:bg-espresso hover:text-[#f5f0e6]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </div>

                  <div
                    className={`space-y-2 border-t pt-4 text-[13px] leading-relaxed ${
                      isFlagship
                        ? 'border-[#f5f0e6]/14 text-linen'
                        : 'border-espresso/12 text-umber'
                    }`}
                  >
                    <p className="flex items-start gap-2">
                      <MapPin
                        className={`mt-0.5 h-4 w-4 shrink-0 ${isFlagship ? 'text-gold' : 'text-bronze'}`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <span>{store.address}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5">
                      <a
                        href={`tel:${store.phone.replace(/[^+\d]/g, '')}`}
                        className={`inline-flex items-center gap-1.5 font-mono text-[12px] hover:underline ${
                          isFlagship ? 'text-gold' : 'text-espresso'
                        }`}
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>{store.phone}</span>
                      </a>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                        <Clock className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>{store.hours}</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
