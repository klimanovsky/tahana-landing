# Implementation plan

Stages run in order. Each takes about 1–2 hours and ends with a working site
deployed to `https://tahana-tarbutit-hadasha.github.io/`.

**Every stage follows the same loop** (from CLAUDE.md):
1. Write the failing tests listed under "Tests first".
2. Write the minimum code that makes them pass.
3. CI is green: Vitest, build, Playwright, Lighthouse (mobile perf ≥ 90,
   SEO ≥ 95). Deploy runs only after that.
4. Tick the stage's boxes here and commit.

Placeholders for unanswered open questions are marked `TODO` in the copy and
config. `pnpm test:launch` fails while any `TODO` remains; it becomes part of
CI in stage 9.

### Inputs needed from you
- [x] Before stage 1: OK to enable GitHub Pages (source: GitHub Actions).
- [x] After stage 2: review the facts, sources and Hebrew copy (2026-12-03).
- [ ] During stage 3: pick the font pair and accent from 2–3 options.
- [ ] Before stage 4: create a GoatCounter site and send its code.
      Deferred (2026-12-01): the site launches without analytics; setting
      `GOATCOUNTER_CODE` in `src/config.ts` turns it on.
- [ ] Before stage 5: confirm the Hatahana photo permission; your own photos,
      if any.
- [x] Before stage 9: group name, contact email, final slogan and hero ask
      (SPEC open questions 1–2), and the canonical 16,000 paragraph (question 3).
      Answered 2026-12-01: no group name or email; the current slogans, hero
      ask and 16,000 paragraph are final.

### Suggested calendar
| Date | Stages |
|---|---|
| 30 Nov | 1, 2 |
| 1 Dec | 3 |
| 2 Dec | 4 |
| 3 Dec | 5 |
| 4 Dec | 6, 7 |
| 5 Dec | 8 |
| 6 Dec | 9: launch |

---

## Stage 1. Skeleton and deploy

**What we do**
- [x] Astro 6 project (pnpm, TypeScript strict), Tailwind CSS v4 through its
      Vite plugin.
- [x] `astro.config.mjs`: `site`, built-in i18n
      (`he` default without a prefix, `en` at `/en/`).
- [x] `src/config.ts`: the petition URL, the GoatCounter code (`TODO`), and the
      upcoming dates as structured values (an exact date for the 16 Dec meeting,
      "end of December 2026" for the committee, "H1 2027" for the demolition).
- [x] A base layout with `lang`/`dir`, `<title>` and `<meta description>`.
      Two pages, `/` and `/en/`, each with an `h1` placeholder.
- [x] Vitest, Playwright (projects: mobile 360×640, desktop 1440×900, reduced
      motion, JS disabled) and Lighthouse CI (`@lhci/cli`) running against
      `astro preview`.
- [x] GitHub Actions: a `check` job (Vitest → build → Playwright → Lighthouse)
      on every push and PR; a `deploy` job (upload-pages-artifact →
      deploy-pages) on `main` only, after `check` passes.
- [x] Enable Pages with the GitHub Actions source (after your OK).

**Tests first**
- [x] Vitest `config.test.ts`: the petition URL is `https://atzuma.co.il/…`
      with no query string; dates are valid and in chronological order.
- [x] Playwright: `/` has `lang="he" dir="rtl"`, `/en/` has `lang="en"
      dir="ltr"`; each page has exactly one `h1`; no horizontal overflow at
      360 px and 375 px (a shared helper reused in later stages); hreflang
      he, en and x-default point at the absolute URLs; no axe violations
      (skipped in the JS-disabled project, since axe is an injected script).
- [x] Lighthouse CI assertions: performance ≥ 0.9, SEO ≥ 0.95 for both URLs.

**Done when**
- [x] CI is green and the deploy job publishes both URLs over HTTPS.
- [ ] A red test or a failed Lighthouse run blocks the deploy (checked once on
      purpose in a branch).

**You check by eye**
- [ ] Both URLs open on your phone; the Hebrew page reads right to left.
- [ ] The Actions tab shows check → deploy.

## Stage 2. Copy and translations

