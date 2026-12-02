import { expect, test } from '@playwright/test';
import { photos, type PhotoId } from '../../src/data/images';
import { pages } from './helpers';

for (const { path, lang } of pages) {
  test.describe(`photos /${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test('every image has alt text, fixed dimensions and a footer credit', async ({ page }) => {
      const imgs = page.locator('main img');
      // Every registry photo is on the page (the photo strip shows them all).
      for (const id of Object.keys(photos)) await expect(page.locator(`main img[data-photo="${id}"]`).first()).toBeAttached();
      for (const img of await imgs.all()) {
        expect((await img.getAttribute('alt'))?.trim()).toBeTruthy();
        await expect(img).toHaveAttribute('width', /^\d+$/);
        await expect(img).toHaveAttribute('height', /^\d+$/);
        const id = (await img.getAttribute('data-photo')) as PhotoId;
        const p = photos[id];
        expect(p, `registry entry for ${id}`).toBeTruthy();
        const credit = page.locator(`body > footer [data-credit="${id}"]`);
        await expect(credit).toContainText(p.author);
        await expect(credit.locator(`a[href="${p.sourceUrl}"]`)).toHaveCount(1);
        await expect(credit.locator(`a[href="${p.licenceUrl}"]`)).toHaveText(p.licence);
      }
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
