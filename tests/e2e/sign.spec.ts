import { expect, test, type Page } from '@playwright/test';
import { GOATCOUNTER_CODE, PETITION_URL } from '../../src/config';
import { languages } from '../../src/i18n';
import { pages } from './helpers';

const ATZUMA = `${new URL(PETITION_URL).origin}/**`;
const COUNT = /goatcounter\.com\/count/;
const INLINE = ['hero', 'final'] as const;
const ANALYTICS_OFF = 'analytics is off until GOATCOUNTER_CODE is set';

/** Atzuma is stubbed so a click lands on a local page instead of the real form. */
const stubAtzuma = (page: Page) =>
  page.route(ATZUMA, (r) => r.fulfill({ contentType: 'text/html', body: '<title>atzuma</title>' }));

/** Scrolls the page by dy pixels, then lets the scroll handler run. */
const scrollBy = async (page: Page, dy: number) => {
  await page.evaluate((y) => window.scrollBy(0, y), dy);
  await page.evaluate(() => new Promise(requestAnimationFrame));
};

/** Puts the element's centre at the centre of the viewport. */
const centre = (page: Page, sel: string) =>
  page.locator(sel).first().evaluate((el) => el.scrollIntoView({ block: 'center' }));

for (const { path, lang } of pages) {
  const t = languages[lang].dict;

  test.describe(`Sign /${path === './' ? '' : path} (${lang})`, () => {
    test('FR-4: with UTM parameters in the page URL, the links still have none', async ({ page }) => {
      await page.goto(`${path}?utm_source=x&utm_campaign=y`);
      const hrefs = await page.locator('a[data-sign]').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
      expect(hrefs.length).toBe(INLINE.length + 1); // plus the sticky one
      for (const href of hrefs) expect(href).toBe(PETITION_URL);
    });

    test('FR-2 desktop: a top bar that appears only on scrolling up, never near an inline button', async ({ page }, info) => {
      test.skip(info.project.name !== 'desktop', 'desktop only');
      await page.goto(path);
      const bar = page.locator('a[data-sign="sticky"]');
      await expect(bar).toHaveAttribute('href', PETITION_URL);
      await expect(bar).toContainText(t.sign.label); // hidden for now, so no accessible name yet
      await expect(bar).toBeHidden();

      await centre(page, '#timeline li:nth-child(5)');
      await expect(bar, 'scrolling down: hidden while reading').toBeHidden();
      await scrollBy(page, -200);
      await expect(bar, 'scrolling up: shown').toBeVisible();
      expect((await bar.boundingBox())!.y).toBeLessThan(80);
      await expect(page.locator('aside[aria-label]', { has: bar })).toContainText(t.hero.title);
      await scrollBy(page, 200);
      await expect(bar, 'down again: hidden').toBeHidden();

      await centre(page, 'a[data-sign="final"]');
      await scrollBy(page, -40);
      await expect(bar, 'the final button is on screen').toBeHidden();
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect(bar, 'back at the hero').toBeHidden();
    });

    test('FR-2 mobile: a bottom bar once the hero is passed, hidden near inline buttons', async ({ page }, info) => {
      test.skip(!['mobile', 'reduced-motion'].includes(info.project.name), 'phone viewports with JS');
      await page.goto(path);
      const bar = page.locator('a[data-sign="sticky"]');
      await expect(bar).toBeHidden();
      await centre(page, '#timeline li:nth-child(5)');
      await expect(bar, 'shown on the way down too').toBeVisible();
      const box = (await bar.boundingBox())!;
      expect(box.y + box.height).toBeGreaterThan(page.viewportSize()!.height - 80);
      expect(box.width).toBeGreaterThan(page.viewportSize()!.width - 48); // full width
      await centre(page, 'a[data-sign="final"]');
      await expect(bar).toBeHidden();
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect(bar).toBeHidden();
    });

    test('FR-2: without JS the sticky bar never appears', async ({ page }, info) => {
      test.skip(info.project.name !== 'no-js', 'no-js project only');
      await page.goto(path);
      await centre(page, '#timeline li:nth-child(5)');
      await expect(page.locator('a[data-sign="sticky"]')).toBeHidden();
    });

    test('FR-5: the English hint shows on hover and keyboard focus, desktop only', async ({ page }, info) => {
      await page.goto(path);
      const hints = page.locator('[role="tooltip"]');
      if (lang === 'he') {
        await expect(hints).toHaveCount(0);
        return;
      }
      const hero = page.locator('a[data-sign="hero"]');
      const id = await hero.getAttribute('aria-describedby');
      expect(id).toBeTruthy();
      const hint = page.locator(`#${id}`);
      await expect(hint).toHaveRole('tooltip');
      await expect(hint).toHaveText(t.sign.hint);
      await expect(hint.locator('bdi[lang="he"]').first()).toBeAttached();
      await expect(hint).toBeHidden();

      if (info.project.name === 'mobile') {
        await hero.tap();
        await expect(hint).toBeHidden();
        return;
      }
      test.skip(info.project.name !== 'desktop', 'desktop pointer only');
      await hero.hover();
      await expect(hint).toBeVisible();
      await page.mouse.move(0, 0);
      await expect(hint).toBeHidden();
      await hero.focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      await expect(hint).toBeVisible();
    });

    test('FR-15: without a site code no analytics is loaded or called', async ({ page }) => {
      test.skip(!!GOATCOUNTER_CODE, 'analytics is on');
      const calls: string[] = [];
      page.on('request', (r) => {
        if (/gc\.zgo\.at|goatcounter\.com/.test(r.url())) calls.push(r.url());
      });
      await page.goto(path);
      await expect(page.locator('script[data-goatcounter]')).toHaveCount(0);
      await page.locator('a[data-sign]').first().scrollIntoViewIfNeeded();
      expect(calls).toEqual([]);
    });

    test('FR-15/16: a click sends one sign-click event and navigates', async ({ page }, info) => {
      test.skip(!GOATCOUNTER_CODE, ANALYTICS_OFF);
      test.skip(info.project.name === 'no-js', 'needs JS');
      await page.addInitScript(() => ((window as any).goatcounter = { allow_local: true }));
      await stubAtzuma(page);
      const events: string[] = [];
      await page.route(COUNT, (r) => {
        const url = new URL(r.request().url());
        if (url.searchParams.get('e') === 'true') events.push(url.searchParams.get('p')!);
        return r.fulfill({ status: 200, body: '' });
      });
      await page.goto(path);
      await page.waitForFunction(() => typeof (window as any).goatcounter?.count === 'function');
      await page.locator('a[data-sign="hero"]').click();
      await page.waitForURL(PETITION_URL);
      await expect.poll(() => events).toEqual([`sign-click/hero/${lang}`]);
    });

    for (const mode of ['hangs', 'is blocked', 'script is blocked'] as const) {
      test(`FR-16: navigation happens when analytics ${mode}`, async ({ page }, info) => {
        test.skip(!GOATCOUNTER_CODE, ANALYTICS_OFF);
        test.skip(info.project.name === 'no-js', 'needs JS');
        await page.addInitScript(() => ((window as any).goatcounter = { allow_local: true }));
        await stubAtzuma(page);
        if (mode === 'hangs') await page.route(COUNT, () => {}); // never answers
        if (mode === 'is blocked') await page.route(COUNT, (r) => r.abort());
        if (mode === 'script is blocked') await page.route(/gc\.zgo\.at/, (r) => r.abort());
        await page.goto(path);
        if (mode !== 'script is blocked') {
          await page.waitForFunction(() => typeof (window as any).goatcounter?.count === 'function');
        }
        await page.locator('a[data-sign="final"]').click();
        await page.waitForURL(PETITION_URL, { timeout: 3000 });
      });
    }

    for (const position of INLINE) {
      test(`every inline Sign link navigates: ${position}`, async ({ page }) => {
        await stubAtzuma(page);
        await page.goto(path);
        await page.locator(`a[data-sign="${position}"]`).click();
        await page.waitForURL(PETITION_URL);
      });
    }
  });
}
