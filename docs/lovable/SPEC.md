> **Archived. Kept only as a record of what the Lovable draft v2.4 proposed.**
> It is not the specification: `docs/SPEC.md` (v2.5) is, and it wins wherever
> the two differ. Do not take requirements, facts or dates from this file.

# Tahana Merkazit petition landing: specification

Status: draft v2.4, 2026-12-02. Launch target: **6 December 2026**.

## 1. Goal
- **Primary goal:** the visitor reaches a "Sign" button and goes to the
  petition on atzuma.co.il. The success metric is clicks on "Sign" as a share
  of visits.
- **Secondary goal:** a minimal, monumental introduction to the building itself:
  its origin, construction, peak, decline, cultural life, and architectural significance.
  The site is fully autonomous and outlives specific campaign deadlines without requiring
  ongoing manual administration.
- Traffic is mostly mobile and comes from ads, social media, and community shares.

## 2. Audiences
| Audience | Language | What matters to them |
|---|---|---|
| The Israeli public (one group, no split by neighbourhood or community) | Hebrew | What is asked, why it matters to the city, the 16,000-person shelter, living culture in the south of the city, simple path to sign |
| International audience (brutalism fans, diaspora, architecture media) | English | World-renowned Ram Karmi megastructure, precedents (Preston, Mäusebunker), how to sign a Hebrew-only petition |
| Journalists and decision-makers | Both | Verified facts, chronological timeline, the 5 demands, documented sources, contact information |

## 3. Tone and visual style
- **Tone:** calm, architectural, and documentary. Monospaced coordinates, verified facts,
  and historical context. The call to action is integrated into display slogans and primary buttons.
- **Palette:** Light stone / off-white `#FAF8F3` background, near-black `#101010` text, and
  an architectural brick-red `#C83226` accent for primary action buttons, active timeline dates,
  and target counter highlights. Text contrast is at least 4.5:1.
- **Type:** Heavy condensed display face for slogans and titles, paired with an authentic Hebrew design;
  clean grotesque for readable body text; monospaced font for technical coordinates, counts, and dates.
- **Rhythm & Monumental Spacing:** Generous architectural whitespace (120–160px section spacing on desktop)
  reflecting the monumental scale of the building.
- **Imagery & Motion:** Muted brutalist photography; ambient silent video loops acting as spatial breathers;
  delicate scroll-triggered architectural fragments in the margins; no messy casual handwriting.
- **Direction:** Architectural Archive (confirmed 2026-12-01).

## 4. Page structure (same order in both languages)
| # | Block | Content | Release |
|---|---|---|---|
| 1 | Hero | Full-bleed station photo flush to top edge (`top: 0`, 70–75vh desktop); floating language switch `[עב / EN]` in top corner over image; overlapping stone sheet (`#FAF8F3`) with slogan ("Buses out. Building stays." / "האוטובוסים יוצאים. הבניין נשאר."); one-line ask; primary brick CTA button with `[ 16,000 ]` counter badge; anchor chip `[Photos ↗]` / `[צילומים ↖]` jumping to Block 5 | MVP |
| 2 | The petition in brief | 3 facts in 01/02/03 modular strip: (01) Ram Karmi brutalist megastructure, (02) vibrant community & cultural hub, (03) 16,000-person protected shelter. Followed by the 5 concise civic demands | MVP |
| 3 | Ambient Video Spacer (1) | Full-width silent video loop of station light/ramps; monumental spatial pause (120–160px margins) | MVP |
| 4 | History timeline (typographic, bidirectional) | Purely typographic/architectural timeline (no photos). Opens centered on the nearest upcoming milestone (16 Dec 2026 committee hearing, framed in `#C83226`); visitor can scroll in two directions: into the future (late Dec) or back into history (2020–2024 → 1993 → 1967) | MVP |
| 5 | Photos & fragments (shuffle filmstrip + margins) | Dynamic margin photofragments revealing on scroll. Horizontal scroll-snap filmstrip of 84 mixed archival and contemporary photos (randomized order on each page visit); tap/click opens fullscreen lightbox modal with close button | MVP |
| 6 | Curated Video Carousel | Horizontal carousel of YouTube documentaries and news reports with muted autoplay preview on the active card | MVP |
| 7 | Final Manifesto & Sign Form | Closing manifesto call, direct petition sign action, link to full text on atzuma, and technical signature count | MVP |
| 8 | Footer & Colophon | Initiative group details, contact email, photo credits (CC attribution), sources, language switch | MVP |

