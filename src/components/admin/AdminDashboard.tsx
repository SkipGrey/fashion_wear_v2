import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useProducts } from '@/hooks/useProducts';
import { useSiteContent } from '@/hooks/useSiteContent';
import { Package, FileText, Image as ImageIcon, LogOut, LayoutGrid } from 'lucide-react';
import ProductManager from './ProductManager';
import ContentManager from './ContentManager';
import ImageGallery from './ImageGallery';

type Tab = 'products' | 'content' | 'images';

export default function AdminDashboard() {
  const { signOut } = useAuth();
  const { products, loading, setProducts } = useProducts();
  const { content, setContent } = useSiteContent();
  const [tab, setTab] = useState<Tab>('products');

  const tabs: { id: Tab; label: string; icon: typeof Package }[] = [
    { id: 'products', label: 'Products', icon: Package },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'images', label: 'Images', icon: ImageIcon },
  ];

  return (
    <div className="min-h-screen pt-20 lg:pt-24">
      <div className="container-lux py-8 lg:py-12">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <LayoutGrid size={18} strokeWidth={1.5} className="text-subtle" />
              <p className="eyebrow">Dashboard</p>
            </div>
            <h1 className="mt-2 font-display text-4xl tracking-tightest">Admin Panel</h1>
          </div>
          <button onClick={signOut} className="btn-outline self-start">
            <LogOut size={16} strokeWidth={1.5} />
            Sign out
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-1 border-b border-border">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                  tab === t.id
                    ? 'border-fg text-fg'
                    : 'border-transparent text-muted hover:text-fg'
                }`}
              >
                <Icon size={16} strokeWidth={1.5} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="mt-8">
          {tab === 'products' && <ProductManager products={products} setProducts={setProducts} />}
          {tab === 'content' && <ContentManager content={content} setContent={setContent} />}
          {tab === 'images' && <ImageGallery products={products} />}
        </div>
      </div>
    </div>
  );
}
