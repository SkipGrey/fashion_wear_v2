import { Instagram, Twitter, ArrowUpRight } from 'lucide-react';

type Props = {
  content: {
    tagline: string;
    address: string;
    email: string;
    phone: string;
  };
};

export default function Footer({ content }: Props) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-lux py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="font-display text-2xl tracking-tightest">
              SKIPGREY<span className="font-light italic"> Fashion</span>
            </h3>
            <p className="mt-3 max-w-sm text-sm text-muted">{content.tagline}</p>
            <div className="mt-5 flex gap-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-fg hover:text-fg">
                <Instagram size={16} strokeWidth={1.5} />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-fg hover:text-fg">
                <Twitter size={16} strokeWidth={1.5} />
              </a>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-subtle">Studio</p>
            <p className="mt-3 text-sm text-muted">{content.address}</p>
            <p className="text-sm text-muted">{content.phone}</p>
            <a href={`mailto:${content.email}`} className="mt-1 inline-block text-sm text-fg underline-offset-4 hover:underline">
              {content.email}
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-subtle">Newsletter</p>
            <p className="mt-3 text-sm text-muted">Private previews, delivered.</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-3 flex items-center gap-2 rounded-full border border-border p-1"
            >
              <input
                className="flex-1 bg-transparent px-3 py-1.5 text-sm placeholder:text-subtle focus:outline-none"
                placeholder="Email address"
              />
              <button className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-fg" aria-label="Subscribe">
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-subtle sm:flex-row">
          <p>© {new Date().getFullYear()} SkipGrey Fashion. All rights reserved.</p>
          <p>Crafted with intention.</p>
        </div>
      </div>
    </footer>
  );
}
