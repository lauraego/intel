import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('blog');
  return rss({
    title: 'Intel — Viral Growth Media',
    description: 'Field notes on AI business infrastructure and the scroll.',
    site: context.site,
    // astro.config.mjs sets trailingSlash: 'never' and build.format: 'file', so
    // /blog/<slug>/ is a 404 on the host. @astrojs/rss adds a slash by default.
    trailingSlash: false,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id.replace(/\.md$/, '')}`,
    })),
  });
}
