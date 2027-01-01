// Checks the built site in dist/: internal links lead somewhere, nothing private slipped in.
// With --external it also asks every other site linked, eight at a time.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const files = readdirSync('dist', { recursive: true }).map(String).filter((f) => /\.(html|md|txt|xml)$/.test(f));
const PRIVATE = /\.ts\.net|\b(?:192\.168|10\.\d+|100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7]))\.\d+\.\d+|\/Users\/|\/home\/\w+/i;
const bad = [], external = new Set();
for (const f of files) {
  const text = readFileSync(join('dist', f), 'utf8');
  const leak = text.match(PRIVATE);
  if (leak) bad.push(`${f}: looks private: ${leak[0]}`);
  for (const [, url] of text.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^https?:/.test(url)) { if (!url.includes('localhost')) external.add(url); continue; }
    if (!url.startsWith('/')) continue;
    const p = join('dist', decodeURI(url.split(/[?#]/)[0]));
    if (!existsSync(p) || (statSync(p).isDirectory() && !existsSync(join(p, 'index.html')))) bad.push(`${f}: no such page: ${url}`);
  }
  for (const [u] of text.matchAll(/https:\/\/raw\.githubusercontent\.com\/[\w./-]+\.md/g)) external.add(u);
}
if (process.argv.includes('--external')) {
  const todo = [...external];
  await Promise.all(Array.from({ length: 8 }, async () => {
    while (todo.length) {
      const u = todo.pop();
      const code = await fetch(u, { signal: AbortSignal.timeout(15000) }).then((r) => r.status, (e) => e.name);
      if (code !== 200) console.log(`look at ${u}: ${code}`);
    }
  }));
}
bad.forEach((b) => console.error(b));
console.log(`${files.length} files, ${external.size} external links, ${bad.length} problems`);
process.exit(bad.length ? 1 : 0);
