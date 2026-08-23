import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Product } from '@/lib/supabase';
import { useCart } from '@/context/CartContext';
import { useMode } from '@/context/ModeContext';

type Props = {
  product: Product;
  onQuickView?: (p: Product) => void;
};

export default function ProductCard({ product, onQuickView }: Props) {
  const { addItem } = useCart();
  const { mode } = useMode();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] ?? 'One Size');

  const price = mode === 'wholesale' ? Number(product.wholesale_price) : Number(product.retail_price);
  const originalPrice = mode === 'wholesale' ? Number(product.retail_price) : null;

  return (
    <div className="group flex flex-col">
      <div className="img-zoom relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-2">
        {product.image_urls[0] && (
          <img
            src={product.image_urls[0]}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}
        {/* Quick add bar */}
        <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 transition-all duration-500 ease-luxury group-hover:translate-y-0 group-hover:opacity-100">
          <div className="flex items-center gap-2 rounded-full bg-bg/90 p-1.5 backdrop-blur-md">
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="flex-1 bg-transparent px-2 py-1.5 text-xs text-fg focus:outline-none"
            >
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  Size {s}
                </option>
              ))}
            </select>
            <button
              onClick={() => addItem(product, selectedSize, 1)}
              className="flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-fg transition-opacity hover:opacity-85"
            >
              <Plus size={13} strokeWidth={2} />
              Add
            </button>
          </div>
        </div>
        {product.stock === 0 && (
          <div className="absolute left-3 top-3 rounded-full bg-bg/80 px-3 py-1 text-[10px] uppercase tracking-wider text-muted backdrop-blur-sm">
            Sold out
          </div>
        )}
        {onQuickView && (
          <button
            onClick={() => onQuickView(product)}
            className="absolute right-3 top-3 rounded-full bg-bg/80 px-3 py-1 text-[10px] uppercase tracking-wider text-muted opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
          >
            Quick view
          </button>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium leading-snug">{product.name}</h3>
          <p className="mt-0.5 text-xs text-subtle">{product.category}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium">${price.toFixed(2)}</p>
          {originalPrice && (
            <p className="text-xs text-subtle line-through">${originalPrice.toFixed(2)}</p>
          )}
        </div>
      </div>
    </div>
  );
}
