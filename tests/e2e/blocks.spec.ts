import { expect, test } from '@playwright/test';
import { PETITION_URL, SOURCES_ACCESSED } from '../../src/config';
import { sources } from '../../src/data/sources';
import { languages } from '../../src/i18n';
import { formatEventDate } from '../../src/lib/dates';
import { fill, leaves } from '../../src/lib/text';
import { pages } from './helpers';

const BLOCKS = ['hero', 'petition', 'sign', 'timeline', 'final'];
const HEBREW = /[֐-׿]/;

for (const { path, lang } of pages) {
  const other = lang === 'he' ? 'en' : 'he';
  const t = languages[lang].dict;
  const otherHref = { he: '/tahana-landing/', en: '/tahana-landing/en/' }[other];

  test.describe(`blocks /${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test('has blocks 1, 2, 3, 4, 7 in SPEC order, then the footer', async ({ page }) => {
      const ids = await page.locator('main > section[id]').evaluateAll((els) => els.map((e) => e.id));
      expect(ids).toEqual(BLOCKS);
      await expect(page.locator('#hero h1')).toHaveText(t.hero.title);
      await expect(page.locator('#hero')).toContainText(t.hero.slogan);
      await expect(page.locator('#petition')).toContainText(t.facts.shelter.title);
      await expect(page.locator('#petition')).toContainText(t.demands.items.residents.title);
      await expect(page.locator('#timeline li')).toHaveCount(Object.keys(t.timeline.entries).length);
      await expect(page.locator('#final')).toContainText(t.final.tagline);
      await expect(page.locator('body > footer')).toContainText(t.footer.sourcesTitle);
    });

    test('demands run down the columns: 1-2-3, then 4-5', async ({ page }, { project }) => {
      const boxes = await page
        .locator('#petition ol > li')
        .evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map(({ x, y }) => ({ x, y })));
      expect(boxes).toHaveLength(5);
      // DOM order is petition order on every viewport.
      if (project.name !== 'desktop') {
        for (let i = 1; i < boxes.length; i++) expect(boxes[i].y).toBeGreaterThan(boxes[i - 1].y);
        return;
      }
      const [a, b, c, d, e] = boxes;
      for (const p of [b, c]) expect(p.x).toBeCloseTo(a.x, 0);
      expect(e.x).toBeCloseTo(d.x, 0);
      expect(d.x).not.toBeCloseTo(a.x, 0);
      expect(a.y).toBeLessThan(b.y);
      expect(b.y).toBeLessThan(c.y);
      expect(d.y).toBeCloseTo(a.y, 0);
      expect(d.y).toBeLessThan(e.y);
    });

    test('has header, main and footer landmarks', async ({ page }) => {
      for (const sel of ['body > header', 'body > main', 'body > footer']) await expect(page.locator(sel)).toHaveCount(1);
    });

    test('shows no text in the other language', async ({ page }) => {
      const text = await page.locator('body').innerText();
      const own = new Set(leaves(t).map(([, s]) => s));
      const foreign = leaves(languages[other].dict)
        .filter(([key, s]) => !key.startsWith('lang.') && !own.has(s))
        .map(([, s]) => s);
      for (const s of foreign) expect(text, s).not.toContain(s);

      if (lang === 'en') {
        const stray = await page.evaluate((re) => {
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          const out: string[] = [];
          while (walker.nextNode()) {
            const n = walker.currentNode;
            if (new RegExp(re).test(n.textContent ?? '') && !n.parentElement?.closest('[lang="he"]')) {
              out.push(n.textContent!.trim());
            }
          }
          return out;
        }, HEBREW.source);
        expect(stray).toEqual([]);
      }
    });

    test('has exactly 3 inline Sign links to the config URL, same tab', async ({ page }) => {
      const signs = page.locator('main a[data-sign]');
      await expect(signs).toHaveCount(3);
      expect(await signs.evaluateAll((els) => els.map((e) => e.getAttribute('data-sign')))).toEqual([
        'hero',
        'petition',
        'final',
      ]);
      for (const a of await signs.all()) {
        await expect(a).toHaveAttribute('href', PETITION_URL);
        await expect(a).toHaveText(t.sign.label);
      }
      const atzuma = page.locator(`a[href^="${new URL(PETITION_URL).origin}"]`);
      for (const a of await atzuma.all()) await expect(a).not.toHaveAttribute('target', /.*/);
    });

    test('the footer links every source, and every citation resolves', async ({ page }) => {
      for (const s of Object.values(sources)) {
        await expect(page.locator(`body > footer a[href="${s.url}"]`)).toHaveCount(1);
      }
      for (const href of await page.locator('a[href^="#src-"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!))) {
        await expect(page.locator(href)).toHaveCount(1);
      }
      await expect(page.locator('#petition a[href^="#src-"]').first()).toBeAttached();
      await expect(page.locator('#timeline a[href^="#src-"]').first()).toBeAttached();
    });

    test('the source list has one "accessed" note, not one per source', async ({ page }) => {
      const date = formatEventDate({ kind: 'day', date: SOURCES_ACCESSED }, lang, 'label');
      await expect(page.locator('body > footer')).toContainText(fill(t.footer.accessed, { date }));
      await expect(page.locator('body > footer li[id^="src-"]', { hasText: date })).toHaveCount(0);
    });

    test('external links open in a new tab, except the atzuma links', async ({ page }) => {
      const origin = new URL(PETITION_URL).origin;
      const external = page.locator(`a[href^="http"]:not([href^="${origin}"])`);
      expect(await external.count()).toBeGreaterThan(0);
      for (const a of await external.all()) {
        await expect(a).toHaveAttribute('target', '_blank');
        await expect(a).toHaveAttribute('rel', /\bnoopener\b/);
      }
      for (const a of await page.locator('a:not([href^="http"])').all()) {
        await expect(a).not.toHaveAttribute('target', /.*/);
      }
    });

    test('link texts have no edge spaces, and no space comes before punctuation', async ({ page }) => {
      const padded = await page
        .locator('a')
        .filter({ visible: true })
        .evaluateAll((els) => (els as HTMLElement[]).map((a) => a.innerText).filter((s) => s !== s.trim()));
      expect(padded).toEqual([]);
      const spaced = await page
        .locator('main p, main li, footer li')
        .filter({ visible: true })
        .evaluateAll((els) => (els as HTMLElement[]).map((e) => e.innerText).filter((s) => /\s[,.;:!?]/.test(s)));
      expect(spaced).toEqual([]);
    });

    test('citations are numbered in reading order, ascending within each group', async ({ page }) => {
      const groups = await page
        .locator('#petition li p, #timeline li')
        .evaluateAll((els) =>
          els
            .map((el) => [...el.querySelectorAll('a[href^="#src-"]')].map((a) => Number(a.textContent!.replace(/\D/g, ''))))
            .filter((g) => g.length),
        );
      let max = 0;
      for (const g of groups) {
        expect(g).toEqual([...g].sort((a, b) => a - b));
        for (const n of g) {
          expect(n).toBeLessThanOrEqual(max + 1);
          max = Math.max(max, n);
        }
      }
      const footerIds = await page.locator('body > footer li[id^="src-"]').evaluateAll((els) => els.map((e) => `#${e.id}`));
      const first = await page.locator('#petition a[href^="#src-"]').first().getAttribute('href');
      expect(footerIds[0]).toBe(first);
    });

    test('FR-3: the hero Sign button is inside the first screen at 360×640', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 640 });
      await page.reload();
      const box = await page.locator('a[data-sign="hero"]').boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y + box!.height).toBeLessThanOrEqual(640);
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(360);
    });

    test('FR-7: the language switch links to the other language', async ({ page }) => {
      const switches = page.locator(`a[hreflang="${other}"]`);
      await expect(switches.first()).toBeVisible();
      for (const a of await switches.all()) {
        await expect(a).toHaveAttribute('href', otherHref);
        await expect(a).toHaveAttribute('lang', other);
      }
    });

    test('every link shows a visible focus ring when tabbed to', async ({ page }) => {
      // Counted at the top of the page, so the hidden sticky bar is left out.
      const count = await page.locator('a[href]:visible, button:visible').count();
      for (let i = 0; i < count; i++) {
        await page.keyboard.press('Tab');
        const ring = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement;
          const cs = getComputedStyle(el);
          return { tag: el.tagName, text: el.textContent?.trim(), style: cs.outlineStyle, width: parseFloat(cs.outlineWidth) };
        });
        expect(ring.style, `${ring.tag} ${ring.text}`).not.toBe('none');
        expect(ring.width, `${ring.tag} ${ring.text}`).toBeGreaterThanOrEqual(2);
      }
    });
  });
}
