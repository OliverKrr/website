import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      line: z.string(),
      kind: z.enum(['watch', 'server', 'tool']),
      order: z.number(),
      repo: z.url(),
      docs: z.url(),
      store: z.url().optional(),
      language: z.string(),
      shape: z.enum(['watch', 'page', 'terminal', 'none']),
      shots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      flow: z.array(z.string()),
      needs: z.array(z.string()),
      prompt: z.string(),
      goesWith: z.array(z.object({ id: z.string(), why: z.string() })).default([]),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/posts' }),
  schema: z.object({ title: z.string(), line: z.string(), date: z.coerce.date() }),
});

export const collections = { projects, posts };
