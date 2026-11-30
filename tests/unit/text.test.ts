import { describe, expect, it } from 'vitest';
import { splitHebrew } from '../../src/lib/text';

describe('splitHebrew', () => {
  it('splits Hebrew runs, spaces and guillemets included, from Latin text', () => {
    expect(splitHebrew('Enter (שם מלא), then press «חתימה על העצומה».')).toEqual([
      { text: 'Enter (', he: false },
      { text: 'שם מלא', he: true },
      { text: '), then press ', he: false },
      { text: '«חתימה על העצומה»', he: true },
      { text: '.', he: false },
    ]);
  });

  it('returns one Latin segment when there is no Hebrew', () => {
    expect(splitHebrew('Sign')).toEqual([{ text: 'Sign', he: false }]);
  });
});
