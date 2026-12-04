// Laura's YouTube videos on intel articles (2026-12-04). Frontmatter `video` merged over src/data/videos.json.
import registry from '../data/videos.json';

export type Chapter = { t: number; name: string };
export type Video = {
  id: string; title: string; description: string; uploadDate: string; duration: string;
  thumbnailUrl: string; lead?: string; chapters: Chapter[];
};

export function resolveVideo(fm: Record<string, any> | undefined): Video | null {
  if (!fm?.id) return null;
  const base = (registry as Record<string, any>)[fm.id] ?? {};
  const own = Object.fromEntries(Object.entries(fm).filter(([, x]) => x !== undefined && x !== null));
  const v = { chapters: [], ...base, ...own } as Video;
  for (const k of ['title', 'description', 'uploadDate', 'duration', 'thumbnailUrl'] as const) {
    if (!v[k]) throw new Error(`video ${fm.id}: missing ${k} (add it to src/data/videos.json or the frontmatter)`);
  }
  return v;
}

function secs(iso: string): number {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso) || [];
  return (+(m[1] || 0)) * 3600 + (+(m[2] || 0)) * 60 + (+(m[3] || 0));
}

export function videoLd(v: Video, pageUrl: string) {
  const watch = `https://www.youtube.com/watch?v=${v.id}`;
  const total = secs(v.duration);
  const ch = [...v.chapters].sort((a, b) => a.t - b.t);
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.description,
    thumbnailUrl: [v.thumbnailUrl],
    uploadDate: v.uploadDate,
    duration: v.duration,
    embedUrl: `https://www.youtube.com/embed/${v.id}`,
    url: watch,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebPage', '@id': pageUrl },
    author: { '@type': 'Person', name: 'Laura Egocheaga', url: 'https://viralgrowthmedia.ai' },
    publisher: { '@type': 'Organization', name: 'Viral Growth Media', url: 'https://viralgrowthmedia.ai' },
    ...(ch.length ? {
      hasPart: ch.map((c, i) => ({
        '@type': 'Clip',
        name: c.name,
        startOffset: c.t,
        endOffset: i + 1 < ch.length ? ch[i + 1].t : total,
        url: `${watch}&t=${c.t}s`,
      })),
    } : {}),
  };
}
