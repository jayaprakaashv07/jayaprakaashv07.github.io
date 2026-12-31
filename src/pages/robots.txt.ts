import type { APIRoute } from 'astro';

// Previews stay crawlable so that search engines can read the noindex tag on each page.
export const GET: APIRoute = ({ site }) => {
  const sitemap = import.meta.env.PUBLIC_INDEXABLE !== 'false' ? `\nSitemap: ${new URL('/sitemap.xml', site)}\n` : '\n';
  return new Response(`User-agent: *\nAllow: /${sitemap}`);
};
