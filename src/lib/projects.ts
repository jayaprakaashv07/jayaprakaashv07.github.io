import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export interface Shot { src: ImageMetadata; alt: string; caption: string }
export type Project = CollectionEntry<'projects'> & { images: Shot[] };

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/projects/*/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}',
  { eager: true },
);

/** "2-slack-message.png" becomes "Slack message". */
function captionFrom(path: string): string {
  const words = path.split('/').pop()!.replace(/\.\w+$/, '').replace(/^\d+[-_ ]+/, '').replace(/[-_ ]+/g, ' ').trim();
  return words ? words[0].toUpperCase() + words.slice(1) : 'Screenshot';
}

/** The pictures listed in index.md, or every picture in the project's folder when none are listed. */
function shots({ id, data }: CollectionEntry<'projects'>): Shot[] {
  if (data.images.length) return data.images;
  return Object.keys(files)
    .filter((path) => path.startsWith(`/projects/${id}/`))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .map((path) => ({ src: files[path].default, alt: `${data.title}: ${captionFrom(path)}`, caption: captionFrom(path) }));
}

export const newestFirst = (a: Project, b: Project) =>
  b.data.date.slice(0, 7).localeCompare(a.data.date.slice(0, 7)) ||
  (b.data.number ?? Infinity) - (a.data.number ?? Infinity) ||
  b.data.date.localeCompare(a.data.date) ||
  a.data.title.localeCompare(b.data.title);

/** All published projects: featured first (by order), then newest first. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all
    .map((p) => ({ ...p, images: shots(p) }))
    .sort(
      (a, b) =>
        Number(b.data.featured) - Number(a.data.featured) ||
        (a.data.featured ? a.data.order - b.data.order : 0) ||
        newestFirst(a, b),
    );
}

export function formatDate(date: string): string {
  const [year, month] = date.split('-').map(Number);
  return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

/** Every outside link of a project, in the order the buttons are shown. */
export function projectLinks({ data }: Pick<Project, 'data'>): { href: string; label: string; kind: 'play' | 'doc' | 'code' | 'open' }[] {
  const { github, demo, loom, code, docs } = data.links;
  return [
    ...loom.map((href, i) => ({ href, label: loom.length > 1 ? `Watch demo ${i + 1}` : 'Watch demo', kind: 'play' as const })),
    ...(demo ? [{ href: demo, label: 'Live site', kind: 'open' as const }] : []),
    ...(docs ? [{ href: docs, label: 'Docs', kind: 'doc' as const }] : []),
    ...(github ? [{ href: github, label: 'GitHub', kind: 'code' as const }] : []),
    ...(code ? [{ href: code, label: 'Run code', kind: 'code' as const }] : []),
  ];
}
