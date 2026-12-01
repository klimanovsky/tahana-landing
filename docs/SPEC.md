# Tahana Merkazit petition landing: specification

Status: draft v1, 2026-11-29. Launch target: **6 December 2026**.

## 1. Goal
- **Primary goal:** the visitor reaches a "Sign" button and goes to the
  petition on atzuma.co.il. The success metric is clicks on "Sign" as a share
  of visits.
- **Secondary goal:** a short, minimal introduction to the building itself:
  its origin, construction, peak, decline, current state and possible futures.
  The site may outlive the petition.
- Traffic is mostly mobile and comes from ads and social networks.

## 2. Audiences
| Audience | Language | What matters to them |
|---|---|---|
| The Israeli public (one group, no split by neighbourhood or community) | Hebrew | What is asked, by when, why it matters to the city, the 16,000-person shelter, culture in the south of the city |
| International audience (brutalism fans, diaspora, architecture media) | English | A world-known Ram Karmi megastructure, precedents (Preston, Mäusebunker), how to sign a Hebrew-only form |
| Journalists and decision-makers | Both | Exact facts, dates, the 5 demands, sources, a contact |

## 3. Tone and visual style
- **Tone:** calm and documentary. Facts, numbers and dates with sources. The
  call to action appears only in the slogan and on the buttons.
- **Palette:** cream `#F1EADA` background, near-black `#101010` text, one strong
  accent for buttons and highlighter marks: signal orange `#FF5A1F` with an ink
  label (6.1:1), decided 2026-11-30. Text contrast is at least 4.5:1.
- **Type:** a heavy condensed display face for slogans and headings, with a
  matching Hebrew design; a calm grotesque at large reading size for text. Both
  are self-hosted. Decided 2026-11-30: Noto Sans Hebrew (OFL, Fontsource
  variable font with width and weight axes): ExtraCondensed Black for display,
  regular width for text, one family for Hebrew and Latin.
- **Imagery:** muted, slightly desaturated concrete photos; archival photos in
  black-and-white or sepia; thin grid rules; a few hand-drawn marks (an arrow
  towards the button, a circled "16,000").
- See `docs/references/ANALYSIS.md` for the reasoning.

## 4. Page structure (same order in both languages)
| # | Block | Content | Release |
|---|---|---|---|
| 1 | Hero | Full-bleed station photo; slogan ("Buses out. Building stays."); one-line ask; deadline (16 Dec 2026 meeting, planning committee at the end of December); **Sign** | MVP |
| 2 | The petition in brief | 3 facts: (a) a world-known Ram Karmi megastructure, (b) culture already lives here (theatres in 2019, Yung Yiddish library), (c) a shelter for 16,000 people. Then the 5 demands as short titles with one line each | MVP |
| 3 | **Sign** (2nd) | Button, plus a link to the full petition text on atzuma | MVP |
| 4 | History timeline | 1965 Karmi's plan → 1967 construction begins → 1993 opening → peak and decline → 2019 theatres and studios → 2025 shelter reopened → 16 Dec 2026 public meeting → end of Dec 2026 committee → H1 2027 ramps demolished | MVP |
| 5 | Then / now gallery | Archival and current photos in pairs | After launch |
| 6 | The future | Reuse ideas (student proposals), precedents (Preston, Mäusebunker, the Tel Aviv fish-market building), one video with the "focus" effect | After launch |
| 7 | **Sign** (3rd) | Closing slogan and button | MVP |
| 8 | Footer | Photo credits (CC attribution), sources, language switch | MVP |

## 5. Content rules
- **Petition text:** ultra-short on the page (block 2). The full text lives on
  atzuma, and the page links to it.
- **Informational text:** Claude drafts it in EN and HE from public sources,
  with a source for every fact. The user checks the facts and the Hebrew before
  publishing.
- **Length limits:** hero ask ≤ 20 words; each fact ≤ 35 words; each demand
  title ≤ 6 words plus a line ≤ 20 words; each timeline entry ≤ 30 words.
- All copy lives in the repo in per-language translation files. There is no
  CMS.
- **Photos:** CC photos from the petition's credit list, the user's own current
  photos, archival photos (which must be found and licence-checked), and video.
  Each image needs a credit, a licence and alt text in both languages.