## 5. Content & Maintenance rules
- **Autonomous site (zero manual maintenance):** No temporary countdowns, dynamic status badges,
  or ephemeral widgets that require manual updating or become obsolete once a single date passes.
  Future milestones (16 December 2026, late December 2026) are documented directly inside the timeline.
- **Petition text:** Concise presentation on page (Block 2 & 7), linking directly to the full petition on atzuma.
- **Length limits:** Hero ask ≤ 20 words; each fact ≤ 35 words; each demand title ≤ 6 words + explanation ≤ 20 words; each timeline card ≤ 30 words.
- All copy lives in versioned translation files (`he.json`, `en.json`) in the repository. No external CMS.
- **Photos:** CC photos from petition credit list and archival collections. Every image includes licence and alt text in both languages.

## 6. Functional requirements

### 6.1 Sign buttons & Smart Sticky CTA
- FR-1. Inline Sign buttons in blocks 1 and 7 link directly to atzuma URL in the same tab (`target="_self"`).
- FR-2. **Smart Sticky CTA Bar:**
  - **Desktop (>= 48rem):** Fixed to top (`top: 0`), displaying project title and compact brick button.
    **Appears only on scroll-up (reverse scroll)** once the hero CTA has scrolled past; hides on downward scroll so reading is never obstructed.
  - **Mobile (< 48rem):** Fixed to bottom (`bottom: 0`), offering full-width touch button. Appears smoothly on scroll-up or after hero section.
  - Automatically hides whenever any inline Sign button is visible in the viewport (IntersectionObserver).
- FR-3. On mobile, the hero button is visible in the first fold without scrolling (viewports 360×640 and larger).
- FR-4. The atzuma URL (`https://atzuma.co.il/sign/15BI0I-1`) is centralized in config.
- FR-5. **English desktop hover hint:** Hovering/focusing Sign button reveals brief guide for international signers on the Hebrew atzuma form (`hover: hover` and `pointer: fine`).

### 6.2 Languages, RTL and URLs
- FR-6. Hebrew root at `/` (`lang="he" dir="rtl"`), English at `/en/` (`lang="en" dir="ltr"`). No automated IP redirects.
- FR-7. **Floating language switcher:** Pill `[עב / EN]` floats over top corner of hero visual without a separate top navbar.
- FR-8. Valid `hreflang` tags (he, en, x-default) and canonical tags.
- FR-9. Hosted on GitHub Pages (`base: /tahana-landing` or custom domain).
- FR-9b. **Full RTL mirroring:** Grid flow, 01/02/03 numbering order, arrow icons (`←`), and horizontal scroll axes are completely mirrored for Hebrew.

### 6.3 Scroll effects, Timeline & Navigation
All effects rely on native CSS scrolling without document-level scroll-jacking. Under `prefers-reduced-motion: reduce`, all animations are disabled.
- FR-10. **Hero sticky visual & overlapping sheet:**
  - Hero image container is `position: sticky; top: 0` (70–75vh on desktop).
  - Stone sheet (`#FAF8F3`) slides up over bottom portion of image via negative margin.
- FR-11. **Scroll-triggered reveals & margin photofragments:**
  - Text blocks and delicate architectural detail fragments in the page margins smoothly fade and translate into view (≤ 400ms) via IntersectionObserver.
- FR-12. **Typographic Bidirectional Timeline (Block 4):**
  - **Typographic & structured:** No photos inside timeline cards to maintain clean, fast, architectural pacing.
  - **Initial focus:** Initial scroll position is programmatically set to the nearest upcoming date: **16 December 2026** (District Committee hearing), highlighted with an architectural brick-red border `#C83226`.
  - **Bidirectional scroll:** Visitor can scroll in two directions from the starting card:
    - Toward the future (late December 2026 demolition freeze expiry).
    - Back into history (2020–2024 cultural activism → 1993 terminal opening → 1967 Ram Karmi masterplan).
  - CSS scroll-snap (`scroll-snap-type: x mandatory`).
