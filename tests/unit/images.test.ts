import { readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LICENCES, photos } from '../../src/data/images';
import { languages, type Lang } from '../../src/i18n';

const entries = Object.entries(photos);

describe('photo registry (SPEC §5, criterion 10)', () => {
  it('is not empty', () => expect(entries.length).toBeGreaterThan(0));

  it('every entry has every field filled in and an allowed licence', () => {
    for (const [id, p] of entries) {
      for (const [k, v] of Object.entries(p)) expect(String(v).trim(), `${id}.${k}`).not.toBe('');
      expect(Object.keys(LICENCES), id).toContain(p.licence);
      expect(p.licenceUrl, id).toBe(LICENCES[p.licence]);
      expect(new URL(p.sourceUrl).protocol, id).toBe('https:');
    }
  });

  it('every entry has alt text in both languages', () => {
    for (const lang of Object.keys(languages) as Lang[]) {
      const alts = languages[lang].dict.photos as Record<string, string>;
      expect(Object.keys(alts).sort(), lang).toEqual(entries.map(([id]) => id).sort());
      for (const [id] of entries) expect(alts[id].length, `${lang}:${id}`).toBeGreaterThan(20);
    }
  });

  it('every entry has a year, a tile shape and a caption in both languages (FR-17)', () => {
    for (const [id, p] of entries) {
      expect(p.year, id).toBeGreaterThanOrEqual(1960);
      expect(['wide', 'portrait', 'square'], id).toContain(p.aspect);
    }
    for (const lang of Object.keys(languages) as Lang[]) {
      const captions = languages[lang].dict.captions as Record<string, string>;
      expect(Object.keys(captions).sort(), lang).toEqual(entries.map(([id]) => id).sort());
    }
  });

  it('the dates are the ones on the source pages (checked 2026-12-02)', () => {
    expect([photos['station-aerial'].year, 'circa' in photos['station-aerial']]).toEqual([2023, false]);
    expect([photos['atrium-ramps'].year, photos['atrium-ramps'].circa]).toEqual([2015, true]);
  });

  it('every file in src/assets/photos is in the registry, and the other way round', () => {
    const files = readdirSync('src/assets/photos').filter((f) => !f.startsWith('.'));
    expect(files.sort()).toEqual(entries.map(([, p]) => p.file).sort());
  });
});
