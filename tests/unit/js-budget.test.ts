import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { measureJs } from '../../scripts/js-budget.mjs';

const fixture = () => {
  const dir = mkdtempSync(join(tmpdir(), 'js-budget-'));
  mkdirSync(join(dir, '_astro'));
  mkdirSync(join(dir, 'en'));
  writeFileSync(join(dir, '_astro', 'a.js'), 'console.log("a");'.repeat(50));
  writeFileSync(join(dir, '_astro', 'b.css'), 'body{}');
  const inline = 'document.title="x";';
  writeFileSync(
    join(dir, 'en', 'index.html'),
    `<script type="module">${inline}</script><script async src="https://gc.zgo.at/count.js"></script>`,
  );
  return { dir, inline };
};

describe('measureJs (JS budget, SPEC §7)', () => {
  it('sums the gzip size of local .js files and inline scripts, not external ones', () => {
    const { dir, inline } = fixture();
    const expected = gzipSync('console.log("a");'.repeat(50)).length + gzipSync(inline).length;
    expect(measureJs(dir)).toBe(expected);
  });
});
