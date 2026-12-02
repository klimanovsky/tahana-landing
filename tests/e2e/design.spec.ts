import { expect, test } from '@playwright/test';
import { pages } from './helpers';

const FAMILY = 'Noto Sans Hebrew Variable';
const ACCENT = 'rgb(200, 50, 38)'; // #C83226, brick (SPEC §3)

for (const { path, lang } of pages) {
  test.describe(`design /${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test('text and headings use the self-hosted web font', async ({ page }) => {
      for (const sel of ['body', '#hero h1 + p', '#petition h2']) {
        const family = await page.locator(sel).first().evaluate((el) => getComputedStyle(el).fontFamily);
        expect(family, sel).toContain(FAMILY);
      }
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate((f) => document.fonts.check(`900 16px "${f}"`), FAMILY)).toBe(true);
    });

    test('headings use the extra-condensed black cut', async ({ page }) => {
      const style = await page.locator('#hero h1 + p').evaluate((el) => {
        const cs = getComputedStyle(el);
        return { weight: cs.fontWeight, stretch: cs.fontStretch };
      });
      expect(style).toEqual({ weight: '900', stretch: '62.5%' });
    });

    test('the font for this language is preloaded once, from this origin', async ({ page }) => {
      const preload = page.locator('link[rel="preload"][as="font"]');
      await expect(preload).toHaveCount(1);
      await expect(preload).toHaveAttribute('type', 'font/woff2');
      await expect(preload).toHaveAttribute('crossorigin', /.*/);
      const href = await preload.getAttribute('href');
      expect(href).toContain(lang === 'he' ? 'hebrew' : 'latin');
      await page.evaluate(() => document.fonts.ready);
      const fetched = await page.evaluate(
        (h) => performance.getEntriesByType('resource').filter((r) => r.name.endsWith(h!)).length,
        href,
      );
      expect(fetched).toBe(1);
      const fonts = await page.evaluate(() =>
        performance.getEntriesByType('resource').filter((r) => r.name.includes('.woff2')).map((r) => new URL(r.name).origin),
      );
      for (const origin of fonts) expect(origin).toBe(new URL(page.url()).origin);
    });

    test('Sign buttons use the brick accent with a white label', async ({ page }) => {
      for (const a of await page.locator('a[data-sign]').all()) {
        const c = await a.evaluate((el) => ({ bg: getComputedStyle(el).backgroundColor, fg: getComputedStyle(el).color }));
        expect(c).toEqual({ bg: ACCENT, fg: 'rgb(255, 255, 255)' });
      }
    });

    test('the page background is light stone', async ({ page }) => {
      const bg = await page.locator('html').evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(bg).toBe('rgb(250, 248, 243)'); // #FAF8F3
    });

    test('"16,000" is set in the accent colour, with no hand-drawn marks', async ({ page }) => {
      const figure = page.locator('#petition [data-figure]');
      await expect(figure).toHaveText('16,000');
      expect(await figure.evaluate((el) => getComputedStyle(el).color)).toBe(ACCENT);
      await expect(page.locator('[data-mark]')).toHaveCount(0);
    });

    test('upcoming timeline entries have accent markers, past ones ink', async ({ page }) => {
      const colors = await page
        .locator('#timeline li > span[aria-hidden]')
        .evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundColor));
      expect(colors.slice(-3)).toEqual([ACCENT, ACCENT, ACCENT]);
      expect(colors[0]).toBe('rgb(16, 16, 16)');
    });
  });
}
