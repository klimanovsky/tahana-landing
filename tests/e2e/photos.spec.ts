import { expect, test } from '@playwright/test';
import { HERO, photos, type PhotoId } from '../../src/data/images';
import { pages } from './helpers';

for (const { path, lang } of pages) {
  test.describe(`photos /${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test('every image has alt text and fixed dimensions; own photos carry no footer credit', async ({ page }) => {
      const imgs = page.locator('main img');
      // Every registry photo is on the page: the hero plus the photo strip.
      for (const id of Object.keys(photos)) await expect(page.locator(`main img[data-photo="${id}"]`).first()).toBeAttached();
      for (const img of await imgs.all()) {
        expect((await img.getAttribute('alt'))?.trim()).toBeTruthy();
        await expect(img).toHaveAttribute('width', /^\d+$/);
        await expect(img).toHaveAttribute('height', /^\d+$/);
        const id = (await img.getAttribute('data-photo')) as PhotoId;
        expect(photos[id], `registry entry for ${id}`).toBeTruthy();
      }
      await expect(page.locator('body > footer [data-credit]')).toHaveCount(0);
    });

    test('the hero shows the hero photo', async ({ page }) => {
      await expect(page.locator('#hero img')).toHaveAttribute('data-photo', HERO);
    });

    test('the hero image loads eagerly with high priority; the others lazily', async ({ page }) => {
      const hero = page.locator('#hero img');
      await expect(hero).toHaveAttribute('fetchpriority', 'high');
      await expect(hero).not.toHaveAttribute('loading', 'lazy');
      for (const img of await page.locator('main img').all()) {
        if ((await img.getAttribute('data-photo')) === (await hero.getAttribute('data-photo'))) continue;
        await expect(img).toHaveAttribute('loading', 'lazy');
      }
    });

    test('the hero image response is AVIF or WebP and ≤ 200 KB', async ({ page }, info) => {
      test.skip(info.project.name !== 'mobile' && info.project.name !== 'desktop', 'mobile and desktop');
      const hero = page.locator('#hero img');
      await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
      const src = await hero.evaluate((img: HTMLImageElement) => img.currentSrc);
      expect(src).toMatch(/\.(avif|webp)$/);
      const res = await page.request.get(src);
      expect(res.ok()).toBe(true);
      expect((await res.body()).length).toBeLessThanOrEqual(200 * 1024);
    });
  });
}
