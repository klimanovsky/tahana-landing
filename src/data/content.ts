import type { milestones } from '../config';
import { citationOrder } from '../lib/citations';
import { sources, type SourceId } from './sources';

/**
 * Language-neutral structure of the page: order, years and sources.
 * The text for each id lives in the translation files.
 */

/**
 * Block 1, the monospaced line on the hero sheet: the station's position as given by
 * the cited source (checked 2026-12-02), and the years from cornerstone to opening
 * (sourced in the timeline).
 */
export const location = {
  coordinates: '32°03′21″N 34°46′48″E',
  years: '1967–1993',
  sources: ['wikipedia-station'],
} as const satisfies { coordinates: string; years: string; sources: readonly SourceId[] };

/** Block 2: the three facts. */
export const facts = [
  { id: 'landmark', sources: ['wikipedia-karmi', 'ynet-karmi', 'globes-2021', 'aa-karmi'] },
  { id: 'culture', sources: ['calcalist-2019', 'yung-yiddish'] },
  { id: 'shelter', sources: ['mako-2025', 'forward-2026'] },
] as const satisfies readonly { id: string; sources: readonly SourceId[] }[];

/** Block 2: the five demands, in petition order. Source: the petition itself. */
export const demands = ['policy', 'study', 'heritage', 'competition', 'residents'] as const;

/**
 * Block 4. `when` is a year for past events, or a key of `milestones` in
 * `src/config.ts` for upcoming ones (their dates are formatted from config).
 */
export const timeline = [
  { id: 'plan', when: 1965, sources: ['calcalist-2020'] },
  { id: 'cornerstone', when: 1967, sources: ['calcalist-2020', 'globes-2021'] },
  { id: 'restart', when: 1987, sources: ['calcalist-2020'] },
  { id: 'opening', when: 1993, sources: ['calcalist-2020', 'globes-2021'] },
  { id: 'peak', when: 2008, sources: ['wikipedia-station'] },
  { id: 'theatres', when: 2019, sources: ['calcalist-2019'] },
  { id: 'closure', when: 2021, sources: ['wikipedia-station', 'maariv-2021'] },
  { id: 'shelter', when: 2025, sources: ['mako-2025', 'ice-2026'] },
  { id: 'policy', when: 2026, sources: ['city-policy'] },
  { id: 'publicMeeting', when: 'publicMeeting', sources: ['city-policy'] },
  { id: 'committee', when: 'committee', sources: ['city-policy'] },
  { id: 'rampsDemolition', when: 'rampsDemolition', sources: ['ice-2026'] },
] as const satisfies readonly {
  id: string;
  when: number | keyof typeof milestones;
  sources: readonly SourceId[];
}[];

/** Source ids in the order their numbers are assigned: facts, then the timeline (page order). */
export const sourceOrder = citationOrder(
  [...facts.map((f) => f.sources), ...timeline.map((e) => e.sources)],
  Object.keys(sources) as SourceId[],
);
