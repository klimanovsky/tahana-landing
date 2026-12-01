import { expect, test, type Locator, type Page } from '@playwright/test';
import { pages } from './helpers';

const ENTRIES = '#timeline li';
const LIST = '#timeline ol';
const FILL = '#timeline [data-timeline-fill]';
const ARROW = '#hero [data-mark="arrow"]';
const CIRCLE = '#petition [data-mark="circle"]';
const CIRCLE_SVG = '[data-mark="circle"]';
const HERO_SIGN = '#hero a[data-sign="hero"]';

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

/** The first and last points of an SVG path, in viewport coordinates (CSS transforms included). */
const ends = (path: Locator) =>
  path.evaluate((p: SVGPathElement) => {
    const m = p.getScreenCTM()!;
    const at = (l: number) => {
      const pt = p.getPointAtLength(l);
      return { x: m.a * pt.x + m.c * pt.y + m.e, y: m.b * pt.x + m.d * pt.y + m.f };
    };
    return { start: at(0), end: at(p.getTotalLength()) };
  });

const distanceToBox = (pt: { x: number; y: number }, b: { x: number; y: number; width: number; height: number }) =>
  Math.hypot(Math.max(b.x - pt.x, 0, pt.x - b.x - b.width), Math.max(b.y - pt.y, 0, pt.y - b.y - b.height));

for (const { path, lang } of pages) {
  test.describe(`timeline and marks /${path === './' ? '' : path} (${lang})`, () => {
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

    test('the arrow sits beside the hero Sign button and points at it', async ({ page }) => {
      const button = (await page.locator(HERO_SIGN).boundingBox())!;
      const arrow = (await page.locator(ARROW).boundingBox())!;
      // Beside the button on its inline-end side, at the same height.
      if (lang === 'he') expect(arrow.x + arrow.width).toBeLessThanOrEqual(button.x + 1);
      else expect(arrow.x).toBeGreaterThanOrEqual(button.x + button.width - 1);
      expect(arrow.y).toBeLessThan(button.y + button.height);
      expect(arrow.y + arrow.height).toBeGreaterThan(button.y);
      // The shaft ends near the button: its tip is closer than its tail.
      const { start, end } = await ends(page.locator(`${ARROW} [data-shaft]`));
      expect(distanceToBox(end, button)).toBeLessThan(distanceToBox(start, button));
      expect(distanceToBox(end, button)).toBeLessThanOrEqual(16);
    });

    test('the circle surrounds "16,000"', async ({ page }) => {
      const mark = page.locator(`#petition mark:has(${CIRCLE_SVG})`);
      await expect(mark).toContainText('16,000');
      const circle = page.locator(CIRCLE);
      await circle.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      const text = await mark.evaluate((m) => {
        const range = document.createRange();
        range.selectNodeContents(m.firstChild!);
        const r = range.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      });
      const box = (await circle.boundingBox())!;
      expect(box.x).toBeLessThan(text.x);
      expect(box.x + box.width).toBeGreaterThan(text.x + text.width);
      expect(box.y).toBeLessThan(text.y + text.height / 2);
      expect(box.y + box.height).toBeGreaterThan(text.y + text.height / 2);
    });

    test('the marks are mirrored in RTL', async ({ page }) => {
      for (const sel of [ARROW, CIRCLE]) {
        const transform = await page.locator(sel).evaluate((e) => getComputedStyle(e).transform);
        if (lang === 'he') expect(transform, sel).toMatch(/^matrix\(-1, 0, 0, 1,/);
        else expect(transform, sel).toBe('none');
      }
    });

    test('the circle draws itself once its block is revealed', async ({ page }, info) => {
      test.skip(motionOff(info.project.name), 'needs JS and motion');
      const circle = page.locator(CIRCLE);
      await expect(page.locator(`[data-reveal]:has(${CIRCLE_SVG})`)).toHaveAttribute('data-reveal', 'hidden');
      await circle.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      const path = circle.locator('path').first();
      await expect.poll(() => path.evaluate((p) => getComputedStyle(p).animationName)).toBe('draw');
      await expect.poll(() => path.evaluate((p) => getComputedStyle(p).strokeDashoffset)).toBe('0px');
    });

    test('with reduced motion the marks are drawn from the start', async ({ page }, info) => {
      test.skip(info.project.name !== 'reduced-motion', 'reduced-motion only');
      const paths = await page.locator('[data-mark] path').all();
      expect(paths.length).toBeGreaterThan(2);
      for (const p of paths) {
        const s = await p.evaluate((e) => {
          const cs = getComputedStyle(e);
          return { name: cs.animationName, offset: cs.strokeDashoffset };
        });
        expect(s).toEqual({ name: 'none', offset: '0px' });
      }
    });

    test('without JS the marks end up drawn', async ({ page }, info) => {
      test.skip(info.project.name !== 'no-js', 'no-js only');
      const paths = await page.locator('[data-mark] path').all();
      expect(paths.length).toBeGreaterThan(2);
      for (const p of paths) {
        await expect.poll(() => p.evaluate((e) => getComputedStyle(e).strokeDashoffset)).toBe('0px');
      }
    });
  });
}
