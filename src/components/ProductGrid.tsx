import { useMemo, useState } from 'react';
import type { Product } from '@/lib/supabase';
import ProductCard from './ProductCard';

type Props = {
  products: Product[];
  loading: boolean;
  onQuickView?: (p: Product) => void;
};

export default function ProductGrid({ products, loading, onQuickView }: Props) {
  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.category && set.add(p.category));
    return ['All', ...Array.from(set)];
  }, [products]);

  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? products : products.filter((p) => p.category === active);

  return (
    <section id="shop" className="container-lux py-20 lg:py-28">
      <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">The Edit</p>
          <h2 className="mt-3 font-display text-4xl tracking-tightest sm:text-5xl">Shop All</h2>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all duration-300 ${
                active === c
                  ? 'border-fg bg-accent text-accent-fg'
                  : 'border-border text-muted hover:text-fg'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] animate-pulse rounded-xl bg-surface-2" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="mt-16 text-center text-sm text-muted">No products found.</p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <div key={p.id} className="reveal">
              <ProductCard product={p} onQuickView={onQuickView} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
