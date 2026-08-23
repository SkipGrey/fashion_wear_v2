import { useEffect, useState } from 'react';
import {
  Menu,
  X,
  ShoppingBag,
  Sun,
  Moon,
  User,
  Store,
  Layers3,
  CircleUserRound,
  Mail,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { useMode, type ShopMode } from '@/context/ModeContext';

type Props = {
  onNavigate: (route: string) => void;
  currentRoute: string;
};

const links = [
  { label: 'Shop', route: 'shop', icon: Store },
  { label: 'Collections', route: 'collections', icon: Layers3 },
  { label: 'About', route: 'about', icon: CircleUserRound },
  { label: 'Contact', route: 'contact', icon: Mail },
];

export default function Navbar({ onNavigate, currentRoute }: Props) {
  const { theme, toggleTheme } = useTheme();
  const { totalItems, openCart } = useCart();
  const { mode, setMode } = useMode();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (route: string) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  const switchMode = (m: ShopMode) => {
    setMode(m);
    if (m === 'wholesale') onNavigate('wholesale');
    else onNavigate('shop');
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxury ${
          scrolled
            ? 'bg-bg/85 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-lux flex h-16 items-center justify-between gap-4 lg:h-20">
          {/* Left: mobile menu + links */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden -ml-1 p-1 text-fg transition-opacity hover:opacity-60"
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
            <div className="hidden lg:flex items-center gap-7">
              {links.map((l) => {
                const Icon = l.icon;
                return (
                  <button
                    key={l.route}
                    onClick={() => handleNav(l.route)}
                    className={`flex items-center gap-2 text-sm tracking-wide transition-colors duration-300 hover:text-fg ${
                      currentRoute === l.route ? 'text-fg' : 'text-muted'
                    }`}
                  >
                    <Icon size={15} strokeWidth={1.5} />
                    {l.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: logo */}
          <button
            onClick={() => handleNav('home')}
            className="absolute left-1/2 -translate-x-1/2 font-display text-lg sm:text-xl tracking-tightest text-fg"
          >
            SKIPGREY<span className="font-light italic"> Fashion</span>
          </button>

          {/* Right: mode toggle + theme + cart */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex relative items-center rounded-full bg-surface-2/60 border border-border p-1 w-[180px] shadow-sm">
              <div
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-fg transition-transform duration-500 ease-luxury shadow-md ${
                  mode === 'wholesale' ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              {(['retail', 'wholesale'] as ShopMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => switchMode(m)}
                  className={`relative z-10 flex-1 py-1.5 text-[10px] font-semibold uppercase tracking-widest transition-colors duration-500 ${
                    mode === m ? 'text-bg' : 'text-subtle hover:text-fg'
                  }`}
                >
                  {m === 'retail' ? 'Retail' : 'Wholesale'}
                </button>
              ))}
            </div>
            <button
              onClick={() => handleNav('admin')}
              className="p-1.5 text-muted transition-colors hover:text-fg"
              aria-label="Admin"
            >
              <User size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={toggleTheme}
              className="p-1.5 text-muted transition-colors hover:text-fg"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
            </button>
            <button
              onClick={openCart}
              className="relative p-1.5 text-fg transition-opacity hover:opacity-60"
              aria-label="Open cart"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-accent-fg">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile slide-out menu */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[82%] max-w-sm bg-bg shadow-2xl transition-transform duration-500 ease-luxury ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg tracking-tightest">
                SKIPGREY<span className="font-light italic"> Fashion</span>
              </span>
              <button onClick={() => setMobileOpen(false)} className="p-1 text-fg" aria-label="Close menu">
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <div className="mt-10 flex flex-col gap-1">
              {links.map((l) => {
                const Icon = l.icon;
                return (
                  <button
                    key={l.route}
                    onClick={() => handleNav(l.route)}
                    className={`flex items-center gap-3 py-3 text-left font-display text-2xl tracking-tight transition-colors ${
                      currentRoute === l.route ? 'text-fg' : 'text-muted'
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.5} />
                    {l.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-auto">
              <div className="flex items-center rounded-full border border-border p-0.5">
                {(['retail', 'wholesale'] as ShopMode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => switchMode(m)}
                    className={`flex-1 rounded-full px-3 py-2 text-xs font-medium uppercase tracking-wider transition-all ${
                      mode === m ? 'bg-accent text-accent-fg' : 'text-muted'
                    }`}
                  >
                    {m === 'retail' ? 'Retail' : 'Wholesale'}
                  </button>
                ))}
              </div>
              <button
                onClick={() => handleNav('admin')}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-border px-4 py-3 text-sm text-muted transition-colors hover:border-fg hover:text-fg"
              >
                <User size={16} strokeWidth={1.5} />
                Admin Dashboard
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
