import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { expectNoHorizontalOverflow, pages } from './helpers';

const SITE = 'https://klimanovsky.github.io/tahana-landing/';
const absolute = { he: SITE, en: `${SITE}en/` };

for (const { path, lang, dir } of pages) {
  test.describe(`/${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
    });

    test('has the right lang and dir', async ({ page }) => {
      const html = page.locator('html');
      await expect(html).toHaveAttribute('lang', lang);
      await expect(html).toHaveAttribute('dir', dir);
    });

    test('has a title, a description and exactly one h1', async ({ page }) => {
      await expect(page).toHaveTitle(/\S/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
      await expect(page.locator('h1')).toHaveCount(1);
    });

    test('links to both languages with hreflang, x-default is Hebrew', async ({ page }) => {
      const href = (hreflang: string) =>
        page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`);
      await expect(href('he')).toHaveAttribute('href', absolute.he);
      await expect(href('en')).toHaveAttribute('href', absolute.en);
      await expect(href('x-default')).toHaveAttribute('href', absolute.he);
    });

    for (const width of [360, 375]) {
      test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 640 });
        await expectNoHorizontalOverflow(page);
      });
    }

    test('has no axe violations', async ({ page, javaScriptEnabled }) => {
      test.skip(!javaScriptEnabled, 'axe runs as an injected script');
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    });
  });
}
