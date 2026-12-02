# Tahana Merkazit petition landing: specification

Status: draft v2.6, 2026-12-02. Launch target: **6 December 2026**.

v2.5 merges the "Architectural Archive" design revision (Lovable draft v2.4,
kept in `docs/lovable/` as a reference) with the decisions already made in v1.
Where the two differ, this file wins. v2.6 replaces the CC photos with the
user's own photos (hero and block 5), shown without captions or credits.

## 1. Goal
- **Primary goal:** the visitor reaches a "Sign" button and goes to the
  petition on atzuma.co.il. The success metric is clicks on "Sign" as a share
  of visits.
- **Secondary goal:** a minimal, monumental introduction to the building
  itself: its origin, construction, peak, decline, cultural life and
  architectural significance.
- **Autonomous site:** it outlives the campaign deadlines without manual
  upkeep (see §5).
- Traffic is mostly mobile and comes from ads, social networks and community
  shares.

## 2. Audiences
| Audience | Language | What matters to them |
|---|---|---|
| The Israeli public (one group, no split by neighbourhood or community) | Hebrew | What is asked, why it matters to the city, the 16,000-person shelter, living culture in the south of the city, a simple path to sign |
| International audience (brutalism fans, diaspora, architecture media) | English | A world-known Ram Karmi megastructure, precedents (Preston, Mäusebunker), how to sign a Hebrew-only form |
| Journalists and decision-makers | Both | Exact facts, the timeline, the 5 demands, sources |

## 3. Tone and visual style
Direction: **Architectural Archive** (confirmed 2026-12-01, revised in
2026-12-02). See `docs/references/ANALYSIS.md` for the reasoning.
- **Tone:** calm, architectural and documentary. Facts, numbers and dates
  with sources, monospaced technical labels (coordinates, numbering, years).
  The call to action appears only in the slogans and on the buttons.
- **Palette:** light stone `#FAF8F3` background, near-black `#101010` text,
  muted `#66645E` for secondary text, one accent: brick red `#C83226` with a
  white label (5.3:1) for Sign buttons, the timeline's focus card and key
  figures. Hairline rules in ink at 15 % opacity. Text contrast is at least
  4.5:1.
- **Type:** Noto Sans Hebrew (OFL, Fontsource variable font with width and
  weight axes), self-hosted: ExtraCondensed Black for slogans and headings,
  regular width for text, one family for Hebrew and Latin (decided
  2026-11-30). Technical labels use the system monospace stack (no download).
- **Rhythm:** generous whitespace between sections (120–160 px on desktop),
  thick ink rules under section headings, a Swiss-style grid.
- **Imagery and motion:** muted brutalist photography; archival photos in
  black-and-white or sepia. No hand-drawn marks. After launch: silent ambient
  video loops as spatial pauses and photo fragments in the page margins.

## 4. Page structure (same order in both languages)
| # | Block | Content | Release |
|---|---|---|---|
| 1 | Hero | Full-bleed station photo flush to the top edge; floating language switch over the photo; a stone sheet over the photo with a monospaced line (coordinates, "Ram Karmi · 1967–1993", a `[Photos ↗]` / `[צילומים ↖]` chip to block 5), the title, the slogan, the one-line ask and **Sign** | MVP |
| 2 | The petition in brief | Lead paragraph; 3 facts as a numbered 01/02/03 strip: (01) a world-known Ram Karmi megastructure, (02) culture already lives here, (03) a shelter for 16,000 people. Then the 5 demands as numbered cards | MVP |
| 3 | Ambient video pause | A full-width silent loop of the station's light and ramps, with wide margins | After launch |
| 4 | History timeline | Typographic horizontal timeline (no photos), opened on the nearest upcoming milestone; scrolls back into history and forward to the next steps | MVP |
| 5 | Photos | Horizontal filmstrip of archival and current photos in random order, with a fullscreen lightbox | MVP (with the photos we have); more photos and margin fragments after launch |
| 6 | Videos | Horizontal carousel of curated documentaries and news reports | After launch |
| 7 | Final call | Closing slogan, **Sign**, a link to the full petition text on atzuma | MVP |
| 8 | Footer | Sources, photo credits when a third-party photo is used, language switch | MVP |

