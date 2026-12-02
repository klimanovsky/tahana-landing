import { milestones } from '../config';
import { HERO } from '../data/images';
import { dictFor, languages, type Lang } from '../i18n';
import { formatEventDate } from './dates';
import { fill } from './text';

const langs = Object.keys(languages) as Lang[];

/** The absolute URL of a path under the site's base. */
export function absoluteUrl(site: string | URL, base: string, path = ''): string {
  const root = `/${base.replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
  return new URL(root + path, site).href;
}

/** Canonical URL of a language's page and its hreflang alternates (FR-8); x-default is Hebrew. */
export function pageUrls(site: string | URL, base: string, lang: Lang) {
  const url = (l: Lang) => absoluteUrl(site, base, l === 'he' ? '' : `${l}/`);
  return {
    canonical: url(lang),
    alternates: [...langs.map((l) => ({ hreflang: l, href: url(l) })), { hreflang: 'x-default', href: url('he') }],
  };
}

/** The meta description with the meeting date from config (FR-14). */
export const metaDescription = (lang: Lang): string =>
  fill(dictFor(lang).meta.description, { meeting: formatEventDate(milestones.publicMeeting, lang, 'when') });

/** Alt text of the OG card: the hero photo's alt and the slogan, both shown on the card (FR-14). */
export const ogImageAlt = (lang: Lang): string => {
  const t = dictFor(lang);
  return fill(t.meta.ogImageAlt, { photo: t.photos[HERO], slogan: t.hero.slogan });
};
