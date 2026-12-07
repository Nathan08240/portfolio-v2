// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Adresse du site (sitemap, balises de partage). Surchargeable par la variable SITE_URL.
const SITE_URL = process.env.SITE_URL || 'https://nbrcs.pro';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
