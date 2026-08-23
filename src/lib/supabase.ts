import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(url, anonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Product = {
  id: string;
  name: string;
  description: string | null;
  retail_price: number;
  wholesale_price: number;
  sizes: string[];
  category: string | null;
  stock: number;
  image_urls: string[];
  featured: boolean;
  created_at: string;
};

export type CartItem = {
  product: Product;
  size: string;
  quantity: number;
};

export type SiteContent = {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
  footer: {
    tagline: string;
    address: string;
    email: string;
    phone: string;
  };
  wholesale: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
};

export const defaultContent: SiteContent = {
  hero: {
    eyebrow: 'Autumn / Winter 2026',
    title: 'Quiet Power',
    subtitle:
      'A study in restraint. Tailored silhouettes, considered fabrics, and a palette drawn from the hour before dusk.',
    primaryCta: 'Shop the Collection',
    secondaryCta: 'Lookbook',
  },
  about: {
    eyebrow: 'The House',
    title: 'Crafted for those who notice',
    paragraphs: [
      'Founded on the belief that luxury lives in the details, SKIPGREY FASHION creates garments designed to outlast trend and season.',
      'Every piece is cut from considered fabrics and finished by hand in our atelier, where a single coat passes through more than forty pairs of skilled hands before it reaches you.',
      'We design for longevity — for the wardrobe you return to, not the one you discard.',
    ],
  },
  footer: {
    tagline: 'Considered fashion, by design.',
    address: '14 Rue Saint-Honoré, Paris',
    email: 'studio@skipgreyfashion.example',
    phone: '+33 1 42 60 00 00',
  },
  wholesale: {
    eyebrow: 'Wholesale',
    title: 'Built for buyers',
    subtitle:
      'A streamlined catalog experience for boutiques and retailers. Bulk pricing, live stock, and an order pipeline built for volume.',
  },
};
