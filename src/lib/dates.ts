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