**What we do**
- [x] `src/i18n/he.ts` and `src/i18n/en.ts` with the same key structure
      (typed, so a missing key is a type error too).
- [x] Copy for blocks 1, 2, 3, 4, 7 and 8, drafted from the petition PDFs and
      public sources: slogan, hero ask, 3 facts, 5 demands, timeline entries,
      closing slogan, footer.
- [x] `src/data/sources.ts`: a list of sources (title, URL); the single
      date they were accessed is `SOURCES_ACCESSED` in `src/config.ts`.
      Each fact and timeline entry refers to source ids.
- [x] A date-formatting helper that turns config dates into he/en phrases
      ("16 December 2026", "end of December 2026", "first half of 2027").
- [x] Layout of blocks 1, 2, 3, 4, 7 and 8 with photo placeholders in their
      final proportions (moved here from stage 3): design tokens in Tailwind
      `@theme` (cream, ink, accent `TODO`), system fonts for now; components
      `Header` (language switch עב / EN), `Hero`, `PetitionBrief`, `SignBlock`,
      `Timeline` (static), `FinalSign`, `Footer`; Sign buttons are plain `<a>`
      to the config URL. Mobile-first from 360 px, logical properties only,
      `<bdi>` around mixed-direction fragments. Sources are listed in the
      footer, and facts and timeline entries link to them.
- [x] Screenshots of he and en at 360, 375 and 1440 px for your review.

**Tests first**
- [x] Vitest: he and en have identical keys and no empty strings.
- [x] Vitest: length limits from SPEC §5 (hero ask ≤ 20 words, fact ≤ 35,
      demand title ≤ 6 plus line ≤ 20, timeline entry ≤ 30).
- [x] Vitest: every fact and timeline entry has at least one source id, and
      every id exists in `sources.ts`.
- [x] Vitest: the date helper's output for each config date in both languages.
- [x] Vitest: no copy string contains a hard-coded upcoming date or the
      petition URL (they must come from config).
- [x] `test:launch` script: fails on any `TODO` (not yet in CI).
- [x] Playwright: blocks 1, 2, 3, 4, 7 and 8 are on both pages, in SPEC §4
      order.
- [x] Playwright: a page shows no text in the other language (no string from
      the other dictionary; on `/en/` no Hebrew letters outside `lang="he"`).
- [x] Playwright: exactly 3 inline Sign links per page, each with the exact
      config URL and no `target`; the footer links every source.
- [x] Moved from stage 3: the contrast and logical-properties Vitest guards;
      Playwright FR-3, FR-7, landmarks and focus ring (see stage 3).

**Done when**
- [x] Both pages show the full MVP copy in the right order; CI is green.

**You check by eye**
- [x] Read both pages: facts, numbers, dates, sources, Hebrew wording.
      Corrections go into a follow-up commit within this stage.

## Stage 3. MVP layout

**What we do**
- [x] Design tokens in Tailwind `@theme` (moved to stage 2): cream `#F1EADA`,
      ink `#101010`; here: the chosen accent `#FF5A1F`.
- [ ] Hairline grid rules.
- [x] Show you 2–3 font pairs (a condensed heavy display face with Hebrew and
      Latin, plus a calm grotesque) and 2–3 accent colours as screenshots; you
      pick. Self-host the fonts (Astro Fonts API or Fontsource), subset to
      Hebrew and Latin, `font-display: swap`, preload the display face.
      Chosen: Noto Sans Hebrew (variable, `wdth` 62.5–100) and `#FF5A1F`.
- [x] Components and mobile-first layout: moved to stage 2. Here: restyle them
      with the chosen fonts and accent (Sign buttons, the «16,000» highlighter,
      upcoming timeline markers).

**Tests first**
The tests below were written in stage 2 and must stay green with the new
fonts and accent:
- [x] Vitest: contrast ≥ 4.5:1 for text on background and for the button
      label on the accent.
- [x] Vitest: a guard that fails on `ml-`/`mr-`/`pl-`/`pr-`, `left-`/`right-`,
      `text-left`/`text-right` or physical `left`/`right` CSS in `src/`.
- [x] Playwright FR-3: the hero Sign button is fully inside the first screen
      at 360×640, in both languages.
