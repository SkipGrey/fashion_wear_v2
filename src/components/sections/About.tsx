type Props = {
  content: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
  };
};

export default function About({ content }: Props) {
  return (
    <section id="about" className="container-lux py-20 lg:py-32">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="reveal img-zoom aspect-[4/5] overflow-hidden rounded-2xl bg-surface-2">
          <img
            src="https://images.pexels.com/photos/19192425/pexels-photo-19192425.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Atelier"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="reveal flex flex-col justify-center">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-tightest sm:text-5xl">
            {content.title}
          </h2>
          <div className="mt-6 space-y-4">
            {content.paragraphs.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-muted">
                {p}
              </p>
            ))}
          </div>
          <div className="mt-8 flex items-center gap-8 border-t border-border pt-8">
            <div>
              <p className="font-display text-3xl tracking-tightest">14</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-subtle">Ateliers</p>
            </div>
            <div>
              <p className="font-display text-3xl tracking-tightest">40+</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-subtle">Hands per piece</p>
            </div>
            <div>
              <p className="font-display text-3xl tracking-tightest">2014</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-subtle">Established</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
