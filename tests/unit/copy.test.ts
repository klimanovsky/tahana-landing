import { describe, expect, it } from 'vitest';
import { PETITION_URL, milestones } from '../../src/config';
import { demands, facts, location, timeline } from '../../src/data/content';
import { sources } from '../../src/data/sources';
import { languages, type Lang } from '../../src/i18n';
import { formatEventDate } from '../../src/lib/dates';
import { fill, leaves, splitAround, wordCount } from '../../src/lib/text';

const langs = Object.keys(languages) as Lang[];
const dict = (lang: Lang) => languages[lang].dict;

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe('translation files', () => {
  it('he and en have identical keys', () => {
    const [he, en] = langs.map((l) => leaves(dict(l)).map(([p]) => p).sort());
    expect(en).toEqual(he);
  });

  it('no string is empty or untrimmed', () => {
    for (const lang of langs) {
      for (const [path, s] of leaves(dict(lang))) {
        expect(s.trim(), `${lang}:${path}`).not.toBe('');
        expect(s, `${lang}:${path}`).toBe(s.trim());
      }
    }
  });

  it('both languages use the same placeholders per key', () => {
    const en = new Map(leaves(dict('en')));
    for (const [path, s] of leaves(dict('he'))) {
      expect(placeholders(en.get(path)!), path).toEqual(placeholders(s));
    }
  });
});

describe('length limits (SPEC §5)', () => {
  for (const lang of langs) {
    const d = dict(lang);
    it(`${lang}: hero ask ≤ 20 words`, () => {
      expect(wordCount(d.hero.ask)).toBeLessThanOrEqual(20);
    });
    it(`${lang}: each fact ≤ 35 words`, () => {
      for (const f of facts) expect(wordCount(d.facts[f.id].text), f.id).toBeLessThanOrEqual(35);
    });
    it(`${lang}: each demand title ≤ 6 words, line ≤ 20`, () => {
      for (const id of demands) {
        expect(wordCount(d.demands.items[id].title), id).toBeLessThanOrEqual(6);
        expect(wordCount(d.demands.items[id].text), id).toBeLessThanOrEqual(20);
      }
    });
    it(`${lang}: each timeline entry ≤ 30 words`, () => {
      for (const e of timeline) expect(wordCount(d.timeline.entries[e.id]), e.id).toBeLessThanOrEqual(30);
    });
  }
});

describe('fact labels (block 2)', () => {
  it('every fact has a one-word label in each language', () => {
    for (const lang of langs) for (const f of facts) expect(wordCount(dict(lang).facts[f.id].label), `${lang} ${f.id}`).toBe(1);
  });
});

describe('hero line (block 1)', () => {
  it('the coordinates match the cited source (Wikipedia, 2026-12-02)', () => {
    expect(location.coordinates).toBe('32°03′21″N 34°46′48″E');
    expect(location.sources).toContain('wikipedia-station');
  });
  it('the years run from the cornerstone to the opening in the timeline', () => {
    const year = (id: string) => timeline.find((e) => e.id === id)!.when;
    expect(location.years).toBe(`${year('cornerstone')}–${year('opening')}`);
  });
});