- [x] Playwright FR-7: the language switch links to the same page in the other
      language.
- [x] Playwright: `header`, `main` and `footer` landmarks; one `h1`; no
      overflow at 360 px; every link and button has a visible focus ring.

**Done when**
- [x] All blocks are laid out on mobile and desktop in both directions; the
      Lighthouse thresholds still hold with the web fonts.

**You check by eye**
- [ ] Phone (360 px and your own) and desktop, he and en: rhythm, type sizes,
      mirroring, nothing cut off.

## Stage 4. Sign button and analytics

**What we do**
- [x] `SignButton` component with a `position` prop (`hero`, `petition`,
      `final`, `sticky`): `href` from config, same tab, no `target`.
      Block 3 also links to the full petition text on atzuma.
- [x] Sticky Sign (FR-2): a bottom bar on mobile; on desktop the header
      scrolls away and a compact top bar with Sign slides in. Shown once the
      hero button has left the viewport, hidden while any inline Sign button
      is visible. One small IntersectionObserver script; without JS the bar
      simply never appears.
- [x] English hint (FR-5): CSS only, inside `@media (hover: hover) and
      (pointer: fine)`, on `:hover` and `:focus-visible`, linked with
      `aria-describedby`. Rendered only on `/en/`.
- [x] GoatCounter (FR-15): the async script; a click handler that sends a
      `sign-click/<position>/<lang>` event and never calls `preventDefault`
      (FR-16). UTM campaigns are recorded by GoatCounter from the page URL.
      `GOATCOUNTER_CODE` is `null` until you send it, and then nothing is
      rendered (stage 9).
- [x] A JS budget check after the build: total gzip of shipped JS ≤ 30 KB
      (excluding analytics).

**Tests first**
- [x] Vitest: the event-path helper for every position and language.
- [x] Playwright FR-1: exactly 3 inline Sign links per page, each with the
      exact config URL and no `target` (written in stage 2).
- [x] Playwright FR-4: opened with `?utm_source=x`, the links still have no
      query string.
- [x] Playwright FR-2: the sticky bar is hidden at the top, visible between
      blocks, and hidden while block 3 or block 7 is on screen; on mobile and
      on desktop.
- [x] Playwright FR-5: the hint appears on hover and on keyboard focus on
      desktop `/en/`; it is absent on `/` and on the touch project.
- [x] Playwright FR-15/16 (the atzuma and GoatCounter hosts are stubbed by
      routing): a click sends one event with the right path, and the
      navigation to atzuma happens even when the analytics endpoint hangs or
      is blocked.
- [x] Playwright, JS disabled: every inline Sign link navigates.

**Done when**
- [x] All the tests above are green; the JS budget check passes.

**You check by eye**
- [ ] On your phone: scroll the page and watch the bar appear and disappear;
      tap Sign and land on atzuma in the same tab.
- [ ] On desktop `/en/`: hover over and tab to a Sign button and read the hint.
- [ ] The GoatCounter dashboard shows your page view and a `sign-click` event.

## Stage 5. Photos

**What we do**
- [x] Collect the CC photos from the petition's credit list (PikiWiki: Shaula
      Haitner, Lizzy Shaanan; Wikimedia Commons: JRodSilva, Chezki Mozes) and,
      with permission, Hatahana. Check each licence on its source page.
      MVP uses two: the hero (Chezki Mozes) and block 2 (Shaula Haitner).
      Hatahana photos wait for the permission.
- [x] Grade them once (slightly desaturated, cool concrete tone) with a small
      script using sharp; commit the graded masters to `src/assets/photos/`.
- [x] `src/data/images.ts`: file, author, licence, licence URL, source URL, alt
      text in he and en. The alt texts live in the translation files under
      `photos.<id>` (CLAUDE.md: no copy outside them), like source labels.
- [x] Hero photo through `astro:assets` `<Picture>`: AVIF/WebP, responsive
      `sizes`, `fetchpriority="high"`, ≤ 200 KB. Other photos lazy-load with
      fixed dimensions (no layout shift). The hero tops out at 1440 w,
      quality 45 (the detailed aerial shot is 224 KB at 1920 w).
