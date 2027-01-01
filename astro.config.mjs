import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.redacassociates.com.au',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
