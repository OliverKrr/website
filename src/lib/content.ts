import { getCollection } from 'astro:content';
export const allProjects = async () => (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
export const allPosts = async () =>
  (await getCollection('posts', (p) => !(p.data.draft && process.env.SITE_URL))).sort((a, b) => Number(a.data.draft) - Number(b.data.draft) || b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
// A draft is in the preview only, marked as one.
export const when = (p: { date: Date; draft: boolean }) => (p.draft ? 'Draft, not public' : day(p.date));
export const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// The prompt a visitor hands to an assistant of their own.
export const ask = (p: { docs: string; prompt: string }) => `Read ${p.docs}\nand ${p.prompt}`;
// The Markdown the frontmatter texts may use: **bold** and [links](https://…).
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);
export const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((https:[^)"]+)\)/g, '<a href="$2">$1</a>');
