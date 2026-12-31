import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories, difficulties, statuses, type Difficulty, type Status } from './data/taxonomy';

const oneOf = (keys: string[]) =>
  z.enum(keys as [string, ...string[]], { error: `must be one of: ${keys.join(', ')}` });

// A field left blank in the template counts as "not given".
const blank = (v: unknown) => (v === '' || v === null ? undefined : v);
const text = z.string({ error: 'is missing or is not text' }).trim().min(1, 'is empty');
const optionalText = z.preprocess(blank, z.string().trim().optional());
const link = z.preprocess(blank, z.url({ error: 'must be a full link that starts with https://' }).optional());
const list = <T extends z.ZodType>(item: T) => z.preprocess((v) => blank(v) ?? [], z.array(item));

const projects = defineCollection({
  // Every folder in /projects with an index.md is a project. Names starting with "_" are ignored.
  loader: glob({ pattern: '[^_]*/index.md', base: './projects' }),
  schema: ({ image }) =>
    // "strict" rejects unknown fields, so a misspelt field name stops the build.
    z.strictObject({
      title: text,
      summary: text.max(200, 'must be 200 characters or fewer'),
      category: oneOf(Object.keys(categories)),
      difficulty: oneOf(Object.keys(difficulties)).transform((v) => v as Difficulty),
      tech: z.array(text, { error: 'needs at least one tool' }).min(1, 'needs at least one tool'),
      // YYYY-MM or YYYY-MM-DD, with or without quotes.
      date: z.preprocess(
        (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
        z.string({ error: 'is missing' }).regex(/^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/, 'must look like 2027-01 or 2027-01-15'),
      ),
      status: oneOf(Object.keys(statuses)).transform((v) => v as Status),
      statusNote: optionalText,
      number: z.preprocess(blank, z.number().int().optional()),
      draft: z.boolean({ error: 'must be true or false' }).default(false),
      featured: z.boolean({ error: 'must be true or false' }).default(false),
      order: z.preprocess((v) => blank(v) ?? 99, z.number()),
      problem: text,
      solution: text,
      flow: list(z.strictObject({ app: text, does: text })),
      highlights: list(text),
      limits: list(text),
      contribution: optionalText,
      // Use "flow" when the first screenshot is hard to read at card size.
      cover: z.enum(['image', 'flow']).default('image'),
      // Optional. Without it, every picture in the folder is shown with a caption made from its file name.
      images: list(z.strictObject({ src: image(), alt: text, caption: text })),
      links: z.preprocess(
        (v) => blank(v) ?? {},
        z.strictObject({
          github: link,
          demo: link,
          // One link or a list of links.
          loom: z.preprocess((v) => (typeof v === 'string' && v ? [v] : (blank(v) ?? [])), z.array(z.url({ error: 'must be a full link that starts with https://' }))),
          code: link,
          docs: link,
        }),
      ),
    }),
});

export const collections = { projects };
