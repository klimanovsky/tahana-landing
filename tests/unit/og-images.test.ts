import { statSync } from 'node:fs';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { languages } from '../../src/i18n';

// FR-14: one 1200×630 card per language, small enough for WhatsApp (≤ 300 KB).
describe('OG images', () => {
  for (const lang of Object.keys(languages)) {
    it(`public/og/${lang}.jpg is a 1200×630 JPEG ≤ 300 KB`, async () => {
      const file = `public/og/${lang}.jpg`;
      const { width, height, format } = await sharp(file).metadata();
      expect({ width, height, format }).toEqual({ width: 1200, height: 630, format: 'jpeg' });
      expect(statSync(file).size).toBeLessThanOrEqual(300 * 1024);
    });
  }
});
