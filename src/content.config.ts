import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const step = z.object({ pic: z.string(), label: z.string(), gives: z.string().optional(), text: z.string().optional(), href: z.url().optional() });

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
      shape: z.enum(['watch', 'page', 'terminal', 'picture']),
      pic: z.string(), // its picture in lists, see Pic.astro
      shots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      flow: z.array(step),
      // A section of its own for the one project this one is made to work with.
      together: z.object({ id: z.string(), title: z.string(), text: z.string(), flow: z.array(step), needs: z.string() }).optional(),
      // A screen with numbered points; x and y in percent of the picture.
      screens: z.array(z.object({ title: z.string(), src: image(), alt: z.string(), marks: z.array(z.object({ x: z.number(), y: z.number(), text: z.string() })) })).default([]),
      keys: z.array(z.object({ key: z.string(), does: z.string() })).default([]),
      where: z.string().optional(), // where the settings are
      settings: z.array(z.object({ name: z.string(), default: z.string(), text: z.string(), figure: z.enum(['hill', 'zones', 'phases', 'temperature', 'dim', 'record', 'morning', 'keep']).optional() })).default([]),
      gallery: z.array(z.object({ src: image(), alt: z.string(), text: z.string() })).default([]),
      // The same screen over different spans of time, side by side.
      ranges: z.object({ title: z.string(), text: z.string(), shots: z.array(z.object({ src: image(), alt: z.string(), text: z.string() })) }).optional(),
      needs: z.array(z.string()),
      prompt: z.string(),
      goesWith: z.array(z.object({ id: z.string(), why: z.string() })).default([]),
    }),
});

const posts = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/posts' }),
  schema: z.object({ title: z.string(), line: z.string(), date: z.coerce.date(), draft: z.boolean().default(false), pics: z.array(z.string()),
    // The projects it is about, and the part of each project's page it belongs to.
    about: z.partialRecord(z.string(), z.enum(['flow', 'screen', 'settings', 'text'])).default({}) }),
});

export const collections = { projects, posts };
