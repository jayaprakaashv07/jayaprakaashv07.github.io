// Prints the /resume page to public/resume/Jayaprakaash-V-Resume.pdf.
// Run "npm run resume" after changing src/data/profile.ts or a featured project.
// Needs Google Chrome or Chromium. Set CHROME_PATH if it is not found.
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';

const port = 4399;
const out = resolve('public/resume/Jayaprakaash-V-Resume.pdf');
const chrome = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome was not found. Set CHROME_PATH to its location.');

// The PDF links back to the address set in astro.config.mjs.
const astro = resolve('node_modules/astro/bin/astro.mjs');
const built = spawnSync(process.execPath, [astro, 'build'], { stdio: 'inherit' });
if (built.status !== 0) process.exit(built.status ?? 1);

mkdirSync(resolve('public/resume'), { recursive: true });
const profileDir = mkdtempSync(join(tmpdir(), 'resume-'));
// A small local server for the built site, so that Chrome can load the page.
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const file = join(resolve('dist'), extname(path) ? path : join(path, 'index.html'));
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
});
await new Promise((r) => server.listen(port, '127.0.0.1', r));
try {
  const url = `http://127.0.0.1:${port}/resume`;
  const args = ['--headless=new', '--disable-gpu', `--user-data-dir=${profileDir}`, '--no-pdf-header-footer', '--virtual-time-budget=3000', `--print-to-pdf=${out}`, url];
  if (process.getuid?.() === 0) args.unshift('--no-sandbox');
  const code = await new Promise((r) => spawn(chrome, args, { stdio: 'ignore', timeout: 60000 }).on('close', r));
  if (!existsSync(out) || code !== 0) throw new Error('Chrome could not write the PDF.');
  console.log(`Saved ${out}`);
} finally {
  server.close();
  server.closeAllConnections();
  rmSync(profileDir, { recursive: true, force: true, maxRetries: 3 });
}
