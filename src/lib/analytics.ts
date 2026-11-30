import type { Lang } from '../i18n';

/** Where a Sign button sits on the page (FR-15). */
export const SIGN_POSITIONS = ['hero', 'petition', 'final', 'sticky'] as const;
export type SignPosition = (typeof SIGN_POSITIONS)[number];

/** The GoatCounter event path for a Sign click. */
export const signEventPath = (position: SignPosition, lang: Lang): string => `sign-click/${position}/${lang}`;

/** The subset of the GoatCounter count.js API we use. */
declare global {
  interface Window {
    goatcounter?: { count?: (vars: { path: string; event: boolean }) => void };
  }
}
