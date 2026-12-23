// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `SITE_URL` is the origin only (no trailing slash), e.g. https://ddarwanarela.org.in
// `BASE_PATH` is "/" for a custom domain, or "/ddarwa-lig-website/" on GitHub Pages.
const site = process.env.SITE_URL || 'https://sharmaispinku.github.io';
const rawBase = process.env.BASE_PATH || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      // The search page and the 404 page are intentionally excluded from indexing.
      filter: (page) => !page.includes('/search/') && !page.endsWith('/404.html'),
    }),
  ],
});
