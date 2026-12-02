import { expect, test, type Locator, type Page } from '@playwright/test';
import { pages } from './helpers';

const ENTRIES = '#timeline li';
const LIST = '#timeline ol';
const FILL = '#timeline [data-timeline-fill]';

const motionOff = (name: string) => ['reduced-motion', 'no-js'].includes(name);

/** Scrolls so the element's vertical centre is at the viewport centre. */
const centre = (el: Locator) =>
  el.evaluate((e) => {
    const r = e.getBoundingClientRect();
    window.scrollBy(0, r.top + r.height / 2 - window.innerHeight / 2);
  });

const activeIndexes = (page: Page) =>
  page.locator(ENTRIES).evaluateAll((els) => els.flatMap((e, i) => (e.hasAttribute('data-active') ? [i] : [])));

const fillHeight = async (page: Page) => (await page.locator(FILL).boundingBox())!.height;

for (const { path, lang } of pages) {
  test.describe(`timeline /${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test('FR-12: the entry scrolled to the centre is the only active one', async ({ page }, info) => {
      test.skip(motionOff(info.project.name), 'needs JS and motion');
      const entries = page.locator(ENTRIES);
      const n = await entries.count();
      expect(n).toBeGreaterThan(3);
      for (let i = 0; i < n; i++) {
        await centre(entries.nth(i));
        await expect.poll(() => activeIndexes(page)).toEqual([i]);
      }
    });

    test('FR-12: the line fills as you scroll down', async ({ page }, info) => {
      test.skip(motionOff(info.project.name), 'needs JS and motion');
      expect(await fillHeight(page)).toBe(0);
      const entries = page.locator(ENTRIES);
      await centre(entries.first());
      await expect.poll(() => fillHeight(page)).toBeGreaterThan(0);
      const early = await fillHeight(page);
      await centre(entries.last());
      await expect.poll(() => fillHeight(page)).toBeGreaterThan(early);
    });

    test('FR-12: a resize without scrolling re-picks the active entry and the fill', async ({ page }, info) => {
      // On desktop the hero photo is capped at 62vh, so a resize moves the timeline as well as the centre.
      test.skip(info.project.name !== 'mobile', 'needs JS, motion and a vh-independent layout');
      const entries = page.locator(ENTRIES);
      await centre(entries.nth(1));
      await expect.poll(() => activeIndexes(page)).toEqual([1]);
      const before = await fillHeight(page);
      // Grow the viewport so its new centre falls on entry 2; scrollY stays the same.
      const next = (await entries.nth(2).boundingBox())!;
      const { width } = page.viewportSize()!;
      await page.setViewportSize({ width, height: Math.round(2 * (next.y + next.height / 2)) });
      await expect.poll(() => activeIndexes(page)).toEqual([2]);
      await expect.poll(() => fillHeight(page)).toBeGreaterThan(before);
    });

    test('FR-12: the line is on the inline-start side', async ({ page }) => {
      const list = page.locator(LIST);
      const border = await list.evaluate((e) => {
        const cs = getComputedStyle(e);
        return { left: cs.borderLeftWidth, right: cs.borderRightWidth };
      });
      const box = (await list.boundingBox())!;
      const fill = (await page.locator(FILL).boundingBox())!;
      const fillX = fill.x + fill.width / 2;
      if (lang === 'he') {
        expect(border).toEqual({ left: '0px', right: '2px' });
        expect(Math.abs(fillX - (box.x + box.width - 1))).toBeLessThanOrEqual(2);
      } else {
        expect(border).toEqual({ left: '2px', right: '0px' });
        expect(Math.abs(fillX - (box.x + 1))).toBeLessThanOrEqual(2);
      }
    });

    test('FR-12: under reduced motion the timeline is static', async ({ page }, info) => {
      test.skip(!motionOff(info.project.name), 'reduced-motion and no-js only');
      await centre(page.locator(ENTRIES).nth(2));
      await page.waitForTimeout(200);
      expect(await activeIndexes(page)).toEqual([]);
      expect(await fillHeight(page)).toBe(0);
    });
  });
}
