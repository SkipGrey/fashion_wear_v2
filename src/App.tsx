import { useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { ModeProvider, useMode } from '@/context/ModeContext';
import { CartProvider } from '@/context/CartContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { useProducts } from '@/hooks/useProducts';
import { useSiteContent } from '@/hooks/useSiteContent';
import { useReveal } from '@/hooks/useReveal';
import type { Product } from '@/lib/supabase';

import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import Hero from '@/components/sections/Hero';
import ProductGrid from '@/components/ProductGrid';
import Collections from '@/components/sections/Collections';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import WholesaleView from '@/components/sections/WholesaleView';
import QuickView from '@/components/QuickView';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboard from '@/components/admin/AdminDashboard';

type Route = 'home' | 'shop' | 'collections' | 'about' | 'contact' | 'wholesale' | 'admin';

function Storefront() {
  const { mode } = useMode();
  const { products, loading, setProducts } = useProducts();
  const { content } = useSiteContent();
  const [route, setRoute] = useState<Route>('home');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  useReveal();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  const navigate = (r: string) => {
    setCategoryFilter(null);
    setRoute(r as Route);
  };

  const shopCategory = (category: string) => {
    setCategoryFilter(category);
    setRoute('shop');
  };

  // Wholesale mode overrides route
  const effectiveRoute = mode === 'wholesale' && route !== 'admin' ? 'wholesale' : route;

  const heroContent = useMemo(() => content.hero, [content]);

  if (effectiveRoute === 'admin') {
    return <AdminGate onBack={() => navigate('home')} />;
  }

  if (effectiveRoute === 'wholesale') {
    return (
      <>
        <Navbar onNavigate={navigate} currentRoute={effectiveRoute} />
        <WholesaleView products={products} loading={loading} content={content.wholesale} />
        <Footer content={content.footer} />
        <CartDrawer />
      </>
    );
  }

  return (
    <>
      <Navbar onNavigate={navigate} currentRoute={effectiveRoute} />
      <main>
        {route === 'home' && (
          <>
            <Hero
              content={heroContent}
              onShop={() => navigate('shop')}
              onLookbook={() => navigate('collections')}
            />
            <ProductGrid products={products} loading={loading} onQuickView={setQuickViewProduct} />
            <Collections onShopCategory={shopCategory} />
            <About content={content.about} />
          </>
        )}
        {route === 'shop' && (
          <div className="pt-20 lg:pt-24">
            <ProductGrid products={products} loading={loading} onQuickView={setQuickViewProduct} />
          </div>
        )}
        {route === 'collections' && (
          <div className="pt-20 lg:pt-24">
            <Collections onShopCategory={shopCategory} />
          </div>
        )}
        {route === 'about' && (
          <div className="pt-20 lg:pt-24">
            <About content={content.about} />
          </div>
        )}
        {route === 'contact' && (
          <div className="pt-20 lg:pt-24">
            <Contact />
          </div>
        )}
      </main>
      <Footer content={content.footer} />
      <CartDrawer />
      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </>
  );
}

function AdminGate({ onBack }: { onBack: () => void }) {
  const { session, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-fg" />
      </div>
    );
  }
  return session ? <AdminDashboard /> : <AdminLogin onBack={onBack} />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ModeProvider>
          <CartProvider>
            <Storefront />
          </CartProvider>
        </ModeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
