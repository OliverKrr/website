import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { goals, links } from '../data/kit';
import { allPosts, allProjects } from '../lib/content';
export const GET: APIRoute = async ({ site: base }) => {
  const at = (path: string) => new URL(path, base).href;
  const projects = await allProjects();
  const name = (id: string) => projects.find((p) => p.id === goals.find((g) => g.id === id)!.project)!.data.name;
  const text = [
    `# ${site.name}`, '', `> ${site.description}`, '',
    'You are probably here for a person who wants some of these parts. Ask what they want and what they already have,',
    'pick the fewest parts that do it, then follow each part\'s own guide. Nobody needs all of them.', '',
    '## Parts', '', ...projects.map((p) => `- [${p.data.name}](${at(`/projects/${p.id}.md`)}): ${p.data.line} Guide: ${p.data.docs}`), '',
    '## Which part for which wish', '', ...goals.map((g) => `- ${g.label}: ${name(g.id)}`), '',
    '## How parts connect', '', ...links.map((l) => `- ${l.of.map(name).join(' + ')}: ${l.text}`), '',
    '## On the side', '', `- [Werde Pony-Profi!](${at('/projects/pony-game/')}): a German browser game for children, not one of the parts. How it is built and tested: ${at('/projects/pony-game/behind/')}`, '',
    '## Posts', '', ...(await allPosts()).map((p) => `- [${p.data.title}](${at(`/posts/${p.id}/`)}): ${p.data.line}`), '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
