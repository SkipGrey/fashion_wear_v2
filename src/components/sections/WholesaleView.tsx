import { useState, useMemo } from 'react';
import { Minus, Plus, Search, Package } from 'lucide-react';
import type { Product } from '@/lib/supabase';
import { useCart } from '@/context/CartContext';

type Props = {
  products: Product[];
  loading: boolean;
  content: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
};

export default function WholesaleView({ products, loading, content }: Props) {
  const { addItem } = useCart();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.category && set.add(p.category));
    return ['All', ...Array.from(set)];
  }, [products]);

  const filtered = products.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase());
    const matchesCat = category === 'All' || p.category === category;
    return matchesQuery && matchesCat;
  });

  const setQty = (id: string, q: number) => {
    setQuantities((prev) => ({ ...prev, [id]: Math.max(0, q) }));
  };

  return (
    <div className="pt-20 lg:pt-24">
      {/* Hero strip */}
      <section className="border-b border-border bg-surface">
        <div className="container-lux py-14 lg:py-20">
          <p className="eyebrow reveal">{content.eyebrow}</p>
          <h1 className="mt-3 font-display text-5xl tracking-tightest sm:text-6xl reveal">{content.title}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted reveal">{content.subtitle}</p>
        </div>
      </section>

      {/* Toolbar */}
      <section className="container-lux py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 rounded-full border border-border px-4 py-2.5 sm:w-72">
            <Search size={16} strokeWidth={1.5} className="text-subtle" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search catalog..."
              className="flex-1 bg-transparent text-sm placeholder:text-subtle focus:outline-none"
            />
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
                  category === c ? 'border-fg bg-accent text-accent-fg' : 'border-border text-muted hover:text-fg'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="container-lux pb-24">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-xl bg-surface-2" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-20 text-center">
            <Package size={32} strokeWidth={1} className="text-subtle" />
            <p className="text-sm text-muted">No products match your search.</p>
          </div>
        ) : (
          <>
            {/* Mobile: card layout */}
            <div className="flex flex-col gap-4 sm:hidden">
              {filtered.map((p) => {
                const qty = quantities[p.id] ?? 0;
                const lineTotal = qty * Number(p.wholesale_price);
                return (
                  <div key={p.id} className="rounded-2xl border border-border bg-surface p-4">
                    <div className="flex gap-3">
                      <div className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                        {p.image_urls[0] && (
                          <img src={p.image_urls[0]} alt={p.name} className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div className="flex flex-1 flex-col">
                        <h3 className="text-sm font-medium leading-tight">{p.name}</h3>
                        <p className="mt-0.5 text-xs text-subtle">{p.category}</p>
                        <p className="mt-0.5 text-xs text-subtle">{p.sizes.join(', ')}</p>
                        <div className="mt-auto flex items-center justify-between">
                          <span className="text-sm font-medium">${Number(p.wholesale_price).toFixed(2)}</span>
                          <span className="text-xs text-subtle">{p.stock} in stock</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border">
                        <button
                          onClick={() => setQty(p.id, qty - 1)}
                          className="px-3 py-2 text-muted hover:text-fg"
                          aria-label="Decrease"
                        >
                          <Minus size={14} strokeWidth={2} />
                        </button>
                        <input
                          value={qty}
                          onChange={(e) => setQty(p.id, parseInt(e.target.value) || 0)}
                          className="w-12 bg-transparent text-center text-sm focus:outline-none"
                        />
                        <button
                          onClick={() => setQty(p.id, qty + 1)}
                          className="px-3 py-2 text-muted hover:text-fg"
                          aria-label="Increase"
                        >
                          <Plus size={14} strokeWidth={2} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">${lineTotal.toFixed(2)}</span>
                        <button
                          disabled={qty === 0}
                          onClick={() => {
                            addItem(p, p.sizes[0] ?? 'One Size', qty);
                            setQty(p.id, 0);
                          }}
                          className="rounded-full bg-accent px-4 py-2 text-xs font-medium uppercase tracking-wider text-accent-fg transition-opacity disabled:opacity-30"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop: table layout */}
            <div className="hidden overflow-hidden rounded-2xl border border-border sm:block">
              <table className="w-full text-sm">
                <thead className="bg-surface-2 text-xs uppercase tracking-wider text-subtle">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Product</th>
                    <th className="hidden px-4 py-3 text-left font-medium md:table-cell">Category</th>
                    <th className="hidden px-4 py-3 text-left font-medium lg:table-cell">Sizes</th>
                    <th className="px-4 py-3 text-right font-medium">Unit price</th>
                    <th className="px-4 py-3 text-center font-medium">Qty</th>
                    <th className="px-4 py-3 text-right font-medium">Line total</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => {
                    const qty = quantities[p.id] ?? 0;
                    const lineTotal = qty * Number(p.wholesale_price);
                    return (
                      <tr key={p.id} className="border-t border-border transition-colors hover:bg-surface-2/50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                              {p.image_urls[0] && (
                                <img src={p.image_urls[0]} alt={p.name} className="h-full w-full object-cover" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium leading-tight">{p.name}</p>
                              <p className="text-xs text-subtle">{p.stock} in stock</p>
                            </div>
                          </div>
                        </td>
                        <td className="hidden px-4 py-3 text-muted md:table-cell">{p.category}</td>
                        <td className="hidden px-4 py-3 text-muted lg:table-cell">
                          <span className="text-xs">{p.sizes.join(', ')}</span>
                        </td>
                        <td className="px-4 py-3 text-right font-medium">
                          ${Number(p.wholesale_price).toFixed(2)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="mx-auto flex w-fit items-center rounded-full border border-border">
                            <button
                              onClick={() => setQty(p.id, qty - 1)}
                              className="px-2.5 py-1.5 text-muted hover:text-fg"
                              aria-label="Decrease"
                            >
                              <Minus size={12} strokeWidth={2} />
                            </button>
                            <input
                              value={qty}
                              onChange={(e) => setQty(p.id, parseInt(e.target.value) || 0)}
                              className="w-10 bg-transparent text-center text-sm focus:outline-none"
                            />
                            <button
                              onClick={() => setQty(p.id, qty + 1)}
                              className="px-2.5 py-1.5 text-muted hover:text-fg"
                              aria-label="Increase"
                            >
                              <Plus size={12} strokeWidth={2} />
                            </button>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right font-medium">
                          ${lineTotal.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            disabled={qty === 0}
                            onClick={() => {
                              addItem(p, p.sizes[0] ?? 'One Size', qty);
                              setQty(p.id, 0);
                            }}
                            className="rounded-full bg-accent px-4 py-2 text-xs font-medium uppercase tracking-wider text-accent-fg transition-opacity disabled:opacity-30"
                          >
                            Add
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
