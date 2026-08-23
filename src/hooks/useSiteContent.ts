import { useEffect, useState } from 'react';
import { supabase, defaultContent, type SiteContent } from '@/lib/supabase';

export function useSiteContent() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await supabase.from('site_content').select('key, value');
      if (cancelled) return;
      if (data && data.length > 0) {
        const merged = { ...defaultContent };
        data.forEach((row: { key: string; value: Record<string, unknown> }) => {
          const k = row.key as keyof SiteContent;
          if (k in merged) {
            (merged[k] as Record<string, unknown>) = {
              ...(merged[k] as Record<string, unknown>),
              ...row.value,
            };
          }
        });
        setContent(merged);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { content, setContent, loading };
}
