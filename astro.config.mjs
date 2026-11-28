// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The live address. Canonical URLs (and a sitemap later) use it. Change it if a custom domain is added.
  site: 'https://mypersonallibrary.vercel.app',

  trailingSlash: 'always',
  integrations: [sitemap()]
});