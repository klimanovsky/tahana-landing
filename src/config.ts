import type { EventDate } from './lib/dates';

/** The only place the petition URL lives (FR-4). UTM parameters are never appended. */
export const PETITION_URL = 'https://atzuma.co.il/sign/15BI0I-1';

/**
 * GoatCounter site code (FR-15): the `<code>` in `<code>.goatcounter.com`.
 * Analytics is off while it is null; setting it turns the script and the
 * sign-click events on.
 */
export const GOATCOUNTER_CODE: string | null = null;

/** When every link in `src/data/sources.ts` was last checked (ISO). */
export const SOURCES_ACCESSED = '2026-11-30';

/** Upcoming milestones, in chronological order. */
export const milestones = {
  publicMeeting: { kind: 'day', date: '2026-12-16' },
  committee: { kind: 'month-end', year: 2026, month: 12 },
  rampsDemolition: { kind: 'half', year: 2027, half: 1 },
} as const satisfies Record<string, EventDate>;
