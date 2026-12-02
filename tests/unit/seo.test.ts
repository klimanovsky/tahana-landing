import { describe, expect, it } from 'vitest';
import { milestones } from '../../src/config';
import { HERO } from '../../src/data/images';
import { dictFor } from '../../src/i18n';
import { formatEventDate } from '../../src/lib/dates';
import { metaDescription, ogImageAlt, pageUrls } from '../../src/lib/seo';

const SITE = 'https://tahana-tarbutit-hadasha.github.io';

describe('pageUrls (FR-8)', () => {
  it('builds the absolute canonical URL per language', () => {
    expect(pageUrls(SITE, '/', 'he').canonical).toBe(`${SITE}/`);
    expect(pageUrls(SITE, '/', 'en').canonical).toBe(`${SITE}/en/`);
  });

  it('lists he, en and x-default (Hebrew) as alternates', () => {
    expect(pageUrls(SITE, '/', 'en').alternates).toEqual([
      { hreflang: 'he', href: `${SITE}/` },
      { hreflang: 'en', href: `${SITE}/en/` },
      { hreflang: 'x-default', href: `${SITE}/` },
    ]);
  });

  it('accepts a base with or without slashes, and the root base', () => {
    for (const base of ['/sub', 'sub/', '/sub/']) {
      expect(pageUrls(`${SITE}/`, base, 'en').canonical).toBe(`${SITE}/sub/en/`);
    }
    expect(pageUrls(SITE, '/', 'he').canonical).toBe(`${SITE}/`);
    expect(pageUrls(new URL(SITE), '/', 'en').canonical).toBe(`${SITE}/en/`);
  });
});

describe('metaDescription (FR-14)', () => {
  for (const lang of ['he', 'en'] as const) {
    it(`${lang}: includes the meeting date from config`, () => {
      const d = metaDescription(lang);
      expect(d).toContain(formatEventDate(milestones.publicMeeting, lang, 'when'));
      expect(d).not.toMatch(/\{\w+\}/);
      // Search results cut longer descriptions, and the date is at the end.
      expect(d.length).toBeLessThanOrEqual(160);
    });
  }
});

describe('ogImageAlt (FR-14)', () => {
  for (const lang of ['he', 'en'] as const) {
    it(`${lang}: quotes the hero slogan from the dictionary`, () => {
      const alt = ogImageAlt(lang);
      expect(alt).toContain(dictFor(lang).hero.slogan);
      expect(alt).not.toMatch(/\{\w+\}/);
    });

    it(`${lang}: describes the photo the OG card actually shows (the hero)`, () => {
      expect(ogImageAlt(lang)).toContain(dictFor(lang).photos[HERO]);
    });
  }
});