## 6. Functional requirements
### 6.1 Sign buttons
- FR-1. There are three inline Sign buttons (blocks 1, 3 and 7). Each one links
  to the configured atzuma URL **in the same tab** (no `target="_blank"`).
- FR-2. A sticky compact Sign button (a bottom bar on mobile, in the header on
  desktop) appears once the hero button has scrolled out of view. It is hidden
  whenever any inline Sign button is visible.
- FR-3. On a phone, the hero button is visible on the first screen without
  scrolling (viewports 360×640 and larger).
- FR-4. The atzuma URL, `https://atzuma.co.il/sign/15BI0I-1`, is defined once
  in config. UTM parameters are **not** forwarded to atzuma.
- FR-5. **English only, desktop only:** hovering over a Sign button, or focusing
  it with the keyboard, shows a hint: "The form is in Hebrew: enter your full
  name (שם מלא), then your email (כתובת אימייל), then press «חתימה על העצומה»."
  The hint appears only when the pointer can hover (`hover: hover` and
  `pointer: fine`). Nothing is shown on touch devices. The Hebrew page has no
  hint.

### 6.2 Languages and URLs
- FR-6. Hebrew is at `/` (`lang="he" dir="rtl"`) and English at `/en/`
  (`lang="en" dir="ltr"`). There is no automatic language detection and no
  redirect.
- FR-7. The header has a language switch (עב / EN) that links to the same page
  in the other language.
- FR-8. Every page has `hreflang` links for he, en and x-default (Hebrew), plus
  a canonical URL.
- FR-9. The MVP is hosted at `https://tahana-tarbutit-hadasha.github.io/`
  (GitHub Pages organisation site, served from the root, no Astro `base`).
  All links and assets respect `import.meta.env.BASE_URL`. A custom domain can be added later
  without code changes beyond config.

### 6.3 Scroll effects
All effects work with native scrolling: no scroll-jacking and no horizontal
scrolling driven by vertical scroll. Under `prefers-reduced-motion: reduce`,
every effect is off and the content is shown in its final state.
- FR-10. **Hero sheet:** the hero photo is `position: sticky`. The cream sheet
  with the slogan and button scrolls up over it. On mobile the sheet starts
  inside the first screen, so FR-3 holds. CSS only.
- FR-11. **Block reveal:** blocks and photos fade and slide in once when they
  enter the viewport (≤ 400 ms). Hand-drawn marks "draw" themselves. Text
  stays readable even without JS.
- FR-12. **Timeline:** a vertical line fills as you scroll, and the entry
  nearest the centre of the screen is highlighted. It is mirrored in RTL.
- FR-13. **Video focus (after launch):** when the video is in the centre of the
  viewport, the page background darkens and the video goes from tinted to full
  colour. It is triggered by scroll position (IntersectionObserver), never by
  hover. The video is muted, has a poster image, loads lazily, and is
  paused under reduced motion.

### 6.4 Social preview
- FR-14. Each language has its own Open Graph / Twitter card: a 1200×630 image
  (station photo plus slogan in that language), a title, and a description
  that includes the deadline. It also sets `og:locale` (he_IL / en_US).
  Previews are checked in WhatsApp, Facebook, X and Telegram.

### 6.5 Analytics
- FR-15. Cookieless analytics (GoatCounter by default; Cloudflare Web Analytics
  is the alternative). No consent banner. It tracks page views, referrers, UTM
  campaigns, and a `sign-click` event labelled with the button's position
  (`hero`, `petition`, `final`, `sticky`) and the language.
  At launch analytics is off: no GoatCounter site exists yet, so no script
  is rendered until `GOATCOUNTER_CODE` is set in `src/config.ts`.
- FR-16. Analytics must never delay or block navigation to atzuma.

## 7. Non-functional requirements
- **Speed:** Lighthouse mobile performance ≥ 90; LCP ≤ 2.5 s and CLS ≤ 0.1 on
  simulated 4G; JS shipped ≤ 30 KB gzip excluding analytics; hero image ≤ 200
  KB in AVIF/WebP via `astro:assets` with responsive sizes; fonts subset to
  Hebrew and Latin, `font-display: swap`, and the display font preloaded.
