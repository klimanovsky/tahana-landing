import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { stripIds as ids } from '../../src/data/images';
import { languages } from '../../src/i18n';
import { expectNoHorizontalOverflow, pages } from './helpers';

const TILES = '#photos [data-photo-link]';
const DIALOG = '#photos dialog';
const order = (page: Page) => page.locator(TILES).evaluateAll((els) => els.map((e) => e.getAttribute('data-photo-link')));
const pad = (n: number) => String(n).padStart(2, '0');

for (const { path, lang } of pages) {
  const t = languages[lang].dict;

  test.describe(`photos block /${path === './' ? '' : path} (${lang})`, () => {
    test('FR-17: every strip photo is an uncaptioned tile of one height in its own proportions, in one snap track', async ({ page }) => {
      await page.goto(path);
      await expect(page.locator(TILES)).toHaveCount(ids.length);
      const heights = new Set<number>();
      for (const id of ids) {
        const tile = page.locator(`#photos li:has([data-photo-link="${id}"])`);
        const img = tile.locator('img');
        await expect(img).toHaveAttribute('alt', t.photos[id]);
        await expect(tile).toHaveText('');
        // Uncropped: the tile has the photo's own aspect ratio (4:3 or 3:4).
        const box = (await tile.locator('[data-photo-link]').boundingBox())!;
        const ratio = Number(await img.getAttribute('width')) / Number(await img.getAttribute('height'));
        expect(Math.abs(box.width / box.height - ratio), id).toBeLessThan(0.02);
        heights.add(Math.round(box.height));
      }
      expect(heights.size, 'one height band').toBe(1);
      const track = page.locator('#photos ul');
      expect(await track.evaluate((e) => getComputedStyle(e).scrollSnapType)).toBe('x mandatory');
      await expect(track).toHaveAttribute('tabindex', '0');
      await expect(track).toHaveAccessibleName(t.gallery.title);
      await expectNoHorizontalOverflow(page);
    });

    test('FR-12b: the hero chip jumps to the photos', async ({ page }) => {
      await page.goto(path);
      const chip = page.locator('#hero a[href="#photos"]');
      await expect(chip).toContainText(t.gallery.title);
      await chip.click();
      await expect(page.locator('#photos h2')).toBeInViewport();
    });

    test('FR-17: the order is shuffled on load', async ({ page }, info) => {
      test.skip(info.project.name === 'no-js', 'needs JS');
      await page.addInitScript(() => (Math.random = () => 0));
      await page.goto(path);
      // Fisher–Yates with random() = 0 rotates the list by one.
      await expect.poll(() => order(page)).toEqual([...ids.slice(1), ids[0]]);
    });

    test('FR-17: without JS the order is the registry order and a tile links to the large image', async ({ page, request }, info) => {
      test.skip(info.project.name !== 'no-js', 'no-js only');
      await page.goto(path);
      expect(await order(page)).toEqual(ids);
      const href = (await page.locator(TILES).first().getAttribute('href'))!;
      const res = await request.get(new URL(href, page.url()).href);
      expect(res.ok()).toBe(true);
      expect(res.headers()['content-type']).toMatch(/^image\/(webp|avif)/);
    });

    test('FR-18: a tile opens the lightbox with a counter and paging, no caption or credit', async ({ page }, info) => {
      test.skip(info.project.name === 'no-js', 'needs JS');
      await page.addInitScript(() => (Math.random = () => 0.999)); // registry order
      await page.goto(path);
      const first = page.locator(TILES).first();
      await first.scrollIntoViewIfNeeded();
      const y = await page.evaluate(() => window.scrollY);
      await first.click();
      const dialog = page.locator(DIALOG);
      await expect(dialog).toBeVisible();
      await expect(dialog.locator('[data-counter]')).toHaveText(`[ ${pad(1)} / ${pad(ids.length)} ]`);
      await expect(dialog.locator('[data-counter]')).toHaveAttribute('dir', 'ltr'); // reads 01 / 02 in RTL too
      await expect(dialog.locator('img')).toHaveAttribute('alt', t.photos[ids[0]]);
      await expect(dialog.locator('[data-caption], [data-year], [data-author], [data-licence]')).toHaveCount(0);
      expect(page.url()).not.toMatch(/\.(webp|avif)$/);
      // Uncropped and inside the stage, between the header and the footer, at most 85vh.
      await expect(dialog.locator('img')).toHaveJSProperty('complete', true);
      const img = (await dialog.locator('img').boundingBox())!;
      const stage = (await dialog.locator('[data-stage]').boundingBox())!;
      expect(img.y).toBeGreaterThanOrEqual(stage.y - 1);
      expect(img.y + img.height).toBeLessThanOrEqual(stage.y + stage.height + 1);
      expect(img.height).toBeLessThanOrEqual(page.viewportSize()!.height * 0.85);
      expect(await dialog.locator('img').evaluate((e) => getComputedStyle(e).objectFit)).toBe('contain');

      await dialog.getByRole('button', { name: t.gallery.next }).click();
      await expect(dialog.locator('[data-counter]')).toHaveText(`[ ${pad(2)} / ${pad(ids.length)} ]`);
      await expect(dialog.locator('img')).toHaveAttribute('alt', t.photos[ids[1]]);
      await dialog.getByRole('button', { name: t.gallery.prev }).click();
      await expect(dialog.locator('[data-counter]')).toHaveText(`[ ${pad(1)} / ${pad(ids.length)} ]`);
      await dialog.getByRole('button', { name: t.gallery.prev }).click();
      await expect(dialog.locator('[data-counter]')).toHaveText(`[ ${pad(ids.length)} / ${pad(ids.length)} ]`);

      await dialog.getByRole('button', { name: t.gallery.close }).click();
      await expect(dialog).toBeHidden();
      await expect(first).toBeFocused();
      expect(await page.evaluate(() => window.scrollY)).toBe(y);
    });

    test('FR-18: Esc and a backdrop click close the lightbox', async ({ page }, info) => {
      test.skip(info.project.name === 'no-js', 'needs JS');
      await page.goto(path);
      const dialog = page.locator(DIALOG);
      await page.locator(TILES).first().click();
      await expect(dialog).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await page.locator(TILES).first().click();
      await expect(dialog).toBeVisible();
      await page.mouse.click(5, page.viewportSize()!.height / 2);
      await expect(dialog).toBeHidden();
    });

    test('FR-18: a swipe down closes the lightbox', async ({ page }, info) => {
      test.skip(info.project.name !== 'mobile', 'touch only');
      await page.goto(path);
      await page.locator(TILES).first().tap();
      const dialog = page.locator(DIALOG);
      await expect(dialog).toBeVisible();
      await dialog.evaluate((d) => {
        const touch = (y: number) => [new Touch({ identifier: 1, target: d, clientX: 150, clientY: y })];
        d.dispatchEvent(new TouchEvent('touchstart', { touches: touch(200), changedTouches: touch(200), bubbles: true }));
        d.dispatchEvent(new TouchEvent('touchend', { touches: [], changedTouches: touch(360), bubbles: true }));
      });
      await expect(dialog).toBeHidden();
    });

    test('FR-18: the open lightbox has no axe violations', async ({ page }, info) => {
      test.skip(info.project.name !== 'desktop', 'desktop only');
      await page.goto(path);
      await page.locator(TILES).first().click();
      await expect(page.locator(DIALOG)).toBeVisible();
      await expect(page.locator(`${DIALOG} img`)).toHaveJSProperty('complete', true);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    });
  });
}
