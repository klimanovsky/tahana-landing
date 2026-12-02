import { expect, test, type Page } from '@playwright/test';
import { languages } from '../../src/i18n';
import { expectNoHorizontalOverflow, pages } from './helpers';

const TRACK = '#timeline ol';
const CARDS = '#timeline ol > li';
const ids = Object.keys(languages.he.dict.timeline.entries);
const MEETING = ids.indexOf('publicMeeting');
const COMMITTEE = ids.indexOf('committee');

const needsJs = (name: string) => name === 'no-js';

/** Index of the card whose centre is nearest the track's centre. */
const centred = (page: Page) =>
  page.locator(TRACK).evaluate((track) => {
    const t = track.getBoundingClientRect();
    const mid = t.left + t.width / 2;
    const d = [...track.children].map((c) => {
      const r = c.getBoundingClientRect();
      return Math.abs(r.left + r.width / 2 - mid);
    });
    return d.indexOf(Math.min(...d));
  });

const states = (page: Page) => page.locator(CARDS).evaluateAll((els) => els.map((e) => e.getAttribute('data-state')));

for (const { path, lang } of pages) {
  const t = languages[lang].dict;

  test.describe(`timeline /${path === './' ? '' : path} (${lang})`, () => {
    test('FR-12: one horizontal snap track of cards, focusable, in reading order', async ({ page }) => {
      await page.goto(path);
      const track = page.locator(TRACK);
      const style = await track.evaluate((e) => ({ x: getComputedStyle(e).overflowX, snap: getComputedStyle(e).scrollSnapType }));
      expect(style).toEqual({ x: 'auto', snap: 'x mandatory' });
      await expect(track).toHaveAttribute('tabindex', '0');
      await expect(track).toHaveAccessibleName(t.timeline.title);
      const boxes = await page.locator(CARDS).evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map(({ x, y }) => ({ x, y })));
      expect(boxes).toHaveLength(ids.length);
      for (let i = 1; i < boxes.length; i++) {
        expect(boxes[i].y).toBeCloseTo(boxes[0].y, 0);
        if (lang === 'he') expect(boxes[i].x).toBeLessThan(boxes[i - 1].x);
        else expect(boxes[i].x).toBeGreaterThan(boxes[i - 1].x);
      }
      expect(await track.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
      await expectNoHorizontalOverflow(page);
    });

    test('FR-12: before 16 December the meeting is in focus, framed in the accent', async ({ page }, info) => {
      test.skip(needsJs(info.project.name), 'the live date needs JS');
      await page.clock.setFixedTime(new Date('2026-12-02T10:00:00Z'));
      await page.goto(path);
      const expected = ids.map((_, i) => (i < MEETING ? 'past' : i === MEETING ? 'next' : 'later'));
      await expect.poll(() => states(page)).toEqual(expected);
      await expect.poll(() => centred(page)).toBe(MEETING);
      expect(await page.evaluate(() => window.scrollY), 'the page itself does not move').toBe(0);
      const card = page.locator(CARDS).nth(MEETING);
      expect(await card.evaluate((e) => getComputedStyle(e).borderTopColor)).toBe('rgb(200, 50, 38)');
      await expect(card.locator('[data-kind]:visible')).toContainText(t.timeline.kind.next);
      await expect(page.locator(CARDS).first().locator('[data-kind]:visible')).toContainText(t.timeline.kind.past);
      await expect(page.locator(CARDS).last().locator('[data-kind]:visible')).toContainText(t.timeline.kind.later);
    });

    test('FR-12: the focus moves on by itself once the meeting has passed', async ({ page }, info) => {
      test.skip(needsJs(info.project.name), 'the live date needs JS');
      await page.clock.setFixedTime(new Date('2026-12-20T10:00:00Z'));
      await page.goto(path);
      await expect.poll(() => states(page).then((s) => s.indexOf('next'))).toBe(COMMITTEE);
      await expect.poll(() => centred(page)).toBe(COMMITTEE);
    });

    test('FR-12: after the last milestone nothing is "next" and the track opens at the end', async ({ page }, info) => {
      test.skip(needsJs(info.project.name), 'the live date needs JS');
      await page.clock.setFixedTime(new Date('2028-01-01T10:00:00Z'));
      await page.goto(path);
      await expect.poll(() => states(page)).toEqual(ids.map(() => 'past'));
      // The last card is fully inside the track's visible width.
      const inside = () =>
        page.locator(CARDS).last().evaluate((c) => {
          const r = c.getBoundingClientRect();
          const t = c.parentElement!.getBoundingClientRect();
          return r.left >= t.left - 1 && r.right <= t.right + 1;
        });
      await expect.poll(inside).toBe(true);
    });

    test('FR-12: the buttons page through the track in reading direction', async ({ page }, info) => {
      test.skip(needsJs(info.project.name), 'the buttons need JS');
      await page.clock.setFixedTime(new Date('2026-12-02T10:00:00Z'));
      await page.goto(path);
      await expect.poll(() => centred(page)).toBe(MEETING);
      const earlier = page.getByRole('button', { name: t.timeline.earlier });
      const later = page.getByRole('button', { name: t.timeline.later });
      await earlier.click();
      await expect.poll(() => centred(page)).toBe(MEETING - 1);
      await earlier.click();
      await expect.poll(() => centred(page)).toBe(MEETING - 2);
      await later.click();
      await expect.poll(() => centred(page)).toBe(MEETING - 1);
    });

    test('FR-12: without JS the track still scrolls and the buttons are hidden', async ({ page }, info) => {
      test.skip(!needsJs(info.project.name), 'no-js only');
      await page.goto(path);
      await expect(page.locator('#timeline button')).toHaveCount(2);
      await expect(page.locator('#timeline button:visible')).toHaveCount(0);
      for (const s of await states(page)) expect(['past', 'next', 'later']).toContain(s);
      await page.locator(TRACK).evaluate((e) => e.scrollBy({ left: document.dir === 'rtl' ? -300 : 300 }));
      expect(await page.locator(TRACK).evaluate((e) => Math.abs(e.scrollLeft))).toBeGreaterThan(0);
    });

    test('each card shows exactly one kind label', async ({ page }) => {
      await page.goto(path);
      for (const card of await page.locator(CARDS).all()) await expect(card.locator('[data-kind]:visible')).toHaveCount(1);
    });
  });
}
