import { expect, test } from '@playwright/test';
import { PETITION_URL, SOURCES_ACCESSED, milestones } from '../../src/config';
import { location } from '../../src/data/content';
import { sources } from '../../src/data/sources';
import { languages } from '../../src/i18n';
import { formatEventDate } from '../../src/lib/dates';
import { fill, leaves } from '../../src/lib/text';
import { pages } from './helpers';

const BLOCKS = ['hero', 'petition', 'timeline', 'photos', 'final'];
const HEBREW = /[֐-׿]/;

for (const { path, lang } of pages) {
  const other = lang === 'he' ? 'en' : 'he';
  const t = languages[lang].dict;
  const otherHref = { he: '/', en: '/en/' }[other];

  test.describe(`blocks /${path === './' ? '' : path} (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test('has blocks 1, 2, 4, 5, 7 in SPEC order, then the footer', async ({ page }) => {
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

    test('facts are numbered 01/02/03 with a label, in the accent and monospace', async ({ page }) => {
      const ids = Object.keys(t.facts) as (keyof typeof t.facts)[];
      const numbers = page.locator('#petition [data-fact-number]');
      await expect(numbers).toHaveText(ids.map((id, i) => `0${i + 1} / ${t.facts[id].label}`));
      const style = await numbers.first().evaluate((e) => ({ color: getComputedStyle(e).color, font: getComputedStyle(e).fontFamily }));
      expect(style.color).toBe('rgb(200, 50, 38)');
      expect(style.font).toMatch(/mono/i);
    });

    test('demands are numbered cards in rows: 1-2, 3-4, then 5 across', async ({ page }, { project }) => {
      const items = page.locator('#petition ol > li');
      await expect(items.locator('[data-demand-number]')).toHaveText(['01', '02', '03', '04', '05']);
      const boxes = await items.evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map(({ x, y, width }) => ({ x, y, width })));
      expect(boxes).toHaveLength(5);
      // DOM order is petition order on every viewport.
      if (project.name !== 'desktop') {
        for (let i = 1; i < boxes.length; i++) expect(boxes[i].y).toBeGreaterThan(boxes[i - 1].y);
        return;
      }
      const [a, b, c, d, e] = boxes;
      expect(b.y).toBeCloseTo(a.y, 0);
      expect(d.y).toBeCloseTo(c.y, 0);
      expect(c.y).toBeGreaterThan(a.y);
      expect(e.y).toBeGreaterThan(c.y);
      // The first card of a row is on the inline-start side.
      if (lang === 'he') expect(a.x).toBeGreaterThan(b.x);
      else expect(a.x).toBeLessThan(b.x);
      expect(e.width).toBeGreaterThan(a.width * 2);
    });

    test('block 7 carries the note and the link to the full petition text', async ({ page }) => {
      await expect(page.locator('#final')).toContainText(t.sign.note);
      const full = page.locator('#final a:not([data-sign])', { hasText: t.sign.fullText });
      await expect(full).toHaveAttribute('href', PETITION_URL);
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

    test('has exactly 2 inline Sign links to the config URL, same tab', async ({ page }) => {
      const signs = page.locator('main a[data-sign]');
      await expect(signs).toHaveCount(2);
      expect(await signs.evaluateAll((els) => els.map((e) => e.getAttribute('data-sign')))).toEqual(['hero', 'final']);
      for (const a of await signs.all()) {
        await expect(a).toHaveAttribute('href', PETITION_URL);
        await expect(a).toHaveAccessibleName(t.sign.label);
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

    test('FR-7: the switch floats over the top inline-end corner of the hero photo, with no navbar', async ({ page }) => {
      const header = page.locator('body > header');
      expect(await header.evaluate((e) => getComputedStyle(e).position)).toBe('absolute');
      const sw = (await header.locator(`a[hreflang="${other}"]`).boundingBox())!;
      const photo = (await page.locator('#hero [data-hero-media]').boundingBox())!;
      expect(sw.y).toBeGreaterThanOrEqual(photo.y);
      expect(sw.y + sw.height).toBeLessThanOrEqual(photo.y + 80);
      const mid = photo.x + photo.width / 2;
      if (lang === 'he') expect(sw.x + sw.width).toBeLessThan(mid);
      else expect(sw.x).toBeGreaterThan(mid);
      expect(Math.min(sw.width, sw.height)).toBeGreaterThanOrEqual(44);
    });

    test('the hero sheet opens with a monospaced line: coordinates and the architect', async ({ page }) => {
      const meta = page.locator('#hero [data-hero-meta]');
      await expect(meta).toContainText(location.coordinates);
      await expect(meta).toContainText(t.hero.architect);
      // The year range reads left to right in both languages.
      await expect(meta.locator('bdi[dir="ltr"]', { hasText: location.years })).toHaveCount(1);
      expect(await meta.evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/mono/i);
    });

    test('the hero states no upcoming date (SPEC §5, autonomous site)', async ({ page }) => {
      const text = await page.locator('#hero').innerText();
      for (const m of Object.values(milestones)) {
        for (const style of ['when', 'label'] as const) expect(text).not.toContain(formatEventDate(m, lang, style));
      }
    });

    test('Sign buttons carry an arrow that follows the reading direction', async ({ page }) => {
      const arrow = page.locator('a[data-sign="hero"] [data-arrow]');
      await expect(arrow).toHaveAttribute('aria-hidden', 'true');
      // Tailwind v4 mirrors with the `scale` property, not `transform`.
      const scale = await arrow.evaluate((e) => getComputedStyle(e).scale);
      expect(scale).toBe(lang === 'he' ? '-1 1' : 'none');
    });

    test('on desktop the hero photo fills 70–75% of the viewport height', async ({ page }, { project }) => {
      test.skip(project.name !== 'desktop', 'desktop only');
      const h = (await page.locator('#hero [data-hero-media]').boundingBox())!.height;
      const vh = page.viewportSize()!.height;
      expect(h / vh).toBeGreaterThanOrEqual(0.7);
      expect(h / vh).toBeLessThanOrEqual(0.75);
      // The sheet overlaps the photo far enough that the Sign button is in the first screen too.
      const sign = (await page.locator('a[data-sign="hero"]').boundingBox())!;
      expect(sign.y + sign.height).toBeLessThanOrEqual(vh);
    });

    test('block 7 is set on ink, with a stone focus ring so it stays visible', async ({ page }) => {
      const final = page.locator('#final');
      const colours = await final.evaluate((e) => ({ bg: getComputedStyle(e).backgroundColor, fg: getComputedStyle(e.querySelector('h2')!).color }));
      expect(colours).toEqual({ bg: 'rgb(16, 16, 16)', fg: 'rgb(250, 248, 243)' });
      const link = final.locator('a:not([data-sign])');
      await link.focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      await expect(link).toBeFocused();
      expect(await link.evaluate((e) => getComputedStyle(e).outlineColor)).toBe('rgb(250, 248, 243)');
    });

    test('the footer is a colophon: monospaced section labels', async ({ page }) => {
      for (const h of await page.locator('body > footer h2').all()) {
        expect(await h.evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/mono/i);
      }
    });

    test('on desktop blocks are 120–160 px apart (SPEC §3)', async ({ page }, { project }) => {
      test.skip(project.name !== 'desktop', 'desktop only');
      // Between the plain stone blocks; the hero sheet and the ink band set their own edges.
      const gaps = await page.locator('#petition, #timeline, #photos').evaluateAll((els) =>
        els.slice(1).map((e, i) => parseFloat(getComputedStyle(els[i]).paddingBottom) + parseFloat(getComputedStyle(e).paddingTop)),
      );
      expect(gaps).toHaveLength(2);
      for (const g of gaps) {
        expect(g).toBeGreaterThanOrEqual(120);
        expect(g).toBeLessThanOrEqual(160);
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
