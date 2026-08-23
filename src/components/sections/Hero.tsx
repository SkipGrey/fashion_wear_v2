import { ArrowRight } from 'lucide-react';

type Props = {
  content: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  onShop: () => void;
  onLookbook: () => void;
};

export default function Hero({ content, onShop, onLookbook }: Props) {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/31779379/pexels-photo-31779379.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Featured campaign"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-lux relative flex min-h-[100svh] flex-col justify-end pb-20 pt-32 lg:justify-center lg:pb-32">
        <div className="max-w-2xl text-white">
          <p className="eyebrow animate-fade-up text-white/70" style={{ animationDelay: '0.1s' }}>
            {content.eyebrow}
          </p>
          <h1
            className="mt-5 font-display text-5xl leading-[1.02] tracking-tightest sm:text-6xl lg:text-7xl animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            {content.title}
          </h1>
          <p
            className="mt-6 max-w-lg text-base leading-relaxed text-white/80 animate-fade-up"
            style={{ animationDelay: '0.35s' }}
          >
            {content.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <button
              onClick={onShop}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium uppercase tracking-wider text-black transition-all duration-500 ease-luxury hover:bg-white/85 active:scale-[0.98]"
            >
              {content.primaryCta}
              <ArrowRight size={16} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1" />
            </button>
            <button
              onClick={onLookbook}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-500 ease-luxury hover:border-white hover:bg-white/10 active:scale-[0.98]"
            >
              {content.secondaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block">
        <div className="flex flex-col items-center gap-2 text-white/50">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div className="h-10 w-px bg-white/30 overflow-hidden">
            <div className="h-full w-full bg-white animate-[fade-in_1.5s_ease-in-out_infinite] origin-top" />
          </div>
        </div>
      </div>
    </section>
  );
}
