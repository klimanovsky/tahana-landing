import { expect, test, type Locator } from '@playwright/test';
import { pages } from './helpers';

const MEDIA = '#hero [data-hero-media]';
const SHEET = '#hero [data-hero-sheet]';

/** Computed reveal state of an element: opacity, transform and transition durations in ms. */
const state = (el: Locator) =>
  el.evaluate((e) => {
    const cs = getComputedStyle(e);
    return {
      opacity: cs.opacity,
      transform: cs.transform,
      durations: cs.transitionDuration.split(',').map((d) => parseFloat(d) * (d.trim().endsWith('ms') ? 1 : 1000)),
    };
  });

for (const { path, lang } of pages) {
  test.describe(`effects /${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test('FR-10: the hero photo is sticky and the sheet scrolls up over it', async ({ page }, info) => {
      test.skip(info.project.name === 'reduced-motion', 'the effect is off under reduced motion');
      const media = page.locator(MEDIA);
      expect(await media.evaluate((e) => getComputedStyle(e).position)).toBe('sticky');

      // Scroll until the photo's top reaches the viewport top, then half the photo further.
      const { top, height } = await media.evaluate((e) => {
        const r = e.getBoundingClientRect();
        return { top: r.top + window.scrollY, height: r.height };
      });
      await page.evaluate((y) => window.scrollTo(0, y), top + height / 2);

      const box = (await media.boundingBox())!;
      expect(Math.abs(box.y), 'photo stays pinned to the top').toBeLessThanOrEqual(1);
      const covered = await page.evaluate(
        ([sel, y]) => {
          const hit = document.elementFromPoint(window.innerWidth / 2, y as number);
          return !!hit?.closest(sel as string);
        },
        [SHEET, box.height / 2] as const,
      );
      expect(covered, 'the sheet covers the centre of the photo').toBe(true);
    });

    test('FR-10: under reduced motion the hero photo is static', async ({ page }, info) => {
      test.skip(info.project.name !== 'reduced-motion', 'reduced-motion project only');
      expect(await page.locator(MEDIA).evaluate((e) => getComputedStyle(e).position)).toBe('static');
    });

    test('FR-11: a block below the fold reveals once it is scrolled into view', async ({ page }, info) => {
      test.skip(['reduced-motion', 'no-js'].includes(info.project.name), 'needs JS and motion');
      const block = page.locator('#timeline h2');
      await expect(block).toHaveAttribute('data-reveal', 'hidden');
      expect((await state(block)).opacity).toBe('0');

      await block.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await expect(block).toHaveAttribute('data-reveal', 'shown');
      // Opacity and transform finish on the same frame only roughly; wait for both.
      await expect.poll(async () => ({ ...(await state(block)), durations: [] })).toEqual({ opacity: '1', transform: 'none', durations: [] });
      const s = await state(block);
      for (const d of s.durations) {
        expect(d).toBeGreaterThan(0);
        expect(d).toBeLessThanOrEqual(400);
      }
    });

    test('FR-11: blocks in the first screen are never hidden', async ({ page }, info) => {
      test.skip(['reduced-motion', 'no-js'].includes(info.project.name), 'needs JS and motion');
      const vh = page.viewportSize()!.height;
      for (const el of await page.locator('[data-reveal]').all()) {
        const box = (await el.boundingBox())!;
        if (box.y < vh) expect(await el.getAttribute('data-reveal')).not.toBe('hidden');
      }
    });

    test('FR-11: with reduced motion or without JS every block is visible from the start', async ({ page }, info) => {
      test.skip(!['reduced-motion', 'no-js'].includes(info.project.name), 'reduced-motion and no-js only');
      const blocks = await page.locator('[data-reveal]').all();
      expect(blocks.length).toBeGreaterThan(5);
      for (const el of blocks) {
        const s = await state(el);
        expect(s.opacity).toBe('1');
        expect(s.transform).toBe('none');
        for (const d of s.durations) expect(d).toBe(0);
      }
    });
  });
}
