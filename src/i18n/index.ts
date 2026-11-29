import { en } from './en';
import { he } from './he';

export const languages = {
  he: { dict: he, dir: 'rtl' },
  en: { dict: en, dir: 'ltr' },
} as const;

export type Lang = keyof typeof languages;
