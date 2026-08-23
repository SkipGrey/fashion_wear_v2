import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="container-lux py-20 lg:py-28">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="reveal">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 font-display text-4xl tracking-tightest sm:text-5xl">
            Let's talk.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            For private appointments, press inquiries, or wholesale partnerships, our studio is at your service.
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-sm text-muted">
              <MapPin size={16} strokeWidth={1.5} className="text-fg" />
              14 Rue Saint-Honoré, Paris
            </div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <Mail size={16} strokeWidth={1.5} className="text-fg" />
              studio@skipgreyfashion.example
            </div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <Phone size={16} strokeWidth={1.5} className="text-fg" />
              +33 1 42 60 00 00
            </div>
          </div>
        </div>

        <div className="reveal">
          {sent ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-border bg-surface p-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-fg">
                <Send size={18} strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 font-display text-2xl tracking-tightest">Message received</h3>
              <p className="mt-2 text-sm text-muted">We'll be in touch within 48 hours.</p>
              <button onClick={() => setSent(false)} className="btn-ghost mt-4">
                Send another
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs uppercase tracking-wider text-subtle">Name</label>
                  <input className="input-lux mt-2" placeholder="Your name" required />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-subtle">Email</label>
                  <input type="email" className="input-lux mt-2" placeholder="you@email.com" required />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-xs uppercase tracking-wider text-subtle">Subject</label>
                <input className="input-lux mt-2" placeholder="How can we help?" required />
              </div>
              <div className="mt-4">
                <label className="text-xs uppercase tracking-wider text-subtle">Message</label>
                <textarea rows={4} className="input-lux mt-2 resize-none" placeholder="Your message" required />
              </div>
              <button type="submit" className="btn-primary mt-6 w-full">
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
