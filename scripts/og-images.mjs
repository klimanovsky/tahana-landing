// FR-14: screenshots the OG card templates (src/pages/og/[lang].astro) into
// public/og/<lang>.jpg. Run with `pnpm og` (builds first); commit the result.
// Re-run whenever the slogan, the Sign label or the hero photo changes.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const PORT = 4322;
const base = `http://localhost:${PORT}/tahana-landing/`;
const server = spawn('pnpm', ['exec', 'astro', 'preview', '--port', String(PORT)], { stdio: 'ignore' });

try {
  for (let i = 0; ; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) break;
    if (i > 50) throw new Error(`preview did not start on ${base}`);
    await new Promise((r) => setTimeout(r, 200));
  }
  mkdirSync('public/og', { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const lang of ['he', 'en']) {
    await page.goto(`${base}og/${lang}/`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('img').evaluate((img) => img.decode());
    await page.screenshot({ path: `public/og/${lang}.jpg`, type: 'jpeg', quality: 82 });
    console.log(`public/og/${lang}.jpg`);
  }
  await browser.close();
} finally {
  server.kill();
}
