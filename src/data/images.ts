/** Licences we accept for photos, with their canonical deeds. */
export const LICENCES = {
  'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
} as const;
export type Licence = keyof typeof LICENCES;

export interface PhotoCredit {
  /** File name in src/assets/photos/ (graded master, see scripts/grade-photo.mjs). */
  file: string;
  author: string;
  licence: Licence;
  licenceUrl: string;
  /** The page where the licence was checked. */
  sourceUrl: string;
  /** The collection it came from, shown as "via …". */
  via: string;
}

/**
 * Every photo on the site. Alt texts live in the translation files under
 * `photos.<id>`; licences were checked on each source page on 2026-11-30.
 */
export const photos = {
  'station-aerial': {
    file: 'station-aerial.jpg',
    author: 'Chezki Mozes',
    licence: 'CC BY-SA 4.0',
    licenceUrl: LICENCES['CC BY-SA 4.0'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tel_Aviv_Central_Bus_Station_7.jpg',
    via: 'Wikimedia Commons',
  },
  'atrium-ramps': {
    file: 'atrium-ramps.jpg',
    author: 'Shaula Haitner',
    licence: 'CC BY 2.5',
    licenceUrl: LICENCES['CC BY 2.5'],
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:PikiWiki_Israel_44708_The_Central_Bus_Station_Of_Tel_Aviv.JPG',
    via: 'PikiWiki',
  },
} as const satisfies Record<string, PhotoCredit>;

export type PhotoId = keyof typeof photos;
