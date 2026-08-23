import { useMemo } from 'react';
import type { Product } from '@/lib/supabase';
import { ImageIcon } from 'lucide-react';

type Props = {
  products: Product[];
};

export default function ImageGallery({ products }: Props) {
  const images = useMemo(() => {
    const list: { url: string; product: string }[] = [];
    products.forEach((p) => {
      p.image_urls.forEach((url) => list.push({ url, product: p.name }));
    });
    return list;
  }, [products]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{images.length} images across {products.length} products</p>
      </div>
      {images.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-20 text-center">
          <ImageIcon size={32} strokeWidth={1} className="text-subtle" />
          <p className="text-sm text-muted">No images yet. Add product images from the Products tab.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {images.map((img, i) => (
            <div key={i} className="group img-zoom relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-2">
              <img src={img.url} alt={img.product} className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="text-xs text-white">{img.product}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
