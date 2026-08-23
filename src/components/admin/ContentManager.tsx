import { useState } from 'react';
import { supabase, defaultContent, type SiteContent } from '@/lib/supabase';
import { Save, Check } from 'lucide-react';

type Props = {
  content: SiteContent;
  setContent: React.Dispatch<React.SetStateAction<SiteContent>>;
};

export default function ContentManager({ content, setContent }: Props) {
  const [draft, setDraft] = useState<SiteContent>(content);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const update = (section: keyof SiteContent, field: string, value: string | string[]) => {
    setDraft((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const save = async () => {
    setSaving(true);
    const entries = Object.entries(draft) as [keyof SiteContent, SiteContent[keyof SiteContent]][];
    await Promise.all(
      entries.map(([key, value]) =>
        supabase.from('site_content').upsert({ key, value: value as Record<string, unknown> }, { onConflict: 'key' }),
      ),
    );
    setContent(draft);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-3xl">
      {/* Hero */}
      <section className="rounded-2xl border border-border bg-surface p-6">
        <h3 className="font-display text-xl tracking-tightest">Hero Section</h3>
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Eyebrow</label>
            <input className="input-lux mt-2" value={draft.hero.eyebrow} onChange={(e) => update('hero', 'eyebrow', e.target.value)} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Title</label>
            <input className="input-lux mt-2" value={draft.hero.title} onChange={(e) => update('hero', 'title', e.target.value)} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Subtitle</label>
            <textarea rows={2} className="input-lux mt-2 resize-none" value={draft.hero.subtitle} onChange={(e) => update('hero', 'subtitle', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-subtle">Primary button</label>
              <input className="input-lux mt-2" value={draft.hero.primaryCta} onChange={(e) => update('hero', 'primaryCta', e.target.value)} />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-subtle">Secondary button</label>
              <input className="input-lux mt-2" value={draft.hero.secondaryCta} onChange={(e) => update('hero', 'secondaryCta', e.target.value)} />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mt-6 rounded-2xl border border-border bg-surface p-6">
        <h3 className="font-display text-xl tracking-tightest">About Section</h3>
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Eyebrow</label>
            <input className="input-lux mt-2" value={draft.about.eyebrow} onChange={(e) => update('about', 'eyebrow', e.target.value)} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Title</label>
            <input className="input-lux mt-2" value={draft.about.title} onChange={(e) => update('about', 'title', e.target.value)} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Paragraphs (one per line)</label>
            <textarea
              rows={5}
              className="input-lux mt-2 resize-none"
              value={draft.about.paragraphs.join('\n')}
              onChange={(e) => update('about', 'paragraphs', e.target.value.split('\n'))}
            />
          </div>
        </div>
      </section>

      {/* Wholesale */}
      <section className="mt-6 rounded-2xl border border-border bg-surface p-6">
        <h3 className="font-display text-xl tracking-tightest">Wholesale Section</h3>
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Eyebrow</label>
            <input className="input-lux mt-2" value={draft.wholesale.eyebrow} onChange={(e) => update('wholesale', 'eyebrow', e.target.value)} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Title</label>
            <input className="input-lux mt-2" value={draft.wholesale.title} onChange={(e) => update('wholesale', 'title', e.target.value)} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Subtitle</label>
            <textarea rows={2} className="input-lux mt-2 resize-none" value={draft.wholesale.subtitle} onChange={(e) => update('wholesale', 'subtitle', e.target.value)} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="mt-6 rounded-2xl border border-border bg-surface p-6">
        <h3 className="font-display text-xl tracking-tightest">Footer</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="text-xs uppercase tracking-wider text-subtle">Tagline</label>
            <input className="input-lux mt-2" value={draft.footer.tagline} onChange={(e) => update('footer', 'tagline', e.target.value)} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Address</label>
            <input className="input-lux mt-2" value={draft.footer.address} onChange={(e) => update('footer', 'address', e.target.value)} />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-subtle">Phone</label>
            <input className="input-lux mt-2" value={draft.footer.phone} onChange={(e) => update('footer', 'phone', e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs uppercase tracking-wider text-subtle">Email</label>
            <input className="input-lux mt-2" value={draft.footer.email} onChange={(e) => update('footer', 'email', e.target.value)} />
          </div>
        </div>
      </section>

      <div className="mt-6 flex items-center gap-3">
        <button onClick={save} disabled={saving} className="btn-primary disabled:opacity-50">
          {saving ? 'Saving...' : 'Save all changes'}
          <Save size={16} strokeWidth={1.5} />
        </button>
        <button onClick={() => setDraft(defaultContent)} className="btn-ghost">
          Reset to defaults
        </button>
        {saved && (
          <span className="flex items-center gap-1.5 text-sm text-green-500 animate-fade-in">
            <Check size={15} strokeWidth={2} />
            Saved
          </span>
        )}
      </div>
    </div>
  );
}
