'use client';

import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory } from '@/data/products';
import { ArtPlate, type PlateMood } from '@/components/ui/ArtPlate';

function moodForCategory(cat: string, name: string): PlateMood {
  const n = `${cat} ${name}`.toLowerCase();
  if (n.includes('mango') || n.includes('saffron')) return 'saffron';
  if (n.includes('pistachio') || n.includes('green') || n.includes('kunafa') || n.includes('creme'))
    return 'pistachio';
  if (n.includes('velvet') || n.includes('berry')) return 'velvet';
  if (n.includes('caramel') || n.includes('lotus') || n.includes('biscuit') || n.includes('salankatia'))
    return 'caramel';
  if (n.includes('choc') || n.includes('cocoa') || n.includes('nutella') || n.includes('brownie') || n.includes('oreo') || n.includes('tiramisu') || n.includes('fazea'))
    return 'cocoa';
  return 'cream';
}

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
    <section className="bg-alabaster py-16 text-espresso md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        {/* Sharp editorial category tabs */}
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto border-b border-espresso/14 px-5 pb-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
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
                className={`inline-flex shrink-0 items-center gap-2 border px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-all duration-200 ${
                  active
                    ? 'border-espresso bg-espresso text-[#f5f0e6]'
                    : 'border-espresso/18 bg-ivory text-espresso hover:border-bronze hover:text-bronze'
                }`}
              >
                <span>{cat}</span>
                <span className={active ? 'text-gold' : 'text-umber'}>
                  {String(counts[cat] ?? 0).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <p
          className="mt-6 font-mono text-[11px] tracking-[0.14em] text-umber uppercase"
          aria-live="polite"
        >
          Showing {filtered.length} {filtered.length === 1 ? 'creation' : 'creations'}
          {activeCategory !== 'All' ? ` · ${activeCategory}` : ''}
        </p>

        {filtered.length === 0 ? (
          <div className="mt-10 border border-dashed border-espresso/25 bg-ivory p-12 text-center">
            <h2 className="font-display-serif text-3xl text-espresso">No items in this category</h2>
            <p className="mt-2 text-sm text-umber">Switch back to browse the full menu.</p>
            <button
              type="button"
              onClick={() => setCategory('All')}
              className="mt-6 bg-espresso px-6 py-2.5 font-mono text-[11px] tracking-[0.14em] text-[#f5f0e6] uppercase"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product, idx) => (
              <article
                key={product.id}
                className="group flex flex-col border border-espresso/14 bg-ivory p-4 transition-all duration-300 hover:border-bronze"
              >
                <div className="relative">
                  <ArtPlate
                    mood={moodForCategory(product.category, product.name)}
                    variant="rect"
                    indexLabel={`NO. ${String(idx + 1).padStart(2, '0')}`}
                    className="aspect-[4/3] w-full transition-transform duration-500 ease-[var(--ease-palace)] group-hover:scale-[1.012]"
                  />
                  {product.isNew && (
                    <span className="absolute top-3 left-3 bg-gold px-2.5 py-1 font-mono text-[9px] font-medium tracking-[0.16em] text-obsidian uppercase">
                      Seasonal
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col pt-5">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-bronze uppercase">
                    {product.category}
                  </p>
                  <h2 className="font-display-serif mt-1.5 text-[28px] leading-tight text-espresso">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-umber">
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