- FR-12b. **Photos anchor chip:** Clicking `[Photos ↗]` / `[צילומים ↖]` in the hero smoothly scrolls to Block 5 (`#photos`).

### 6.4 Photos Gallery & Lightbox Modal (Block 5)
- FR-17. **Horizontal filmstrip gallery:**
  - Horizontal CSS scroll-snap track (`scroll-snap-type: x mandatory`).
  - Varied aspect ratios (3:4 portrait, 16:9 widescreen, 1:1 square) in a uniform height band.
  - **Randomized shuffle on load:** Client-side Fisher-Yates shuffle randomizes photo order on every page visit with a smooth opacity fade-in to prevent layout shifts (CLS < 0.05).
  - Minimal monospaced technical captions (year, location/floor, photographer).
- FR-18. **Fullscreen modal lightbox:** Tapping any photo opens high-res overlay without navigating away:
  - Header: counter (e.g. `[05 / 84]`) and explicit close button `[✕ סגירה] / [✕ Close]`.
  - Content: uncropped responsive image (`max-h-[85vh]`).
  - Footer: title, year, CC licence attribution, and prev/next navigation.
  - Dismissible via close button, backdrop click, swipe down, or `Esc` key. Page scroll position is retained.

### 6.5 Ambient Video Spacers & YouTube Carousel (Block 3 & Block 6)
- FR-19. **Ambient Video Spacers:** Full-width silent looping HTML5 video background (`autoplay loop muted playsinline`) displaying architectural light and textures of the station. Generous padding (120–160px) provides visual breathing room.
- FR-20. **Curated YouTube Carousel:**
  - Horizontal snap track containing curated video documentaries, architectural analysis, and media coverage.
  - Active/in-view card features muted autoplay preview with clear un-mute control and link to full video on YouTube.

### 6.6 Social preview & Analytics
- FR-14. Dedicated Open Graph & Twitter Cards for Hebrew and English (1200×630px).
- FR-15. Lightweight privacy-friendly analytics (GoatCounter or Cloudflare Web Analytics) tracking page views, referrer, language switches, `sign-click` (with location identifier), `photos-open`, and `video-play`.
- FR-16. Analytics tracking must never delay or hinder outbound navigation to atzuma.

## 7. Non-functional requirements
- **Speed:** Lighthouse mobile performance ≥ 90; LCP ≤ 2.5 s; JS ≤ 30 KB gzip; WebP/AVIF imagery; subset Hebrew & Latin typography.
- **Accessibility:** WCAG AA conformance, semantic landmarks, descriptive alt text, focus management on modal and carousels, reduced motion compliance.
- **RTL:** Tailwind CSS logical utilities (`ms-`/`me-`, `ps-`/`pe-`, `start`/`end`).
- **Stack:** Astro 6, Tailwind CSS v4, static generation, GitHub Actions CI/CD to GitHub Pages.

## 8. Acceptance criteria (MVP, live by 6 Dec 2026)
1. Both `/` (Hebrew RTL) and `/en/` (English LTR) live on GitHub Pages with clean routing.
2. Blocks 1 through 8 fully implemented in accordance with the Architectural Archive design system.
3. Hero photo is sticky and flush to top edge (`top: 0`), with floating corner language switch.
4. Smart Sticky CTA bar appears on scroll-up (top on desktop, bottom on mobile) and stays hidden during downward reading.
5. Block 4 timeline is purely typographic, opens focused on 16 Dec 2026, and scrolls bidirectionally into past and future.
6. Block 5 photos shuffle on load and open in a smooth, non-navigating fullscreen lightbox.
7. Ambient video spacers provide monumental breathing room between major sections.
8. Block 6 features a horizontal YouTube carousel with muted preview on the active card.
9. No temporary countdowns or manual status widgets that would decay after December dates.
10. All automated checks (Vitest, Playwright, Lighthouse) pass in CI prior to deployment.

## 9. Out of scope
- Internal signature database or backend user data collection (direct referral to atzuma).
- Document-level scroll-jacking.
- Interactive 3D models or heavy WebGL canvas.
- Cookies and tracking banners.
