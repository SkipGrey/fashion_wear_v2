import { useState } from 'react';
import { supabase, type Product } from '@/lib/supabase';
import { Plus, Pencil, Trash2, X, Search } from 'lucide-react';

type Props = {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
};

type Draft = {
  id?: string;
  name: string;
  description: string;
  retail_price: string;
  wholesale_price: string;
  sizes: string;
  category: string;
  stock: string;
  image_urls: string;
  featured: boolean;
};

const empty: Draft = {
  name: '',
  description: '',
  retail_price: '',
  wholesale_price: '',
  sizes: '',
  category: '',
  stock: '',
  image_urls: '',
  featured: false,
};

export default function ProductManager({ products, setProducts }: Props) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [query, setQuery] = useState('');
  const [saving, setSaving] = useState(false);

  const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  const startEdit = (p: Product) => {
    setDraft({
      id: p.id,
      name: p.name,
      description: p.description ?? '',
      retail_price: String(p.retail_price),
      wholesale_price: String(p.wholesale_price),
      sizes: p.sizes.join(', '),
      category: p.category ?? '',
      stock: String(p.stock),
      image_urls: p.image_urls.join('\n'),
      featured: p.featured,
    });
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    setSaving(true);
    const payload = {
      name: draft.name,
      description: draft.description,
      retail_price: parseFloat(draft.retail_price) || 0,
      wholesale_price: parseFloat(draft.wholesale_price) || 0,
      sizes: draft.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      category: draft.category,
      stock: parseInt(draft.stock) || 0,
      image_urls: draft.image_urls.split('\n').map((s) => s.trim()).filter(Boolean),
      featured: draft.featured,
    };

    if (draft.id) {
      const { data, error } = await supabase.from('products').update(payload).eq('id', draft.id).select().single();
      if (!error && data) {
        setProducts((prev) => prev.map((p) => (p.id === draft.id ? (data as Product) : p)));
      }
    } else {
      const { data, error } = await supabase.from('products').insert(payload).select().single();
      if (!error && data) {
        setProducts((prev) => [data as Product, ...prev]);
      }
    }
    setSaving(false);
    setDraft(null);
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 rounded-full border border-border px-4 py-2.5 flex-1 max-w-xs">
          <Search size={16} strokeWidth={1.5} className="text-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 bg-transparent text-sm placeholder:text-subtle focus:outline-none"
          />
        </div>
        <button
          onClick={() => setDraft({ ...empty })}
          className="btn-primary"
        >
          <Plus size={16} strokeWidth={1.5} />
          Add product
        </button>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-xs uppercase tracking-wider text-subtle">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Product</th>
              <th className="hidden px-4 py-3 text-left font-medium sm:table-cell">Category</th>
              <th className="px-4 py-3 text-right font-medium">Retail</th>
              <th className="hidden px-4 py-3 text-right font-medium sm:table-cell">Wholesale</th>
              <th className="px-4 py-3 text-center font-medium">Stock</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-border hover:bg-surface-2/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                      {p.image_urls[0] && <img src={p.image_urls[0]} alt={p.name} className="h-full w-full object-cover" />}
                    </div>
                    <span className="font-medium">{p.name}</span>
                    {p.featured && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">Featured</span>}
                  </div>
                </td>
                <td className="hidden px-4 py-3 text-muted sm:table-cell">{p.category}</td>
                <td className="px-4 py-3 text-right">${Number(p.retail_price).toFixed(2)}</td>
                <td className="hidden px-4 py-3 text-right text-muted sm:table-cell">${Number(p.wholesale_price).toFixed(2)}</td>
                <td className="px-4 py-3 text-center">{p.stock}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-1">
                    <button onClick={() => startEdit(p)} className="p-1.5 text-muted hover:text-fg" aria-label="Edit">
                      <Pencil size={15} strokeWidth={1.5} />
                    </button>
                    <button onClick={() => remove(p.id)} className="p-1.5 text-muted hover:text-red-500" aria-label="Delete">
                      <Trash2 size={15} strokeWidth={1.5} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit / create modal */}
      {draft && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setDraft(null)} />
          <form
            onSubmit={save}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-bg p-6 shadow-2xl animate-scale-in sm:p-8"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl tracking-tightest">{draft.id ? 'Edit product' : 'New product'}</h2>
              <button type="button" onClick={() => setDraft(null)} className="p-1 text-muted hover:text-fg">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-wider text-subtle">Name</label>
                <input
                  className="input-lux mt-2"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-wider text-subtle">Description</label>
                <textarea
                  rows={3}
                  className="input-lux mt-2 resize-none"
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-subtle">Retail price</label>
                <input
                  type="number"
                  step="0.01"
                  className="input-lux mt-2"
                  value={draft.retail_price}
                  onChange={(e) => setDraft({ ...draft, retail_price: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-subtle">Wholesale price</label>
                <input
                  type="number"
                  step="0.01"
                  className="input-lux mt-2"
                  value={draft.wholesale_price}
                  onChange={(e) => setDraft({ ...draft, wholesale_price: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-subtle">Category</label>
                <input
                  className="input-lux mt-2"
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-subtle">Stock</label>
                <input
                  type="number"
                  className="input-lux mt-2"
                  value={draft.stock}
                  onChange={(e) => setDraft({ ...draft, stock: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-wider text-subtle">Sizes (comma-separated)</label>
                <input
                  className="input-lux mt-2"
                  value={draft.sizes}
                  onChange={(e) => setDraft({ ...draft, sizes: e.target.value })}
                  placeholder="XS, S, M, L, XL"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-wider text-subtle">Image URLs (one per line)</label>
                <textarea
                  rows={3}
                  className="input-lux mt-2 resize-none"
                  value={draft.image_urls}
                  onChange={(e) => setDraft({ ...draft, image_urls: e.target.value })}
                  placeholder="https://..."
                />
              </div>
              <label className="flex items-center gap-2 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
                  className="h-4 w-4 rounded border-border"
                />
                <span className="text-sm">Featured product</span>
              </label>
            </div>

            <div className="mt-6 flex gap-3">
              <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-50">
                {saving ? 'Saving...' : draft.id ? 'Save changes' : 'Create product'}
              </button>
              <button type="button" onClick={() => setDraft(null)} className="btn-outline">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
