import { expect, test } from '@playwright/test';
import { milestones } from '../../src/config';
import { formatEventDate } from '../../src/lib/dates';
import { pages } from './helpers';

const SITE = 'https://tahana-tarbutit-hadasha.github.io/';
const absolute = { he: SITE, en: `${SITE}en/` };
const locale = { he: 'he_IL', en: 'en_US' };
const title = { he: 'התחנה התרבותית החדשה', en: 'The New Cultural Station' };

for (const { path, lang } of pages) {
  test.describe(`SEO /${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    const meta = (page: import('@playwright/test').Page, key: string) =>
      page.locator(`meta[property="${key}"], meta[name="${key}"]`);

    test('the page title is the project name', async ({ page }) => {
      await expect(page).toHaveTitle(title[lang]);
    });

    test('the favicon is an SVG that is served', async ({ page, request }) => {
      const icon = page.locator('link[rel="icon"]');
      await expect(icon).toHaveCount(1);
      await expect(icon).toHaveAttribute('type', 'image/svg+xml');
      const res = await request.get(new URL((await icon.getAttribute('href'))!, page.url()).pathname);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('image/svg+xml');
    });

    test('FR-8: exactly one canonical with the absolute URL', async ({ page }) => {
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute('href', absolute[lang]);
    });

    test('FR-14: Open Graph and Twitter tags', async ({ page }) => {
      const other = lang === 'he' ? 'en' : 'he';
      for (const key of ['og:title', 'og:description', 'og:image:alt']) {
        await expect(meta(page, key), key).toHaveAttribute('content', /\S/);
      }
      await expect(meta(page, 'og:title')).toHaveAttribute('content', await page.title());
      await expect(meta(page, 'og:type')).toHaveAttribute('content', 'website');
      await expect(meta(page, 'og:url')).toHaveAttribute('content', absolute[lang]);
      await expect(meta(page, 'og:image')).toHaveAttribute('content', `${SITE}og/${lang}.jpg`);
      await expect(meta(page, 'og:image:width')).toHaveAttribute('content', '1200');
      await expect(meta(page, 'og:image:height')).toHaveAttribute('content', '630');
      await expect(meta(page, 'og:locale')).toHaveAttribute('content', locale[lang]);
      await expect(meta(page, 'og:locale:alternate')).toHaveAttribute('content', locale[other]);
      await expect(meta(page, 'twitter:card')).toHaveAttribute('content', 'summary_large_image');
    });

    test('FR-14: the og:image is served as a JPEG', async ({ page, request }) => {
      const url = new URL((await meta(page, 'og:image').getAttribute('content'))!);
      const res = await request.get(url.pathname);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toBe('image/jpeg');
    });

    test('FR-14: the description includes the meeting date', async ({ page }) => {
      const date = formatEventDate(milestones.publicMeeting, lang, 'when');
      await expect(meta(page, 'description')).toHaveAttribute('content', new RegExp(date));
      await expect(meta(page, 'og:description')).toHaveAttribute(
        'content',
        (await meta(page, 'description').getAttribute('content'))!,
      );
    });
  });
}

test.describe('crawling', () => {
  test('the sitemap lists both pages as absolute URLs, without the OG templates', async ({ request }) => {
    const index = await (await request.get('sitemap-index.xml')).text();
    const loc = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(loc).toEqual([`${SITE}sitemap-0.xml`]);
    const sitemap = await (await request.get('sitemap-0.xml')).text();
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
    expect(urls).toEqual([absolute.he, absolute.en].sort());
  });

  test('robots.txt points at the sitemap', async ({ request }) => {
    const res = await request.get('robots.txt');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain(`Sitemap: ${SITE}sitemap-index.xml`);
    expect(body).toMatch(/User-agent: \*/);
  });

  for (const lang of ['he', 'en']) {
    test(`the OG template /og/${lang}/ is not indexed`, async ({ page }) => {
      await page.goto(`og/${lang}/`);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    });
  }
});
