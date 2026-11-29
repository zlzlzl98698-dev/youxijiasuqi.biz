import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://youxijiasuqi.biz',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/search/'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date('2026-11-29'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
