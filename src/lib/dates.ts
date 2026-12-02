import type { Lang } from '../i18n';

/** A date as precise as we know it: an exact day, the end of a month, or a half-year. */
export type EventDate =
  | { kind: 'day'; date: string } // ISO YYYY-MM-DD
  | { kind: 'month-end'; year: number; month: number } // the last 10 days of the month
  | { kind: 'half'; year: number; half: 1 | 2 };

const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const lastDay = (y: number, m: number) => utc(y, m + 1, 0).getUTCDate();

/** The earliest and latest UTC day an `EventDate` can mean. Throws on invalid dates. */
export function toRange(d: EventDate): [Date, Date] {
  switch (d.kind) {
    case 'day': {
      const day = new Date(`${d.date}T00:00:00Z`);
      if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== d.date) {
        throw new RangeError(`Invalid date: ${d.date}`);
      }
      return [day, day];
    }
    case 'month-end': {
      if (!Number.isInteger(d.month) || d.month < 1 || d.month > 12) {
        throw new RangeError(`Invalid month: ${d.month}`);
      }
      const last = lastDay(d.year, d.month);
      return [utc(d.year, d.month, last - 9), utc(d.year, d.month, last)];
    }
    case 'half':
      return d.half === 1
        ? [utc(d.year, 1, 1), utc(d.year, 6, 30)]
        : [utc(d.year, 7, 1), utc(d.year, 12, 31)];
  }
}

/**
 * FR-12: the index of the next milestone, the first whose last possible day
 * (`ends[i]`, null for past entries) has not ended by `now`; -1 once all have.
 */
export function nextIndex(ends: readonly (Date | null)[], now: Date): number {
  const DAY = 86_400_000;
  return ends.findIndex((end) => end !== null && end.getTime() + DAY > now.getTime());
}

/**
 * `label` stands alone ("End of December 2026"); `when` fits mid-sentence
 * ("at the end of December 2026", "בסוף דצמבר 2026").
 */
export function formatEventDate(d: EventDate, lang: Lang, form: 'label' | 'when'): string {
  const [start] = toRange(d);
  const fmt = (opts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(lang === 'he' ? 'he' : 'en-GB', { ...opts, timeZone: 'UTC' }).format(start);
  const year = start.getUTCFullYear();

  if (lang === 'he') {
    switch (d.kind) {
      case 'day':
        return (form === 'when' ? 'ב־' : '') + fmt({ day: 'numeric', month: 'long', year: 'numeric' });
      case 'month-end':
        return `${form === 'when' ? 'ב' : ''}סוף ${fmt({ month: 'long' })} ${year}`;
      case 'half':
        return `${form === 'when' ? 'ב' : 'ה'}מחצית ה${d.half === 1 ? 'ראשונה' : 'שנייה'} של ${year}`;
    }
  }
  switch (d.kind) {
    case 'day':
      return (form === 'when' ? 'on ' : '') + fmt({ day: 'numeric', month: 'long', year: 'numeric' });
    case 'month-end':
      return `${form === 'when' ? 'at the end' : 'End'} of ${fmt({ month: 'long' })} ${year}`;
    case 'half': {
      const half = `${d.half === 1 ? 'first' : 'second'} half of ${year}`;
      return form === 'when' ? `in the ${half}` : half[0].toUpperCase() + half.slice(1);
    }
  }
}
