import { getCollection } from 'astro:content';
export const allProjects = async () => (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
export const allPosts = async () =>
  (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
export const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// The prompt a visitor hands to an assistant of their own.
export const ask = (p: { docs: string; prompt: string }) => `Read ${p.docs}\nand ${p.prompt}`;
// The one piece of Markdown the frontmatter texts use: **bold**.
const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!);
export const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
