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
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Controls */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter stores by region"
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
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all ${
                    active
                      ? 'border-brand bg-brand text-white'
                      : 'border-brand/25 bg-white text-brand hover:border-brand hover:bg-brand-soft'
                  }`}
                >
                  <span>{region}</span>
                  <span
                    className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                      active ? 'bg-white text-brand' : 'bg-brand-soft text-brand'
                    }`}
                  >
                    {regionCounts[region] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[340px]">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-brand/60"
              aria-hidden="true"
            />
            <input
              id="store-search"
              name="q"
              type="search"
              value={query}
              onChange={(e) => updateParams({ q: e.target.value })}
              placeholder="Search by state, city, area or store..."
              aria-label="Search stores"
              className="h-12 w-full appearance-none rounded-full border border-brand/30 bg-white pr-10 pl-11 text-[14px] text-brand placeholder:text-brand/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParams({ q: '' })}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-brand/70 hover:bg-brand-soft hover:text-brand"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p className="mt-6 text-xs font-semibold tracking-[0.1em] text-brand/70 uppercase" aria-live="polite">
          Showing {filtered.length} {filtered.length === 1 ? 'outlet' : 'outlets'}
        </p>

        {/* 2-Column Numbered Directory */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-brand/35 bg-brand-soft/40 p-12 text-center">
            <MapPin className="mx-auto h-8 w-8 text-brand/60" aria-hidden="true" />
            <h2 className="font-display-cond mt-3 text-3xl text-brand">No matching outlets</h2>
            <p className="mt-2 text-sm text-brand/80">
              Try another city name or clear your region filter to see all {STORES.length} stores.
            </p>
            <button
              type="button"
              onClick={() => updateParams({ region: 'All', q: '' })}
              className="mt-6 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep"
            >
              Show All Stores
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((store) => (
              <div
                key={store.id}
                className="group flex flex-col justify-between gap-4 rounded-[24px] border border-brand/25 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_14px_34px_rgba(1,93,230,0.09)] md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display-cond text-2xl text-brand/55 tabular-nums">
                      {store.number}
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.14em] text-brand/65 uppercase">
                        {store.state}
                      </p>
                      <h2 className="font-display-cond mt-1 text-3xl leading-none text-brand">
                        <a
                          href={store.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {store.name}
                        </a>
                      </h2>
                      <p className="mt-1.5 text-sm font-medium text-brand/80">
                        {store.area}, {store.city}
                      </p>
                    </div>
                  </div>
                  <a
                    href={store.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${store.name} on Google Maps`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand/25 text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="space-y-2 border-t border-brand/15 pt-4 text-[13px] leading-relaxed text-brand/80">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand/60" aria-hidden="true" />
                    <span>{store.address}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5">
                    <a
                      href={`tel:${store.phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-brand/70" aria-hidden="true" />
                      <span>{store.phone}</span>
                    </a>
                    <span className="inline-flex items-center gap-1.5 text-brand/75">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-brand/60" aria-hidden="true" />
                      <span>{store.hours}</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
