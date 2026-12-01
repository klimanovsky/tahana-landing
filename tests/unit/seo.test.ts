import { describe, expect, it } from 'vitest';
import { milestones } from '../../src/config';
import { dictFor } from '../../src/i18n';
import { formatEventDate } from '../../src/lib/dates';
import { metaDescription, ogImageAlt, pageUrls } from '../../src/lib/seo';

const SITE = 'https://klimanovsky.github.io';

describe('pageUrls (FR-8)', () => {
  it('builds the canonical URL per language with the base path', () => {
    expect(pageUrls(SITE, '/tahana-landing/', 'he').canonical).toBe(`${SITE}/tahana-landing/`);
    expect(pageUrls(SITE, '/tahana-landing/', 'en').canonical).toBe(`${SITE}/tahana-landing/en/`);
  });

  it('lists he, en and x-default (Hebrew) as alternates', () => {
    expect(pageUrls(SITE, '/tahana-landing/', 'en').alternates).toEqual([
      { hreflang: 'he', href: `${SITE}/tahana-landing/` },
      { hreflang: 'en', href: `${SITE}/tahana-landing/en/` },
      { hreflang: 'x-default', href: `${SITE}/tahana-landing/` },
    ]);
  });

  it('accepts a base with or without slashes, and the root base', () => {
    for (const base of ['/tahana-landing', 'tahana-landing/', '/tahana-landing/']) {
      expect(pageUrls(`${SITE}/`, base, 'en').canonical).toBe(`${SITE}/tahana-landing/en/`);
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
  }
});
