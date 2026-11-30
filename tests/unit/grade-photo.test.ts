import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { MAX_WIDTH, grade } from '../../scripts/grade-photo.mjs';

const stats = async (buf: Buffer) => {
  const { channels } = await sharp(buf).stats();
  const [r, g, b] = channels.map((c) => c.mean);
  return { r, g, b, spread: Math.max(r, g, b) - Math.min(r, g, b) };
};

describe('grade (one-off photo grading)', () => {
  it('desaturates, cools the tone and caps the width', async () => {
    const input = await sharp({ create: { width: 3000, height: 2000, channels: 3, background: '#c8783c' } })
      .jpeg()
      .toBuffer();
    const out = await grade(input).toBuffer();
    const meta = await sharp(out).metadata();
    expect(meta.width).toBe(MAX_WIDTH);
    expect(meta.format).toBe('jpeg');
    const [before, after] = [await stats(input), await stats(out)];
    expect(after.spread).toBeLessThan(before.spread);
    expect(after.b / after.r).toBeGreaterThan(before.b / before.r);
  });
});
