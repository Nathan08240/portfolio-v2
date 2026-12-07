// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Remplacer par l'adresse définitive du site (sert au sitemap et aux balises de partage)
const SITE_URL = process.env.SITE_URL ?? 'https://nathan.example.com';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