- [x] The footer lists credits from the registry, in both languages.

**Tests first**
- [x] Vitest: every registry entry has every field filled in, both alt texts
      are present, and the licence is in an allowed list; every file in
      `src/assets/photos/` is in the registry.
- [x] Playwright: every `<img>` has a non-empty `alt`; each image on the page
      has a matching credit in the footer.
- [x] Playwright (mobile): the hero image response is ≤ 200 KB and is AVIF or
      WebP.
- [x] Lighthouse CI: add assertions LCP ≤ 2500 ms and CLS ≤ 0.1.

**Done when**
- [x] Real photos on both pages, credits complete, all thresholds green.

**You check by eye**
- [ ] The hero photo and its crop on phone and desktop; the colour grading;
      the credits are correct.

## Stage 6. Effects: hero sheet and block reveal

**What we do**
- [x] FR-10: the hero photo is `position: sticky`; the cream sheet with the
      slogan, ask, deadline and Sign scrolls up over it. CSS only. On mobile
      the sheet starts inside the first screen.
- [x] FR-11: blocks and photos fade and slide in once (≤ 400 ms) via a tiny
      IntersectionObserver script. The hidden starting state applies only when
      JS is running and motion is allowed, so text is always readable.
      The script hides only elements below the first screen, so there is no
      flash, and nothing is hidden if the script never runs. The sticky photo is
      also off under reduced motion.

**Tests first**
- [x] Playwright: the hero media is computed `position: sticky`; scrolled by
      half the photo, it stays pinned and the sheet covers its centre; FR-3
      still holds.
- [x] Playwright: a block below the fold gets its revealed state after it is
      scrolled into view; its transition is ≤ 400 ms.
- [x] Playwright, reduced motion and JS disabled: every block is fully visible
      (opacity 1, no transform) from the start, and no transitions run.

**Done when**
- [x] The effects work on mobile and desktop; Lighthouse and the JS budget are
      still green.

**You check by eye**
- [ ] Scroll the hero on a phone: smooth and without jumps. With reduced
      motion turned on in the OS, everything is static.

## Stage 7. Effects: timeline and hand-drawn marks

**What we do**
- [x] FR-12: a vertical line on the inline-start side fills as you scroll;
      the entry nearest the centre of the screen is highlighted. Mirrored
      automatically in RTL through logical properties.
- [x] Hand-drawn marks as inline SVG: an arrow towards the hero Sign button
      and a circle around "16,000". They "draw" themselves once
      (`stroke-dashoffset`) and are mirrored in RTL. The circle replaces the
      «16,000» highlighter; the active timeline date gets the highlighter
      instead. Both marks are drawn from the start under reduced motion and
      without JS; the timeline script does not run under reduced motion.

**Tests first**
- [x] Playwright: scrolling entry N to the centre marks it active (and only
      it); the line's fill grows as you scroll down.
- [x] Playwright: the line is on the right side on `/` and on the left on
      `/en/`; the arrow points at the hero button in both languages (bounding
      boxes).
- [x] Playwright, reduced motion: the marks are drawn, the timeline is static
      and fully readable.

**Done when**
- [x] Both effects work in both directions; CI is green.

**You check by eye**
- [ ] The timeline on a phone and on desktop, in he and en; the marks look
      hand-made and point the right way.

## Stage 8. SEO and social previews

**What we do**
- [x] A unique title and description per language; the description includes
      the deadline from config.
- [x] Canonical URL plus `hreflang` he, en and x-default (Hebrew), as absolute
      URLs (FR-8). The hreflang links and their test exist
      since stage 1.
- [x] `@astrojs/sitemap` with both pages; `robots.txt` pointing at the sitemap.
      Note: the site is a GitHub Pages organisation site served from the
      root, so crawlers read `robots.txt` and find the sitemap through it.
      Submitting the sitemap in Google Search Console is optional.
