import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cluster: z.enum(['scroll', 'ai-infrastructure']),
    tags: z.array(z.string()).default([]),
    related: z.array(z.string()).optional(), // slugs for the "Read next" block (internal linking 2026-11-30)
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    cta: z.enum(['scroll', 'operator']).default('scroll'),
    // Article redesign (Laura approved 2026-11-11)
    heroImage: z.string(),            // site path, 1600x900 WebP, e.g. /blog/<slug>/hero.webp
    heroAlt: z.string(),
    ogImage: z.string().optional(),    // visual-breakdown thumbnail (og:image, twitter:image, list cards), 1600x900 JPEG (Laura approved 2026-12-03)
    ogImageAlt: z.string().optional(), // what the thumbnail shows
    kicker: z.string().optional(),    // hero eyebrow, e.g. "Patterns"
    titleEm: z.string().optional(),   // part of the title drawn in gold
    hook: z.string(),                 // one italic line under the byline
    forWho: z.string(),               // "who this is for" line
    answer: z.array(z.string()).min(1), // "The short answer" card paragraphs
    // Laura's YouTube video (2026-12-04): embed after the short-answer card + VideoObject JSON-LD.
    // Only `id` is needed when the video is in src/data/videos.json; any field here overrides the registry.
    video: z.object({
      id: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
      lead: z.string().optional(),          // one line in her voice above the player
      title: z.string().optional(),
      description: z.string().optional(),
      uploadDate: z.string().optional(),    // ISO 8601
      duration: z.string().optional(),      // ISO 8601, e.g. PT9M43S
      thumbnailUrl: z.string().optional(),
      chapters: z.array(z.object({ t: z.number().int().min(0), name: z.string() })).optional(),
    }).optional(),
  }),
});

export const collections = { blog };
