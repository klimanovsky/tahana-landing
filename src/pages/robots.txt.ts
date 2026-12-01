import type { APIRoute } from 'astro';
import { absoluteUrl } from '../lib/seo';

// Served at the domain root (organisation site, no base), so crawlers read it:
// edits here affect crawling. Under a base path it would be ignored.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(site!, import.meta.env.BASE_URL, 'sitemap-index.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
