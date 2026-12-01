import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/seo';

// On a GitHub Pages project site this file is not at the domain root, so
// crawlers will not read it; the sitemap is also submitted in Search Console.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(site!, import.meta.env.BASE_URL, 'sitemap-index.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