- [x] OG / Twitter cards per language (FR-14): a 1200×630 image with the
      station photo and that language's slogan, `og:locale` he_IL / en_US.
      The images are generated by a script that screenshots an internal
      template page with Playwright (this renders Hebrew correctly) and
      commits static files: `pnpm og` writes `public/og/<lang>.jpg` (JPEG,
      ≤ 300 KB for WhatsApp) from `src/pages/og/[lang].astro`, which is
      `noindex` and left out of the sitemap. Re-run it whenever the slogan,
      the Sign label or the hero photo changes. The card carries the photo
      credit (CC BY-SA).

**Tests first**
- [x] Vitest: the helper that builds canonical and alternate URLs (base-aware).
- [x] Playwright: each page has exactly one canonical, the hreflang trio, and
      `og:title`, `og:description`, `og:image`, `og:locale` and
      `twitter:card`; the `og:image` URL returns 200 and is 1200×630 (size and
      dimensions checked in Vitest with sharp); the
      description contains the formatted deadline.
- [x] Build test: `sitemap-index.xml` lists `/` and `/en/` as absolute URLs
      (in Playwright, against the preview).

**Done when**
- [x] Lighthouse SEO ≥ 95 and all tests are green on the deployed site
      (checked on 2026-12-01 after the deploy: Playwright, all four projects,
      and Lighthouse CI against the live URLs; SEO 1.00 and performance 0.99
      on both pages).

**You check by eye**
- [x] Paste both URLs into WhatsApp, the Facebook Sharing Debugger, X and
      Telegram: right image, title and description per language.

## Stage 9. Polish and launch

**What we do**
- [x] Replace every `TODO` with your answers; add `test:launch` to CI.
      The group name and contact email are removed from the footer; analytics
      is off while `GOATCOUNTER_CODE` is `null` (no script is rendered).
- [x] Walk through SPEC §8 acceptance criteria 1–13, one by one (2026-12-03,
      on the live site): the whole Playwright suite (all four projects) and
      Lighthouse CI against the live URLs, plus manual checks. All hold except
      10 (analytics, deferred until the GoatCounter code exists); 2 and 8 were
      confirmed by eye (facts reviewed; previews in WhatsApp and Facebook).
      Note: a full-speed Playwright run against GitHub Pages trips its rate
      limit (HTTP 429, empty pages); rerun the failed tests with one worker.
- [x] Real devices: Safari iOS and Chrome Android; desktop Chrome, Firefox,
      Safari and Edge (2026-12-03).
- [ ] Keyboard-only pass. `<bdi>` audit of mixed fragments.
- [x] Final Lighthouse numbers and JS size recorded in this file.

  Live site, 2026-12-03, Lighthouse mobile (median of 3 runs):

  | Page | Perf | SEO | A11y | BP | LCP | CLS | TBT | Weight |
  |---|---|---|---|---|---|---|---|---|
  | `/` | 0.95 | 1.00 | 1.00 | 1.00 | 1216 ms | 0 | 273 ms | 297 KB |
  | `/en/` | 1.00 | 1.00 | 1.00 | 1.00 | 1261 ms | 0 | 59 ms | 398 KB |

  Shipped JS: 3.8 KB gzip of the 30 KB budget.
- [x] Update SPEC open questions with the decisions made.

**Tests first**
- [x] `test:launch` in CI fails on any remaining `TODO`.
- [x] Playwright FR-15: without a site code the page loads no analytics script
      and makes no analytics request; the FR-15/16 event tests are skipped
      until the code is set.
- [x] Any bug found in the device pass gets a regression test before its fix
      (none reported).

**Done when**
- [x] All acceptance criteria hold on the live site; CI is green including
      `test:launch`. Criterion 10 (analytics) is deferred.

**You check by eye**
- [ ] The full page on your phone in both languages, from the first screen to
      the footer, ending with a real signature on atzuma.

---

## Stage 10. Design revision: Architectural Archive

Branch `design-revision`. SPEC v2.5 (2026-12-02), based on the Lovable draft in
`docs/lovable/`. Only the design and structure come from the draft; the copy in
`src/i18n/` stays final. Each step is shown before the next one starts.

- [x] Step 0. SPEC v2.5, the revision note in `docs/references/ANALYSIS.md`,
      this stage.
- [x] Step 1. Design tokens: stone, brick, muted, rules, the system monospace
      stack; the hand-drawn marks are removed; favicon and OG cards recoloured.