## 5. Content rules
- **Autonomous site:** no countdowns, status badges or widgets that need
  manual updates or go stale once a date passes. Upcoming dates appear only in
  the timeline, which picks its focus from the current date.
- **Petition text:** ultra-short on the page (blocks 2 and 7). The full text
  lives on atzuma, and the page links to it.
- **Informational text:** Claude drafts it in EN and HE from public sources,
  with a source for every fact. The user checks the facts and the Hebrew before
  publishing. The copy in `src/i18n/` is final (2026-12-01); the design
  revision adds labels but does not rewrite it.
- **Length limits:** hero ask ≤ 20 words; each fact ≤ 35 words; each demand
  title ≤ 6 words plus a line ≤ 20 words; each timeline entry ≤ 30 words.
- All copy lives in the repo in per-language translation files. There is no
  CMS.
- **Photos:** CC photos from the petition's credit list, the user's own current
  photos, archival photos (which must be found and licence-checked), and video.
  Each image needs alt text in both languages. Third-party images also need a
  credit and a licence; the user's own photos carry neither (decided
  2026-12-02). Murals by other artists appear only as part of a wider view of
  the building, never as close-ups.

## 6. Functional requirements
### 6.1 Sign buttons
- FR-1. There are two inline Sign buttons (blocks 1 and 7). Each one links
  to the configured atzuma URL **in the same tab** (no `target="_blank"`).
  They carry no figures or badges.
- FR-2. **Smart sticky Sign bar**, shown only after the hero button has
  scrolled out of view and hidden whenever any inline Sign button is visible:
  - desktop (≥ 48rem): a top bar with the project title and a compact button.
    It appears only while scrolling up and hides on scrolling down, so it never
    covers what is being read;
  - mobile (< 48rem): a bottom bar with a full-width button, shown once the
    hero has been passed.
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
- FR-7. A language switch (`[עב]` / `[EN]`) floats over the top inline-end
  corner of the hero photo, with no separate navigation bar, and links to the
  same page in the other language. The footer repeats it.
- FR-8. Every page has `hreflang` links for he, en and x-default (Hebrew), plus
  a canonical URL.
- FR-9. The MVP is hosted at `https://tahana-tarbutit-hadasha.github.io/`
  (GitHub Pages organisation site, served from the root, no Astro `base`).
  All links and assets respect `import.meta.env.BASE_URL`. A custom domain can be added later
  without code changes beyond config.
- FR-9b. Full RTL mirroring: grid flow, numbering order, arrows and the axis
  of every horizontal track (timeline, photos) follow the reading direction.

### 6.3 Scroll effects and the timeline
All effects work with native scrolling: no scroll-jacking and no horizontal
scrolling driven by vertical scroll. Under `prefers-reduced-motion: reduce`,
every effect is off and the content is shown in its final state.
- FR-10. **Hero sheet:** the hero photo is `position: sticky; top: 0` (70–75vh
  on desktop). The stone sheet with the slogan and button overlaps its lower
  part and scrolls up over it. On mobile the sheet starts inside the first
  screen, so FR-3 holds. CSS only.
- FR-11. **Block reveal:** blocks and photos fade and slide in once when they
  enter the viewport (≤ 400 ms). Text stays readable even without JS. After
  launch: photo fragments in the page margins reveal the same way.
- FR-12. **Timeline:** a horizontal track of typographic cards in
  chronological order (no photos), with CSS scroll snap and previous/next
  buttons.
  - The focus card is the nearest upcoming milestone from `src/config.ts`
    (now the 16 December 2026 public briefing), framed in the accent. It is
    picked from the current date in the browser, so it moves on by itself;
    without JS the build date decides. Once every milestone has passed, the
    last entry is the focus.
  - The track opens scrolled to the focus card, without moving the page.
    From there the visitor scrolls back into history or forward to the next
    steps. Past, focus and future cards look different.
  - Without JS the track is a plain scrollable row and the buttons are hidden.
