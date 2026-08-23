import type { Product } from '@/lib/supabase';
import { useCart } from '@/context/CartContext';
import { useMode } from '@/context/ModeContext';
import { X, Minus, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';

type Props = {
  product: Product | null;
  onClose: () => void;
};

export default function QuickView({ product, onClose }: Props) {
  const { addItem } = useCart();
  const { mode } = useMode();
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0] ?? 'One Size');
      setQty(1);
      setActiveImg(0);
    }
  }, [product]);

  if (!product) return null;

  const price = mode === 'wholesale' ? Number(product.wholesale_price) : Number(product.retail_price);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl bg-bg shadow-2xl animate-scale-in sm:grid-cols-2 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-bg/80 p-1.5 text-muted backdrop-blur-sm hover:text-fg"
          aria-label="Close"
        >
          <X size={18} strokeWidth={1.5} />
        </button>

        <div className="flex flex-col gap-2 p-3">
          <div className="img-zoom aspect-[3/4] overflow-hidden rounded-xl bg-surface-2">
            <img
              src={product.image_urls[activeImg] ?? product.image_urls[0]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          {product.image_urls.length > 1 && (
            <div className="flex gap-2">
              {product.image_urls.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`h-16 w-14 overflow-hidden rounded-lg border-2 transition-colors ${
                    activeImg === i ? 'border-fg' : 'border-transparent'
                  }`}
                >
                  <img src={url} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col p-6 sm:p-8">
          <p className="eyebrow">{product.category}</p>
          <h2 className="mt-2 font-display text-3xl tracking-tightest">{product.name}</h2>
          <p className="mt-3 text-2xl font-medium">${price.toFixed(2)}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-wider text-subtle">Size</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-10 rounded-full border px-3 py-2 text-xs transition-all ${
                    size === s ? 'border-fg bg-accent text-accent-fg' : 'border-border text-muted hover:text-fg'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-border">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2 text-muted hover:text-fg">
                <Minus size={14} strokeWidth={2} />
              </button>
              <span className="min-w-8 text-center text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="px-3 py-2 text-muted hover:text-fg">
                <Plus size={14} strokeWidth={2} />
              </button>
            </div>
            <button
              onClick={() => {
                addItem(product, size, qty);
                onClose();
              }}
              className="btn-primary flex-1"
            >
              Add to cart
            </button>
          </div>
          <p className="mt-4 text-xs text-subtle">{product.stock} in stock</p>
        </div>
      </div>
    </div>
  );
}
