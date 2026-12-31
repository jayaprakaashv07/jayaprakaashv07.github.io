// Optional: "npm run links" opens every outside link used by a project and reports the ones that fail.
import { readFileSync, readdirSync } from 'node:fs';

const files = readdirSync('projects', { recursive: true }).filter((f) => f.endsWith('index.md'));
const links = new Map();
for (const f of files) for (const [url] of readFileSync(`projects/${f}`, 'utf8').matchAll(/https?:\/\/[^\s)"'\]]+/g)) links.set(url, f);
let failed = 0;
await Promise.all(
  [...links].map(async ([url, file]) => {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (r.ok) return;
      throw new Error(`answered ${r.status}`);
    } catch (e) {
      failed++;
      console.log(`${file}: ${url} ${e.message}`);
    }
  }),
);
console.log(`${links.size - failed} of ${links.size} links opened.`);
process.exitCode = failed ? 1 : 0;
