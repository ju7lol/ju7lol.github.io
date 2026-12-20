// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { hasSiteUrl, siteUrl } from './src/data/site.ts';

// https://astro.build/config
export default defineConfig({
  // Canonical URLs, Open Graph URLs and the sitemap are only produced once a real domain is set in src/data/site.ts.
  site: hasSiteUrl ? siteUrl : undefined,
  integrations: hasSiteUrl ? [sitemap()] : [],
});
