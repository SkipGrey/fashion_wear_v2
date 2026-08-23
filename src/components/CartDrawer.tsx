import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useMode } from '@/context/ModeContext';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal, totalItems } = useCart();
  const { mode } = useMode();

  const priceOf = (p: { retail_price: number; wholesale_price: number }) =>
    mode === 'wholesale' ? Number(p.wholesale_price) : Number(p.retail_price);

  const cartSubtotal =
    mode === 'wholesale'
      ? items.reduce((s, i) => s + i.quantity * Number(i.product.wholesale_price), 0)
      : subtotal;

  return (
    <div className={`fixed inset-0 z-[70] ${isOpen ? '' : 'pointer-events-none'}`} aria-hidden={!isOpen}>
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={closeCart}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-bg shadow-2xl transition-transform duration-500 ease-luxury ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} strokeWidth={1.5} className="text-fg" />
            <h2 className="text-sm font-medium uppercase tracking-wider">
              Cart {totalItems > 0 && <span className="text-subtle">({totalItems})</span>}
            </h2>
          </div>
          <button onClick={closeCart} className="p-1 text-muted hover:text-fg" aria-label="Close cart">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <ShoppingBag size={40} strokeWidth={1} className="text-subtle" />
              <p className="text-sm text-muted">Your cart is empty.</p>
              <button onClick={closeCart} className="btn-ghost mt-2">
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-5">
              {items.map((item) => (
                <li key={`${item.product.id}-${item.size}`} className="flex gap-4">
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                    {item.product.image_urls[0] && (
                      <img
                        src={item.product.image_urls[0]}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-medium leading-snug">{item.product.name}</h3>
                      <button
                        onClick={() => removeItem(item.product.id, item.size)}
                        className="p-1 text-subtle transition-colors hover:text-fg"
                        aria-label="Remove item"
                      >
                        <Trash2 size={15} strokeWidth={1.5} />
                      </button>
                    </div>
                    <span className="mt-0.5 text-xs text-subtle">Size {item.size}</span>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                          className="px-2.5 py-1.5 text-muted hover:text-fg"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} strokeWidth={2} />
                        </button>
                        <span className="min-w-6 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="px-2.5 py-1.5 text-muted hover:text-fg"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} strokeWidth={2} />
                        </button>
                      </div>
                      <span className="text-sm font-medium">
                        ${(priceOf(item.product) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="font-medium">${cartSubtotal.toFixed(2)}</span>
            </div>
            <p className="mt-1 text-xs text-subtle">
              {mode === 'wholesale' ? 'Wholesale pricing applied.' : 'Taxes and shipping calculated at checkout.'}
            </p>
            <button className="btn-primary mt-4 w-full">Checkout</button>
            <button onClick={closeCart} className="btn-ghost mt-2 w-full">
              Continue shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
