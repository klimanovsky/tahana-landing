import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HERO, photos, stripIds } from '../../src/data/images';
import { languages, type Lang } from '../../src/i18n';

const ids = Object.keys(photos);

describe('photo registry (own photos, SPEC §5)', () => {
  it('the hero is in the registry but not in the strip', () => {
    expect(ids).toContain(HERO);
    expect(stripIds).not.toContain(HERO);
    expect([...stripIds, HERO].sort()).toEqual(ids.sort());
  });

  it('the strip holds 20 to 30 photos (FR-17)', () => {
    expect(stripIds.length).toBeGreaterThanOrEqual(20);
    expect(stripIds.length).toBeLessThanOrEqual(30);
  });

  it('every entry has alt text in both languages', () => {
    for (const lang of Object.keys(languages) as Lang[]) {
      const alts = languages[lang].dict.photos as Record<string, string>;
      expect(Object.keys(alts).sort(), lang).toEqual([...ids].sort());
      for (const id of ids) expect(alts[id].length, `${lang}:${id}`).toBeGreaterThan(20);
    }
  });

  it('own photos carry no captions or credits (FR-17/18)', () => {
    for (const lang of Object.keys(languages) as Lang[]) expect(languages[lang].dict, lang).not.toHaveProperty('captions');
  });

  it('every file in src/assets/photos is in the registry, and the other way round', () => {
    const files = readdirSync('src/assets/photos').filter((f) => !f.startsWith('.'));
    expect(files.sort()).toEqual(Object.values(photos).map((p) => p.file).sort());
  });
});
