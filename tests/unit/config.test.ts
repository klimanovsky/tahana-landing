import { describe, expect, it } from 'vitest';
import { PETITION_URL, milestones } from '../../src/config';
import { toRange } from '../../src/lib/dates';

describe('config', () => {
  it('petition URL is an atzuma https URL without a query string or hash', () => {
    const url = new URL(PETITION_URL);
    expect(url.protocol).toBe('https:');
    expect(url.hostname).toBe('atzuma.co.il');
    expect(url.search).toBe('');
    expect(url.hash).toBe('');
  });

  it('every milestone date is valid', () => {
    for (const [id, m] of Object.entries(milestones)) {
      const [start, end] = toRange(m);
      expect(Number.isNaN(start.getTime()), id).toBe(false);
      expect(start <= end, id).toBe(true);
    }
  });

  it('milestones are in chronological order without overlap', () => {
    const ranges = Object.values(milestones).map(toRange);
    for (let i = 1; i < ranges.length; i++) {
      expect(ranges[i - 1][1] < ranges[i][0]).toBe(true);
    }
  });
});

describe('toRange', () => {
  it('rejects impossible calendar dates', () => {
    expect(() => toRange({ kind: 'day', date: '2026-02-30' })).toThrow();
    expect(() => toRange({ kind: 'month-end', year: 2026, month: 13 })).toThrow();
  });

  it('maps each kind to its UTC range', () => {
    const iso = (r: [Date, Date]) => r.map((d) => d.toISOString().slice(0, 10));
    expect(iso(toRange({ kind: 'day', date: '2026-12-16' }))).toEqual(['2026-12-16', '2026-12-16']);
    expect(iso(toRange({ kind: 'month-end', year: 2026, month: 12 }))).toEqual(['2026-12-22', '2026-12-31']);
    expect(iso(toRange({ kind: 'half', year: 2027, half: 1 }))).toEqual(['2027-01-01', '2027-06-30']);
  });
});