- **SEO:** a unique title and description per language, `sitemap.xml`,
  `robots.txt`, semantic headings (one `h1` per page), and the hreflang and
  canonical tags from FR-8. Lighthouse SEO ≥ 95.
- **Accessibility (basic minimum):** semantic HTML and landmarks; text contrast
  AA; alt text on every meaningful image; every button reachable and visible
  by keyboard with a focus ring; reduced motion respected; correct
  `lang`/`dir`. Playwright runs axe on every page and fails on any violation
  (decided 2026-11-29). There is no accessibility statement in the MVP (see
  open questions).
- **RTL:** Tailwind logical utilities only (`ms-`/`me-`, `ps-`/`pe-`,
  `start`/`end`; no `left`/`right`). Arrows, hand-drawn marks and the timeline
  are mirrored. Mixed Hebrew and English strings (names, numbers, dates) render
  correctly, with `<bdi>` where needed.
- **Browsers:** the last 2 versions of Safari iOS, Chrome Android, Chrome,
  Firefox, Safari and Edge. No horizontal overflow at a 360 px width.
- **Stack:** Astro 6, Tailwind CSS v4, a static build, deployed to GitHub Pages
  by GitHub Actions. The repo is public. No secrets in the repo.
- **Process:** TDD. Vitest for logic (i18n key parity between he and en, the
  URL/base helpers, config validation); Playwright for behaviour (FR-1 to
  FR-12, on mobile and desktop projects, with reduced motion emulated);
  Lighthouse CI with the thresholds above. Deploy runs only when every check
  is green.

## 8. Acceptance criteria (MVP, live by 6 Dec 2026)
1. `/` (Hebrew, RTL) and `/en/` (English) are live on GitHub Pages over HTTPS.
2. Blocks 1, 2, 3, 4, 7 and 8 are present in both languages, with reviewed
   facts and sources.
3. Each page has 3 inline Sign buttons plus the sticky one. All go to the real
   atzuma URL in the same tab. The hero button is visible on a 360×640 screen
   without scrolling.
4. The English hover hint works on desktop and is absent on touch devices and
   on the Hebrew page.
5. The hero sheet, block reveal and timeline effects work. With reduced motion
   on, everything is static and readable.
6. The language switch, hreflang and canonical tags are correct. The OG
   previews show the right image and text per language in WhatsApp and
   Facebook.
7. Analytics records page views and `sign-click` events with their position.
   Deferred at launch (2026-12-01) until the GoatCounter site code exists.
8. Lighthouse mobile: performance ≥ 90 and SEO ≥ 95. No horizontal overflow at
   360 px.
9. The CI pipeline runs Vitest, Playwright and Lighthouse, and deploys only when
   they are green.
10. Photo credits and licences are listed for every image used.

**After launch:** block 5 (then/now gallery) and block 6 (the future, with the
video focus effect).

## 9. Out of scope
- Our own signature form or any collection of personal data. The page only
  links to atzuma.
- A signature counter.
- A CMS, blog or news section.
- Donations and newsletters.
- A share block (people share from atzuma).
- Hover-only behaviour on mobile; scroll-jacking; horizontal timelines; custom
  cursors.
- Cookies, a consent banner, and ad pixels.
- UTM forwarding to atzuma.
- What happens to the site after the petition closes (not considered for now).

## 10. Open questions
1. ~~The initiative group's name and contact email for the footer.~~ Decided
   2026-12-01: neither; the footer has no group name and no contact link.
2. ~~The final slogan and hero ask in Hebrew and English.~~ Decided
   2026-12-01: the current copy in `src/i18n/` is final.
3. ~~`petition-en.pdf` has the "A shelter for 16,000 people" paragraph twice,
   in two versions. Which one is canonical?~~ Decided 2026-12-01: the current
   `facts.shelter` text on the site is canonical.
4. ~~The accent colour and the font pair.~~ Decided 2026-11-30: Noto Sans
   Hebrew (ExtraCondensed Black + regular) and signal orange `#FF5A1F` (see §3).
5. Archival photos: sources and licences. Whether the user's own photos and
   video are ready, and when.
6. Accessibility: Israeli regulations (IS 5568 / WCAG AA) may apply to public
   websites. Axe checks are in (2026-11-29); confirm whether an accessibility
   statement is needed.
7. Whether to add a custom domain later.
8. What the site becomes after the petition closes.
