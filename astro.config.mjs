// @ts-check
import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  site: 'https://priyalunchbox.in',
  trailingSlash: 'always',
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/credits/') })],
  devToolbar: { enabled: false },
  // About 10 kB of styles, sent with the page so nothing holds up the first paint.
  build: { inlineStylesheets: 'always' },
  vite: {
    resolve: {
      alias: { '~': here('./src') },
    },
  },
});
