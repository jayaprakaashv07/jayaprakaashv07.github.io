import { defineConfig } from 'astro/config';

// The public address. Change it here if you move to another address or a custom domain.
const site = process.env.SITE_URL || 'https://jayaprakaashv07.github.io';

export default defineConfig({
  site,
  trailingSlash: 'always',
});