- [x] Step 2. Hero (block 1): the floating language switch, the sticky photo
      flush to the top, the stone sheet with the monospaced line; the deadline
      line is removed; the Sign button in brick with an arrow. The photos chip
      comes with block 5 (step 5), so it never points at a missing anchor.
- [x] Step 3. The petition in brief (block 2): numbered facts and demand cards;
      block 3 (the second Sign) is removed, its note and full-text link move to
      block 7; the atrium photo moves to the photo strip (step 5).
- [x] Step 4. Horizontal timeline (block 4, FR-12): opens on the nearest
      upcoming milestone, picked from the current date. Hebrew inside
      monospaced labels uses the text face through a Hebrew-only alias.
- [x] Step 5. Photo strip and lightbox (block 5, FR-17/18) with the photos we
      have, and the hero chip to it (FR-12b). Photo dates from the source
      pages (2026-12-02): 2023 and circa 2015.
- [x] Step 6. Smart sticky bar (FR-2): on desktop only on scrolling up.
- [x] Step 7. Final call on ink and the footer as a colophon (blocks 7, 8);
      one section rhythm: 160 px apart on desktop, 96 px on phones.

**Tests first (per step):** see the plan of each step; old tests for the
vertical timeline and the hand-drawn marks are replaced, not kept.

**Done when**
- [ ] SPEC §8 criteria 2–7 and 9 hold; `pnpm verify` is green; one PR into
      `main`.

**You check by eye**
- [ ] Both pages on a phone and on desktop after each step.

---

## Stage 10b. Own photos: hero and photo strip

Branch `own-photos`. SPEC v2.6 (2026-12-02). The user's photos of 2026-11-29
(originals in `docs/photos-all/`, not committed) replace both CC photos.

- [x] Step 1. 27 photos graded with `scripts/grade-photo.mjs` into
      `src/assets/photos/`: the hero (`towers-facade`) and 26 for the strip;
      duplicates, blurred frames and close-ups of other artists' murals left
      out. The CC photos are removed.
- [x] Step 2. The registry keeps only the file; `HERO` and `stripIds`; alt
      texts for all 27 in both languages; captions removed.
- [x] Step 3. Hero and OG cards use the new photo; the strip shows each tile
      in its own proportions at one height, with no captions; the lightbox
      shows only the counter; the footer has no photo credits.
- [x] Step 4. SPEC v2.6, CLAUDE.md, this stage.

**Tests first:** the registry test (hero not in the strip, 20–30 strip
photos, alt in both languages, no captions); e2e for tile proportions and one
height, no caption or credit in the lightbox or the footer, the hero photo.

**Done when**
- [x] `pnpm verify` is green; one PR into `main`.

**You check by eye**
- [ ] Hero crop and the strip on a phone and on desktop.

---

## After launch

## Stage 11. More photos and margin fragments (block 5, FR-11)
- [ ] Find archival photos and check their licences (SPEC open question 5);
      add them to the image registry. They appear in the photo strip.
- [ ] Photo fragments in the page margins reveal on scroll.
- [ ] Tests first: registry and alt-text tests cover the new images; no
      overflow at 360 px; fragments are static under reduced motion.
- [ ] Done when: every archival image has a credit and a licence.
- [ ] You check: the captions and the fragments.

## Stage 12. Ambient video pauses (block 3, FR-19)
- [ ] One or two muted loops with a poster, lazy-loaded, paused under reduced
      motion.
- [ ] Tests first: the video is not fetched before it nears the viewport; it
      does not play under reduced motion.
- [ ] Done when: Lighthouse and the JS budget are still green.
- [ ] You check: the pauses on a phone and on desktop.

## Stage 13. Video carousel (block 6, FR-20)
- [ ] A curated list of YouTube videos with sources (SPEC open question 5).
- [ ] Each card is a poster until activated (`youtube-nocookie.com`); the card
      in view may play a muted preview with an unmute control.
- [ ] Tests first: no YouTube request before activation; keyboard access;
      mirrored in RTL.
- [ ] Done when: Lighthouse and the JS budget are still green.
- [ ] You check: the selection and the previews.