describe('content structure and sources', () => {
  const sourceIds = Object.keys(sources);

  it('every fact and timeline entry cites at least one known source', () => {
    for (const item of [...facts, ...timeline]) {
      expect(item.sources.length, item.id).toBeGreaterThan(0);
      for (const s of item.sources) expect(sourceIds, `${item.id} → ${s}`).toContain(s);
    }
  });

  it('every source is cited at least once', () => {
    const cited = new Set([...facts, ...timeline].flatMap((item) => item.sources));
    expect(sourceIds.filter((id) => !cited.has(id as never))).toEqual([]);
  });

  it('every source has an https URL and a label in each language', () => {
    for (const [id, s] of Object.entries(sources)) {
      expect(new URL(s.url).protocol, id).toBe('https:');
    }
    for (const lang of langs) expect(Object.keys(dict(lang).sources).sort()).toEqual([...sourceIds].sort());
  });

  it('content ids and translation keys match one to one', () => {
    for (const lang of langs) {
      const d = dict(lang);
      expect(Object.keys(d.facts).sort()).toEqual(facts.map((f) => f.id).sort());
      expect(Object.keys(d.demands.items).sort()).toEqual([...demands].sort());
      expect(Object.keys(d.timeline.entries).sort()).toEqual(timeline.map((e) => e.id).sort());
    }
  });

  it('the timeline is chronological and ends with every config milestone', () => {
    const years = timeline.flatMap((e) => (typeof e.when === 'number' ? [e.when] : []));
    expect(years).toEqual([...years].sort((a, b) => a - b));
    const upcoming = timeline.filter((e) => typeof e.when === 'string').map((e) => e.when);
    expect(upcoming).toEqual(Object.keys(milestones));
    expect(timeline.slice(-upcoming.length).map((e) => e.when)).toEqual(upcoming);
  });
});

describe('copy has no hard-coded config values', () => {
  const formatted = langs.flatMap((lang) =>
    Object.values(milestones).flatMap((m) => [
      formatEventDate(m, lang, 'label'),
      formatEventDate(m, lang, 'when'),
    ]),
  );

  for (const lang of langs) {
    it(`${lang}: no upcoming date or petition URL in any string`, () => {
      for (const [path, s] of leaves(dict(lang))) {
        expect(s, path).not.toMatch(/atzuma\.co\.il/);
        expect(s, path).not.toContain(PETITION_URL);
        expect(s, path).not.toMatch(/\b20(2[6-9]|[3-9]\d)\b/);
        for (const f of formatted) expect(s.toLowerCase(), path).not.toContain(f.toLowerCase());
      }
    });
  }
});

describe('formatEventDate', () => {
  const { publicMeeting, committee, rampsDemolition } = milestones;
  it.each([
    [publicMeeting, 'en', 'label', '16 December 2026'],
    [publicMeeting, 'en', 'when', 'on 16 December 2026'],
    [publicMeeting, 'he', 'label', '16 בדצמבר 2026'],
    [publicMeeting, 'he', 'when', 'ב־16 בדצמבר 2026'],
    [committee, 'en', 'label', 'End of December 2026'],
    [committee, 'en', 'when', 'at the end of December 2026'],
    [committee, 'he', 'label', 'סוף דצמבר 2026'],
    [committee, 'he', 'when', 'בסוף דצמבר 2026'],
    [rampsDemolition, 'en', 'label', 'First half of 2027'],
    [rampsDemolition, 'en', 'when', 'in the first half of 2027'],
    [rampsDemolition, 'he', 'label', 'המחצית הראשונה של 2027'],
    [rampsDemolition, 'he', 'when', 'במחצית הראשונה של 2027'],
  ] as const)('%o %s %s → %s', (d, lang, form, expected) => {
    expect(formatEventDate(d, lang, form)).toBe(expected);
  });
});

describe('text helpers', () => {
  it('fill replaces placeholders and rejects missing ones', () => {
    expect(fill('a {x} b {y}', { x: '1', y: '2' })).toBe('a 1 b 2');
    expect(() => fill('a {x}', {})).toThrow(/x/);
  });

  it('wordCount splits on whitespace', () => {
    expect(wordCount('  one two\nthree  ')).toBe(3);
    expect(wordCount('כ־230 אלף מ"ר')).toBe(3);
  });
});

describe('splitAround', () => {
  it('splits a string around the first occurrence of a fragment', () => {
    expect(splitAround('מקלט ל־16,000 איש', '16,000')).toEqual(['מקלט ל־', '16,000', ' איש']);
    expect(splitAround('no match', '16,000')).toEqual(['no match', '', '']);
  });
});
