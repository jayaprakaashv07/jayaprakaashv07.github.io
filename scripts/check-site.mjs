// Runs after every build. Every link and file inside the site must exist, and every project must have a page.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const pages = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
const exists = (p) => existsSync(join('dist', p.endsWith('/') ? `${p}index.html` : p));
const broken = new Set();
let checked = 0;

for (const page of pages) {
  const html = readFileSync(join('dist', page), 'utf8');
  const urls = [...html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"]*)"/g)].map((m) => m[1]);
  for (const [, set] of html.matchAll(/\ssrcset="([^"]*)"/g)) urls.push(...set.split(',').map((s) => s.trim().split(/\s+/)[0]));
  for (const url of urls) {
    const [path, hash] = url.replaceAll('&amp;', '&').split('#');
    const file = decodeURIComponent(path.split('?')[0]);
    checked++;
    if (!exists(file)) broken.add(`${page} links to ${url}, which does not exist`);
    else if (hash && !readFileSync(join('dist', file, file.endsWith('/') ? 'index.html' : ''), 'utf8').includes(`id="${hash}"`)) broken.add(`${page} links to ${url}, but there is no such section`);
  }
}
const library = readFileSync('dist/projects/index.html', 'utf8');
const projects = readdirSync('dist/projects', { withFileTypes: true }).filter((d) => d.isDirectory());
for (const { name } of projects) if (!library.includes(`href="/projects/${name}/"`)) broken.add(`${name} is missing from the library`);

if (broken.size) {
  console.log([...broken].map((b) => (process.env.GITHUB_ACTIONS ? `::error::${b}` : b)).join('\n'));
  process.exit(1);
}
console.log(`Checked ${pages.length} pages, ${projects.length} projects and ${checked} internal links. Everything is in place.`);
