import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { allPosts } from '../lib/content';
export const GET: APIRoute = async (ctx) =>
  rss({
    title: site.name, description: site.description, site: ctx.site!,
    items: (await allPosts()).map((p) => ({ title: p.data.title, description: p.data.line, pubDate: p.data.date, link: `/posts/${p.id}/` })),
  });
