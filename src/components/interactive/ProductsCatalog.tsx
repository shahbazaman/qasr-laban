'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory } from '@/data/products';

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const rawCategory = searchParams.get('category') || 'All';
  const activeCategory: ProductCategory = PRODUCT_CATEGORIES.includes(
    rawCategory as ProductCategory
  )
    ? (rawCategory as ProductCategory)
    : 'All';

  const setCategory = (cat: ProductCategory) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'All') params.delete('category');
    else params.set('category', cat);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: PRODUCTS.length };
    for (const cat of PRODUCT_CATEGORIES) {
      if (cat === 'All') continue;
      if (cat === 'New Arrivals') map[cat] = PRODUCTS.filter((p) => p.isNew).length;
      else map[cat] = PRODUCTS.filter((p) => p.category === cat).length;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    if (activeCategory === 'New Arrivals') return PRODUCTS.filter((p) => p.isNew);
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        {/* Filter Pill Bar */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-3 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-200 ${
                  active
                    ? 'border-brand bg-brand text-white shadow-sm'
                    : 'border-brand/25 bg-white text-brand hover:border-brand hover:bg-brand-soft'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                    active ? 'bg-white text-brand' : 'bg-brand-soft text-brand'
                  }`}
                >
                  {counts[cat] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Status line */}
        <p className="mt-6 text-xs font-semibold tracking-[0.1em] text-brand/70 uppercase" aria-live="polite">
          Showing {filtered.length} {filtered.length === 1 ? 'creation' : 'creations'}
          {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        </p>

        {/* 3-Column Product Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-brand/35 bg-brand-soft/40 p-12 text-center">
            <h2 className="font-display-cond text-3xl text-brand">No items in this category</h2>
            <p className="mt-2 text-sm text-brand/80">Try switching back to view the full menu.</p>
            <button
              type="button"
              onClick={() => setCategory('All')}
              className="mt-6 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-deep"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-[26px] border border-brand/20 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_18px_40px_rgba(1,93,230,0.1)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-brand-tint">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105"
                  />
                  {product.isNew && (
                    <span className="absolute top-4 left-4 rounded-full bg-brand px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                      New
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-bold tracking-[0.14em] text-brand/65 uppercase">
                    {product.category}
                  </p>
                  <h2 className="font-display-cond mt-1.5 text-[28px] leading-tight text-brand">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-brand/80">
                    {product.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
