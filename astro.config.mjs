// @ts-check
import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { PAGES } from './src/lib/pages.ts';

const pageAt = (url) => PAGES.find((p) => p.path === new URL(url).pathname);
const here = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  site: 'https://priyalunchbox.in',
  trailingSlash: 'always',
  integrations: [react(), sitemap({
    // Only pages meant for search results, each with the day its content last changed (src/lib/pages.ts).
    filter: (url) => pageAt(url)?.index !== false,
    serialize: (item) => ({ ...item, lastmod: pageAt(item.url)?.updated }),
    namespaces: { news: false, xhtml: false, image: false, video: false },
  })],
  devToolbar: { enabled: false },
  // About 10 kB of styles, sent with the page so nothing holds up the first paint.
  build: { inlineStylesheets: 'always' },
  vite: {
    resolve: {
      alias: { '~': here('./src') },
    },
  },
});
