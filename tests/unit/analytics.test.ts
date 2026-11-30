import { describe, expect, it } from 'vitest';
import { languages, type Lang } from '../../src/i18n';
import { SIGN_POSITIONS, signEventPath } from '../../src/lib/analytics';

describe('signEventPath (FR-15)', () => {
  it('covers the four Sign positions', () => {
    expect(SIGN_POSITIONS).toEqual(['hero', 'petition', 'final', 'sticky']);
  });

  for (const lang of Object.keys(languages) as Lang[]) {
    for (const position of SIGN_POSITIONS) {
      it(`${position}/${lang}`, () => {
        expect(signEventPath(position, lang)).toBe(`sign-click/${position}/${lang}`);
      });
    }
  }
});
