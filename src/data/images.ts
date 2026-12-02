/**
 * Every photo on the site. All were taken by the site's author on 2026-11-29 and
 * carry no caption or credit (SPEC FR-17/18); alt texts live in the translation
 * files under `photos.<id>`. Files are graded masters in src/assets/photos/
 * (scripts/grade-photo.mjs); the tile shape comes from the file's own proportions.
 */
export const photos = {
  'towers-facade': { file: 'towers-facade.jpg' },
  'towers-portrait': { file: 'towers-portrait.jpg' },
  'ramp-lamp': { file: 'ramp-lamp.jpg' },
  'coffered-underpass': { file: 'coffered-underpass.jpg' },
  'colonnade-people': { file: 'colonnade-people.jpg' },
  'ramp-tree': { file: 'ramp-tree.jpg' },
  'bus-ramps': { file: 'bus-ramps.jpg' },
  'vent-tower-buses': { file: 'vent-tower-buses.jpg' },
  'vent-tower': { file: 'vent-tower.jpg' },
  'red-tile-balcony': { file: 'red-tile-balcony.jpg' },
  'red-tile-boxes': { file: 'red-tile-boxes.jpg' },
  'red-wall-palm': { file: 'red-wall-palm.jpg' },
  'mural-facade': { file: 'mural-facade.jpg' },
  'ramp-mural': { file: 'ramp-mural.jpg' },
  'mall-sign': { file: 'mall-sign.jpg' },
  'entrance-sign': { file: 'entrance-sign.jpg' },
  'cinemas-sign': { file: 'cinemas-sign.jpg' },
  'posters-colonnade': { file: 'posters-colonnade.jpg' },
  'empty-arcade': { file: 'empty-arcade.jpg' },
  'arcade-fan': { file: 'arcade-fan.jpg' },
  'tube-light': { file: 'tube-light.jpg' },
  'atrium-lamp': { file: 'atrium-lamp.jpg' },
  'round-window': { file: 'round-window.jpg' },
  'atrium-stair': { file: 'atrium-stair.jpg' },
  'bronze-runner': { file: 'bronze-runner.jpg' },
  'climbers-groceries': { file: 'climbers-groceries.jpg' },
  'skylight-ladder': { file: 'skylight-ladder.jpg' },
} as const satisfies Record<string, { file: string }>;

export type PhotoId = keyof typeof photos;

/** The hero photo (block 1); it is not repeated in the strip. */
export const HERO: PhotoId = 'towers-facade';

/** The photo strip (block 5), in registry order; the page shuffles it. */
export const stripIds = (Object.keys(photos) as PhotoId[]).filter((id) => id !== HERO);
