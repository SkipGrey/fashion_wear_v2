import { ArrowUpRight } from 'lucide-react';

type Collection = {
  title: string;
  subtitle: string;
  image: string;
  category: string;
};

const collections: Collection[] = [
  {
    title: 'Outerwear',
    subtitle: 'Sculpted coats & tailored layers',
    image: 'https://images.pexels.com/photos/36624450/pexels-photo-36624450.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Outerwear',
  },
  {
    title: 'Dresses',
    subtitle: 'Eveningwear & fluid silhouettes',
    image: 'https://images.pexels.com/photos/38388458/pexels-photo-38388458.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Dresses',
  },
  {
    title: 'Streetwear',
    subtitle: 'Architectural essentials',
    image: 'https://images.pexels.com/photos/18403112/pexels-photo-18403112.jpeg?auto=compress&cs=tinysrgb&w=1000',
    category: 'Streetwear',
  },
];

type Props = {
  onShopCategory: (category: string) => void;
};

export default function Collections({ onShopCategory }: Props) {
  return (
    <section id="collections" className="container-lux py-20 lg:py-28">
      <div className="reveal">
        <p className="eyebrow">Curated</p>
        <h2 className="mt-3 font-display text-4xl tracking-tightest sm:text-5xl">Collections</h2>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {collections.map((c) => (
          <button
            key={c.title}
            onClick={() => onShopCategory(c.category)}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface-2 text-left reveal"
          >
            <img
              src={c.image}
              alt={c.title}
              className="h-full w-full object-cover transition-transform duration-[1.2s] ease-luxury group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <h3 className="font-display text-2xl tracking-tightest text-white">{c.title}</h3>
              <p className="mt-1 text-sm text-white/70">{c.subtitle}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs uppercase tracking-wider text-white/80 transition-all duration-500 group-hover:gap-2">
                Discover <ArrowUpRight size={14} strokeWidth={1.5} />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
