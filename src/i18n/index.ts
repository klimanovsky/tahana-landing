import { en } from './en';
import { he, type Dict } from './he';

export const languages = {
  he: { dict: he, dir: 'rtl', ogLocale: 'he_IL' },
  en: { dict: en, dir: 'ltr', ogLocale: 'en_US' },
} as const;

export type Lang = keyof typeof languages;

/** The dictionary for a language, typed as the shared shape. */
export const dictFor = (lang: Lang): Dict => languages[lang].dict;

export const otherLang = (lang: Lang): Lang => (lang === 'he' ? 'en' : 'he');
