import { describe, expect, it } from 'vitest';
import { milestones } from '../../src/config';
import { nextIndex, toRange } from '../../src/lib/dates';

/** The timeline's end days: null for past years, the last possible day for milestones. */
const ends = [null, null, ...Object.values(milestones).map((m) => toRange(m)[1])];
const at = (iso: string) => new Date(iso);

describe('nextIndex (FR-12: the timeline focus)', () => {
  it('picks the 16 December meeting before it happens', () => {
    expect(nextIndex(ends, at('2026-12-02T10:00:00Z'))).toBe(2);
  });
  it('keeps the meeting in focus for the whole day', () => {
    expect(nextIndex(ends, at('2026-12-16T23:59:00Z'))).toBe(2);
  });
  it('moves on to the committee the day after', () => {
    expect(nextIndex(ends, at('2026-12-17T00:00:00Z'))).toBe(3);
  });
  it('then to the ramps, which may happen until the end of June 2027', () => {
    expect(nextIndex(ends, at('2027-01-01T00:00:00Z'))).toBe(4);
    expect(nextIndex(ends, at('2027-06-30T12:00:00Z'))).toBe(4);
  });
  it('returns -1 once every milestone has passed', () => {
    expect(nextIndex(ends, at('2027-07-01T00:00:00Z'))).toBe(-1);
  });
  it('ignores past entries even when they come after a milestone', () => {
    expect(nextIndex([at('2026-12-16T00:00:00Z'), null], at('2026-12-20T00:00:00Z'))).toBe(-1);
  });
});
