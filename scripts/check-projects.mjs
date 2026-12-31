// Checks the projects folder before every build and explains mistakes in plain words.
// Field values are then checked again by src/content.config.ts.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const root = 'projects';
const errors = [];
const warnings = [];
const add = (list, file, message) => list.push({ file, message });

const secrets = /\b(sk-[\w-]{20,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|AIza[\w-]{30,}|xox[abpr]-[\w-]{10,}|AKIA[A-Z0-9]{16})\b|-----BEGIN [A-Z ]*PRIVATE KEY|hooks\.slack\.com\/services\/\S+/;
const email = /[\w.+-]+@(?!example\.)[\w-]+\.[a-z]{2,}/i;
const phone = /(?<![\w/.-])(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?![\w/-])/;
const picture = /\.(png|jpe?g|webp)$/i;

for (const name of readdirSync(root)) {
  const path = join(root, name);
  if (name.startsWith('_') || name.startsWith('.') || name === 'README.md') continue;
  if (!statSync(path).isDirectory()) {
    add(errors, path, `This file is outside a project folder. Move it to projects/your-project-name/${/\.md$/i.test(name) ? 'index.md' : name}`);
    continue;
  }
  const file = join(path, 'index.md');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) add(errors, path, 'Folder names may only use small letters, numbers and single hyphens, for example invoice-parser');
  if (!existsSync(file)) {
    const found = readdirSync(path, { recursive: true }).find((f) => /index\.md/i.test(f));
    add(errors, path, `This folder has no index.md. The project file must have exactly that name.${found ? ` This file is in the wrong place or has the wrong name: ${join(path, found)}. Open it on GitHub, click the pencil, and change the name box so the full path reads ${file}` : ''}`);
    continue;
  }
  const source = readFileSync(file, 'utf8');
  const front = source.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!front) {
    add(errors, file, 'The file must start with a line of three hyphens (---), then the fields, then another line of three hyphens.');
    continue;
  }
  let data;
  try {
    data = parse(front[1]) ?? {};
  } catch (e) {
    add(errors, file, `Line ${(e.linePos?.[0].line ?? 0) + 1} cannot be read. If the text contains a colon or a # sign, put the whole text in "double quotes". Every field also needs a space after its colon, for example difficulty: beginner. Details: ${e.message.split(/ at line|\n/)[0]}`);
    continue;
  }
  if (Array.isArray(data.images)) {
    for (const { src } of data.images.filter((i) => i?.src)) {
      if (!existsSync(join(path, src))) add(errors, file, `The picture ${src} is not in the folder. Check the spelling, including capital letters.`);
    }
  }
  if (secrets.test(source)) add(errors, file, 'This looks like it contains a secret key or token. Remove it, then cancel that key where you created it.');
  if (email.test(source)) add(warnings, file, 'An email address appears here. Make sure it is meant to be public.');
  if (phone.test(source.replace(/https?:\/\/\S+/g, ''))) add(warnings, file, 'This looks like it contains a phone number. Make sure it is meant to be public.');
  for (const f of readdirSync(path)) {
    if (f === 'index.md' || f.startsWith('.')) continue;
    if (!picture.test(f)) add(warnings, join(path, f), 'Only png, jpg and webp pictures are shown. This file is ignored.');
    else if (statSync(join(path, f)).size > 5e6) add(warnings, join(path, f), 'This picture is larger than 5 MB. A smaller one keeps the repository quick.');
  }
}

const github = process.env.GITHUB_ACTIONS === 'true';
const show = (kind, { file, message }) =>
  console.log(github ? `::${kind} file=${file}::${message.replace(/\r?\n/g, ' ')}` : `${kind.toUpperCase()}  ${file}\n       ${message}`);
warnings.forEach((w) => show('warning', w));
errors.forEach((e) => show('error', e));
if (errors.length) {
  console.log(`\n${errors.length} problem(s) found. The website was not changed.`);
  process.exit(1);
}
console.log('Project folders look right.');