- FR-12b. The hero's photos chip jumps to block 5 (`#photos`).

### 6.4 Photos (block 5)
- FR-17. **Filmstrip:** a horizontal scroll-snap track of 20–30 photos in one
  height band; each tile keeps its photo's own proportions (4:3 or 3:4,
  uncropped). The user's own photos have no captions; the hero photo is not
  repeated in the strip.
  - The order is shuffled (Fisher–Yates) on every visit before the strip is
    shown, with no layout shift (CLS ≤ 0.05).
  - Without JS the strip is visible in registry order, and each photo links to
    its large version.
- FR-18. **Lightbox:** tapping a photo opens it fullscreen in a modal dialog
  without leaving the page.
  - It shows a counter (`[ 05 / 12 ]`), a close button, the uncropped image
    (≤ 85vh) and previous/next; no caption or credit for the user's own photos.
  - It closes with the button, a backdrop click, a swipe down or `Esc`.
    Focus returns to the photo and the page keeps its scroll position.

### 6.5 Video (after launch)
- FR-19. **Ambient pauses (block 3):** a full-width silent loop
  (`autoplay loop muted playsinline`) with a poster, lazy-loaded, paused under
  reduced motion.
- FR-20. **Video carousel (block 6):** a horizontal snap track of curated
  YouTube videos. Each card loads only a poster until it is activated, with
  `youtube-nocookie.com`. The card in view may play a muted preview with a
  clear unmute control and a link to the full video.

### 6.6 Social preview
- FR-14. Each language has its own Open Graph / Twitter card: a 1200×630 image
  (station photo plus slogan in that language), a title, and a description
  that includes the deadline. It also sets `og:locale` (he_IL / en_US).
  Previews are checked in WhatsApp, Facebook, X and Telegram.

### 6.7 Analytics
- FR-15. Cookieless analytics (GoatCounter by default; Cloudflare Web Analytics
  is the alternative). No consent banner. It tracks page views, referrers, UTM
  campaigns, and a `sign-click` event labelled with the button's position
  (`hero`, `final`, `sticky`) and the language; later also `photos-open` and
  `video-play`.
  At launch analytics is off: no GoatCounter site exists yet, so no script
  is rendered until `GOATCOUNTER_CODE` is set in `src/config.ts`.
- FR-16. Analytics must never delay or block navigation to atzuma.

## 7. Non-functional requirements
- **Speed:** Lighthouse mobile performance ≥ 90; LCP ≤ 2.5 s and CLS ≤ 0.1 on
  simulated 4G; JS shipped ≤ 30 KB gzip excluding analytics; hero image ≤ 200
  KB in AVIF/WebP via `astro:assets` with responsive sizes; fonts subset to
  Hebrew and Latin, `font-display: swap`, and the display font preloaded.
  No third-party embeds load before the visitor asks for them.
- **SEO:** a unique title and description per language, `sitemap.xml`,
  `robots.txt`, semantic headings (one `h1` per page), and the hreflang and
  canonical tags from FR-8. Lighthouse SEO ≥ 95.
- **Accessibility (basic minimum):** semantic HTML and landmarks; text contrast
  AA; alt text on every meaningful image; every control reachable and visible
  by keyboard with a focus ring, including on dark sections; scrollable
  tracks are focusable; the lightbox traps and returns focus; reduced motion
  respected; correct `lang`/`dir`. Playwright runs axe on every page and fails
  on any violation (decided 2026-11-29). There is no accessibility statement
  in the MVP (see open questions).
- **RTL:** Tailwind logical utilities only (`ms-`/`me-`, `ps-`/`pe-`,
  `start`/`end`; no `left`/`right`). Arrows, horizontal tracks and the
  timeline are mirrored. Mixed Hebrew and English strings (names, numbers,
  dates) render correctly, with `<bdi>` where needed.
- **Browsers:** the last 2 versions of Safari iOS, Chrome Android, Chrome,
  Firefox, Safari and Edge. No horizontal overflow at a 360 px width.
