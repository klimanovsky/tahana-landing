// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site. For a custom domain, change `site` and drop `base`.
export default defineConfig({
  site: 'https://klimanovsky.github.io',
  base: '/tahana-landing',
  trailingSlash: 'always',
  i18n: {
    locales: ['he', 'en'],
    defaultLocale: 'he',
    routing: { prefixDefaultLocale: false, redirectToDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'he', locales: { he: 'he', en: 'en' } },
      // The OG card templates are screenshot sources, not pages (scripts/og-images.mjs).
      filter: (page) => !new URL(page).pathname.includes('/og/'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
