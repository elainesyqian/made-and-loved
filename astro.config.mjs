import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://made-and-loved.vercel.app',
  integrations: [sitemap()],
});
