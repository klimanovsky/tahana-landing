// Fails the build if the JS a visitor downloads exceeds the budget (SPEC §7).
// Counts every local .js file in the build plus inline <script> bodies;
// external scripts (analytics) are excluded by the SPEC.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

export const BUDGET = 30 * 1024;

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

/** Total gzip bytes of local JS in a build directory. */
export function measureJs(dir) {
  const files = walk(dir);
  const gz = (s) => gzipSync(s).length;
  const external = files.filter((f) => f.endsWith('.js')).reduce((n, f) => n + gz(readFileSync(f)), 0);
  const inline = files
    .filter((f) => f.endsWith('.html'))
    .flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)])
    .map((m) => m[1])
    .filter((s) => s.trim())
    .reduce((n, s) => n + gz(s), 0);
  return external + inline;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const size = measureJs(process.argv[2] ?? 'dist');
  const line = `JS budget: ${(size / 1024).toFixed(1)} KB gzip of ${BUDGET / 1024} KB`;
  if (size > BUDGET) {
    console.error(`${line}: over budget`);
    process.exit(1);
  }
  console.log(line);
}
