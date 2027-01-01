// The same project page as plain Markdown, for assistants.
import type { APIRoute } from 'astro';
import { allProjects, ask } from '../../lib/content';
export async function getStaticPaths() {
  return (await allProjects()).map((project) => ({ params: { id: project.id }, props: { project } }));
}
export const GET: APIRoute = ({ props }) => {
  const d = props.project.data;
  const text = [
    `# ${d.name}`, '', `> ${d.line}`, '',
    `- Source: ${d.repo}`, `- Guide: ${d.docs}`, ...(d.store ? [`- Connect IQ Store: ${d.store}`] : []),
    `- Data flow: ${d.flow.join(' → ')}`, '', '## What it needs', '', ...d.needs.map((n: string) => `- ${n}`), '',
    props.project.body.replace(/!\[[^\]]*\]\([^)]*\)\n*/g, ''), '', '## Prompt for an assistant', '', ask(d), '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
