// One-off grading of a photo master (SPEC §3: muted, slightly desaturated,
// cool concrete tone). Usage: node scripts/grade-photo.mjs <in> <out.jpg>
// The graded masters are committed; astro:assets makes the web sizes.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

export const MAX_WIDTH = 2400;

/** A sharp pipeline: resize, desaturate, cool, lift shadows slightly. */
export const grade = (input) =>
  sharp(input)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .modulate({ saturation: 0.72 })
    // A faint cool cast: a little less red, a little more blue.
    .recomb([
      [0.96, 0.03, 0.01],
      [0.01, 0.98, 0.01],
      [0.0, 0.03, 1.02],
    ])
    .linear(0.94, 10)
    .jpeg({ quality: 88, mozjpeg: true });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [input, output] = process.argv.slice(2);
  if (!input || !output) throw new Error('usage: grade-photo.mjs <in> <out.jpg>');
  await grade(input).toFile(output);
  console.log(`graded ${input} → ${output}`);
}
