import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : /\.(astro|css)$/.test(e.name) ? [join(dir, e.name)] : [],
  );

describe('logical properties only (CLAUDE.md, RTL)', () => {
  const physical = [
    /(?<![\w-])-?(ml|mr|pl|pr|left|right|rounded-[lr]|border-[lr]|scroll-[mp][lr])-[\w[]/,
    /\btext-(left|right)\b/,
    /\b(margin|padding|border|inset)-(left|right)\b/,
    /(^|[\s;{])(left|right)\s*:/,
    /\bfloat\s*:\s*(left|right)\b/,
  ];

  it('no physical left/right classes or CSS in src/', () => {
    const hits = files('src').flatMap((f) =>
      readFileSync(f, 'utf8')
        .split('\n')
        .flatMap((line, i) => (physical.some((re) => re.test(line)) ? [`${f}:${i + 1}: ${line.trim()}`] : [])),
    );
    expect(hits).toEqual([]);
  });

  it('the guard catches physical utilities', () => {
    for (const bad of ['class="ml-2"', 'class="pr-4"', 'class="text-left"', 'left: 0;', 'class="-right-3"']) {
      expect(physical.some((re) => re.test(bad)), bad).toBe(true);
    }
    for (const ok of ['class="ms-2 pe-4 text-start"', 'inset-inline-start: 0;', 'class="leading-tight"']) {
      expect(physical.some((re) => re.test(ok)), ok).toBe(false);
    }
  });
});

describe('colour contrast (SPEC §3, WCAG AA)', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  const color = (name: string) => {
    const m = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
    if (!m) throw new Error(`--color-${name} not found`);
    return m[1];
  };
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a: string, b: string) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };

  it('ink on cream ≥ 4.5:1', () => expect(ratio(color('ink'), color('cream'))).toBeGreaterThanOrEqual(4.5));
  it('muted ink on cream ≥ 4.5:1', () => expect(ratio(color('muted'), color('cream'))).toBeGreaterThanOrEqual(4.5));
  it('button label on accent ≥ 4.5:1', () =>
    expect(ratio(color('on-accent'), color('accent'))).toBeGreaterThanOrEqual(4.5));
  it('accent as text on cream ≥ 4.5:1', () =>
    expect(ratio(color('accent'), color('cream'))).toBeGreaterThanOrEqual(4.5));
  it('the palette is the Architectural Archive one (SPEC §3)', () =>
    expect(['cream', 'ink', 'muted', 'accent', 'on-accent'].map(color)).toEqual([
      '#faf8f3',
      '#101010',
      '#66645e',
      '#c83226',
      '#ffffff',
    ]));
  it('ratio helper matches a known value', () => expect(ratio('#000000', '#ffffff')).toBeCloseTo(21, 5));
});

describe('monospaced labels (SPEC §3)', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  it('Hebrew inside them uses the text face: a Hebrew-only alias leads the stack', () => {
    expect(css).toMatch(/--font-mono:\s*'Hebrew in mono',\s*ui-monospace/);
    const face = css.match(/@font-face\s*{[^}]*'Hebrew in mono'[^}]*}/)?.[0] ?? '';
    expect(face).toContain('noto-sans-hebrew-hebrew-wdth-normal.woff2');
    expect(face).toMatch(/unicode-range:\s*U\+0590-05FF, U\+FB1D-FB4F;/);
  });
});

describe('favicon (the tav mark)', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  const token = (name: string) => css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`))![1].toLowerCase();
  const svg = readFileSync('public/favicon.svg', 'utf8').toLowerCase();
  const fills = [...svg.matchAll(/fill="(#[0-9a-f]{6})"/g)].map((m) => m[1]);

  it('is an ink tile with a cream letter and a brick rule, all from the design tokens', () => {
    expect(fills).toEqual([token('ink'), token('cream'), token('accent')]);
  });
});