- **Stack:** Astro 6, Tailwind CSS v4, a static build, deployed to GitHub Pages
  by GitHub Actions. The repo is public. No secrets in the repo.
- **Process:** TDD. Vitest for logic (i18n key parity between he and en, the
  URL/base helpers, date and shuffle helpers, config validation); Playwright
  for behaviour (FR-1 to FR-18, on mobile and desktop projects, with reduced
  motion emulated and JS disabled); Lighthouse CI with the thresholds above.
  Deploy runs only when every check is green.

## 8. Acceptance criteria (MVP, live by 6 Dec 2026)
1. `/` (Hebrew, RTL) and `/en/` (English) are live on GitHub Pages over HTTPS.
2. Blocks 1, 2, 4, 5, 7 and 8 are present in both languages in the
   Architectural Archive style, with reviewed facts and sources.
3. Each page has 2 inline Sign buttons plus the sticky one. All go to the real
   atzuma URL in the same tab. The hero button is visible on a 360×640 screen
   without scrolling.
4. The English hover hint works on desktop and is absent on touch devices and
   on the Hebrew page.
5. The hero photo is sticky and flush to the top, with the floating language
   switch. The sticky bar appears only on scrolling up on desktop and after
   the hero on mobile, and never over an inline Sign button.
6. The timeline opens on the nearest upcoming milestone and scrolls both ways.
   The photo strip shuffles on load and opens in a lightbox without leaving
   the page.
7. With reduced motion on, everything is static and readable; without JS,
   every block is readable and every Sign button works.
8. The language switch, hreflang and canonical tags are correct. The OG
   previews show the right image and text per language in WhatsApp and
   Facebook.
9. No countdowns or status widgets that go stale after the December dates.
10. Analytics records page views and `sign-click` events with their position.
    Deferred at launch (2026-12-01) until the GoatCounter site code exists.
11. Lighthouse mobile: performance ≥ 90 and SEO ≥ 95. No horizontal overflow at
    360 px.
12. The CI pipeline runs Vitest, Playwright and Lighthouse, and deploys only when
    they are green.
13. Every third-party image has a credit and a licence; the user's own photos
    have alt text in both languages and no credit.

**After launch:** blocks 3 and 6 (FR-19, FR-20), more photos in block 5 and
the margin photo fragments (FR-11).

## 9. Out of scope
- Our own signature form or any collection of personal data. The page only
  links to atzuma.
- A signature counter, and any figure on the Sign buttons.
- A CMS, blog or news section.
- Donations and newsletters.
- A share block (people share from atzuma).
- Hover-only behaviour on mobile; scroll-jacking; horizontal scrolling driven
  by vertical scroll; custom cursors.
- Interactive 3D models or WebGL.
- Cookies, a consent banner, and ad pixels.
- UTM forwarding to atzuma.

## 10. Open questions
1. ~~The initiative group's name and contact email for the footer.~~ Decided
   2026-12-01: neither; the footer has no group name and no contact link.
2. ~~The final slogan and hero ask in Hebrew and English.~~ Decided
   2026-12-01: the current copy in `src/i18n/` is final.
3. ~~`petition-en.pdf` has the "A shelter for 16,000 people" paragraph twice,
   in two versions. Which one is canonical?~~ Decided 2026-12-01: the current
   `facts.shelter` text on the site is canonical.
4. ~~The accent colour and the font pair.~~ Decided 2026-11-30 (Noto Sans
   Hebrew, ExtraCondensed Black + regular); the accent was revised on
   2026-12-02 to brick red `#C83226` (see §3).
5. Archival photos: sources and licences. ~~Whether the user's own photos are
   ready.~~ Decided 2026-12-02: 27 own photos (taken 2026-11-29) replace the CC
   photos. Still open: the video and the list of YouTube videos for block 6.
6. Accessibility: Israeli regulations (IS 5568 / WCAG AA) may apply to public
   websites. Axe checks are in (2026-11-29); confirm whether an accessibility
   statement is needed.
7. Whether to add a custom domain later.
8. What the site becomes after the petition closes.
