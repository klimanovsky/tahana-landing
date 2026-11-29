// @ts-check
import { defineConfig } from 'astro/config';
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
  vite: { plugins: [tailwindcss()] },
});
