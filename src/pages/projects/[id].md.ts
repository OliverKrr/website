// The same project page as plain Markdown, for assistants.
import type { APIRoute } from 'astro';
import { allProjects, ask } from '../../lib/content';
import type { Step } from '../../data/lap';
export async function getStaticPaths() {
  return (await allProjects()).map((project) => ({ params: { id: project.id }, props: { project } }));
}
export const GET: APIRoute = ({ props }) => {
  const d = props.project.data;
  const text = [
    `# ${d.name}`, '', `> ${d.line}`, '',
    `- Source: ${d.repo}`, `- Guide: ${d.docs}`, ...(d.store ? [`- Connect IQ Store: ${d.store}`] : []),
    `- Data flow: ${d.flow.map((s: Step) => s.label + (s.gives ? ` (${s.gives})` : '')).join(' → ')}`, ...(d.together ? ['', `## ${d.together.title}`, '', d.together.text, '', d.together.flow.map((s: Step) => s.label + (s.gives ? ` (${s.gives})` : '')).join(' → '), '', d.together.needs] : []), '', '## What it needs', '', ...d.needs.map((n: string) => `- ${n}`), '',
    ...d.screens.flatMap((s: { title: string; marks: { text: string }[] }) => [`## Screen: ${s.title}`, '', ...s.marks.map((m) => `- ${m.text}`), '']),
    ...(d.ranges ? [`## ${d.ranges.title}`, '', d.ranges.text, '', ...d.ranges.shots.map((s: { text: string }) => `- ${s.text}`), ''] : []),
    ...(d.keys.length ? ['## Buttons', '', ...d.keys.map((k: { key: string; does: string }) => `- ${k.key}: ${k.does}`), ''] : []),
    ...(d.settings.length ? ['## Settings', '', d.where, '', ...d.settings.map((s: { name: string; default: string; text: string }) => `- **${s.name}** (default: ${s.default}): ${s.text}`), ''] : []),
    props.project.body.replace(/!\[[^\]]*\]\([^)]*\)\n*/g, ''), '', '## Prompt for an assistant', '', ask(d), '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
