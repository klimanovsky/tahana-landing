# Reference analysis

Three reference sites, reviewed in Chrome on a desktop viewport (1456×852) on
2026-11-29. Each one was scrolled from the top to the footer. The notes on what
the owner likes and dislikes are in [NOTES.md](NOTES.md); this file records what
the sites actually do, and how each idea would help or hurt the petition landing.

Context that shapes every recommendation below:

- The goal of the page is a signature. The form (full name and email) is in
  Hebrew. People arrive from shared links, mostly on phones.
- The page has a deadline: the online public meeting on 16 December 2026, and the
  planning committee at the end of December 2026.
- The subject is a brutalist concrete megastructure, which is also the subject
  of the designboom reference.
- The main language is Hebrew, so the layout is right-to-left. Anything
  directional, such as horizontal scrolling, arrows or a side menu, has to be
  mirrored.

---

## 1. history.jailhouselawyers.org

### First screen
- Two bands. The top half is a cream field with a very large, all-caps,
  condensed headline, "THE HISTORY OF JAILHOUSE LAWYERS", aligned left over
  about 70% of the width. A short three-line description sits bottom-right,
  level with the headline baseline.
- The bottom half is a four-column grid of chapter cards (CH.1–CH.4) in coral
  red. Each card has a date range in the display face and one small archival
  photo.
- The header is minimal: the "OUR ROOTS • FLASHLIGHTS" breadcrumb on the left,
  "TIMELINE" and a two-line hamburger on the right.
- **There is no call to action on the first screen.** The only real actions
  ("Reach out to us", "Join JLI's listserv", "Play project intro") are in the
  footer, at the bottom of a page about 96,700 px tall.

### Typography and palette
- Display: FK Screamer, an ultra-condensed heavy grotesque, all caps, very large.
- Text: FK Grotesk at large reading sizes (about 28–32 px) for the narrative
  lines; FK Grotesk Mono for small labels and links (for example
  `[PIERCE V. LAVALLEE]`); a serif for the year numerals (1790, 1826).
- Palette: cream `#F1EADA`, darker sand `#E1D4B8`, near-black `#101010`, coral
  red `#E8465E`, green `#10935B`. Large flat colour fields; each period has its
  own background colour.
- Photos are black-and-white or sepia, small, often slightly rotated or
  overlapped like a scrapbook.

### Scroll effects
- Smooth scrolling is handled by Lenis.
- **Vertical scroll is converted into horizontal movement.** After the first
  screen, each period is a full-screen coloured "chapter card" (for example
  "PERIOD 1 / 1700s–1900s / Establishment of the prison system"). As you keep
  scrolling down, the content slides sideways and event panels enter from the
  right.
- Inside an event panel, the headline words reveal one at a time as you scroll:
  gray first, then black ("THE FIRST" → "US PENITENTIARY," → "WALNUT STREET
  JAIL," → "OPENS"). Photos fade and slide in at the same time.
- Hand-drawn red marks (arrows, a scribbled "M", an "×", barbed-wire squiggles,
  a "RATE LIMIT EXCEEDED" stamp, a circled word) appear over the photos and
  headlines and wiggle slightly.
- A year scrubber (1790 … 1996) is pinned to the bottom during the timeline,
  and a dot marks the current year.
- A line chart, "civil rights lawsuits by incarcerated people", draws itself as
  it comes into view.
- The system cursor is hidden (`cursor: none`) and replaced by a custom round
  cursor.

### For the petition landing
**Worth borrowing**
- The cream, near-black and one strong accent palette, with flat colour fields.
  It reads as an archive or a protest poster rather than a corporate site, and
  suits a heritage campaign.
- A condensed, heavy display face for short slogans such as "Buses out.
  Building stays." It needs a Hebrew counterpart with the same character.
- Archival photos in black-and-white or sepia, at modest sizes, combined with a
  few hand-drawn marks (an arrow towards the form, a circled number such as
  "16,000"). Used sparingly, the marks make the page feel made by people, not
  by an agency.
- Large reading-size body text, roughly one idea per screen. This fits the
  petition's structure of short bold-led paragraphs.
- A small dated timeline (1965 Karmi's plan → 1967–1993 construction → 2019
  theatres → 2025 shelter → 16 Dec 2026 meeting → 2027 ramps demolished) as one
  compact block, not as the whole page.

**Would get in the way of signing**
- No call to action until the footer. On a petition page the form, or a button
  that jumps to it, must be on the first screen and reachable at all times.
- Scroll-jacking and horizontal movement. People lose track of where they are
  and how much is left; on phones it fights native scrolling; with RTL the
  direction becomes even less predictable. The owner's own note says it is
  "not very intuitive".
- The custom cursor: it is slower to aim, it hides the hover state on the
  submit button, and it does nothing on touch screens.
- Word-by-word reveals tied to scroll: the text is unreadable until the reader
  scrolls the right amount, and a quick skimmer sees half-sentences.
- Page length and weight: about 100,000 px with many images and animation
  libraries is too heavy for a link opened on a phone from WhatsApp.

---

## 2. adamclarkecolour.com

### First screen
- A solid bright red field `#D21E1E`, with a narrow charcoal strip on the left
  edge holding a single thin "+" (the menu).
- Two hairline vertical rules divide the page into columns. "ADAM CLARKE |
  COLOUR" is set small at the top of the middle column; the category list
  (COMMERCIAL / FILM / MUSIC VIDEO / ONLINE) is stacked tightly in the right
  column.
- A huge black "ACC" monogram fills the lower half, cropped by the columns.
- There is no other text and no button. The first action is to scroll, or to
  open the "+" menu.

### Typography and palette
- One wide grotesque in three weights, served as "GT Extended" (Bold, Medium,
  Regular).
  Everything is uppercase, and the leading is very tight in lists.
- Palette: red `#D21E1E`, charcoal `#1E1E1E`, black, light gray `#F0F0F0`.
  The owner dislikes this colour scheme.

### Scroll and hover effects
- The page is a single column of about eight looping video tiles, roughly
  8,000 px in total, each with a bold title and a regular-weight credit line
  below.
- When a video is not active it is tinted red (duotone into the background
  colour), so the whole page reads as one red surface.
- **The "full black background around the video" effect is triggered by
  hovering the pointer over a video, not by scrolling.** On hover the entire
  page background switches to black, the video switches to full colour, and a
  play button appears. Moving the pointer off the video returns everything to
  red. Scrolling with the pointer resting in the middle of the screen sets it
  off as each video passes under the pointer, which is probably why it felt
  like a scroll effect.
- The "+" menu slides in a dark panel from the left over about 60% of the
  width: a two-column list of projects in small type, then ARCHIVE / ABOUT /
  CONTACT in very large red type, each under a hairline rule. The "+" turns
  into an "×".

### For the petition landing
**Worth borrowing**
- Restraint: one family, a strict column grid and hairline rules. This makes a
  calm base for a dense argument.
- The "focus" idea: dimming everything around a single media block. It can be
  used once, on a short video or photo sequence of the station's interior or
  the shelter, triggered when the block is scrolled into the centre of the
  screen (IntersectionObserver), not on hover, so it also works on phones.
- Type scale contrast in the menu: small for detail lists, huge for the two or
  three main destinations. On the landing this could be a short menu such as
  "Sign / Why / Timeline / Share".

**Would get in the way of signing**
- A first screen with no message and no action. A visitor from a shared link
  has to understand within seconds what the page is about and what is asked of
  them.
- Hover-only behaviour, which does not exist on touch devices.
- Autoplaying video everywhere: mobile data use, battery, and accessibility
  (motion). If video is used, it should be one muted clip with a poster image,
  and it should respect `prefers-reduced-motion`.
- Saturated full-red fields behind text: tiring to read for long, and red
  reads as alarm. One accent colour used in small areas is enough.
- Menu hidden behind an unlabeled "+": it is fine for a portfolio, but the
  signing path must never depend on discovering a hidden menu.

---

## 3. designboom.com: "eastern blocks II" article

### First screen
- A white header with a centred logo, a hamburger on the left, and account and
  search icons on the right.
- Under it, a full-width hero photo of a brutalist concrete hall in snow,
  bleed to the edges, taking the entire rest of the viewport. No text on top of
  the photo.
- The article title is not visible until the first scroll. There is no call to
  action apart from the share icons that come later.

### Typography and palette
- Forma DJR Text for everything: a bold, tightly tracked, lowercase headline
  (52 px), a light-weight deck below it, regular 16 px body text.
- A pixel or monospace face, all caps, for labels ("ARCHITECTURE", "PREFER
  DESIGNBOOM ON GOOGLE", "THIS WEEK").
- Section subheads are bold uppercase with a yellow highlighter underline.
- Palette: white, black, signal yellow (subheads, reading-progress bar,
  newsletter box, footer), and one neon green promo tile.
- Photography: overcast, low-contrast, cool, slightly desaturated concrete and
  snow. The colour grading does most of the mood work.

### Scroll effects
- **The hero is `position: sticky`.** The photo stays pinned while the white
  article block (category label, headline, deck, byline, share icons) scrolls
  up over it like a sheet of paper, so the photo appears to slide under the
  text. After the hero has been covered, the page scrolls normally.
- The header hides as you scroll down and comes back later as a compact sticky
  bar.
- A thin yellow reading-progress bar runs along the top edge.
- The right rail (popular stories, newsletter box) is sticky inside its column.
- Images and ads load lazily. No other animation.
- The rest is a classic long article: alternating text blocks and large photos
  with captions, then a related-stories grid and a full-yellow footer.

### For the petition landing
**Worth borrowing**
- The sticky-hero-under-text effect. It is simple, smooth, works on phones and
  is cheap (CSS `position: sticky` only, no JavaScript). For the landing the
  white sheet that slides over the photo should carry the headline **and the
  sign form, or a sign button**, so the effect itself delivers the action.
- The photographic tone: overcast, slightly desaturated concrete. It matches the
  station's own material and the CC photos we have.
- A highlighter marker in one accent colour on key phrases and subheads. It
  guides a skimmer through the argument.
- A reading-progress bar could become a "you are N sections from the form"
  indicator, or simply stay as a quiet progress cue.
- Plain article flow with large photos between short text blocks: the most
  readable model for the petition text itself.

**Would get in the way of signing**
- A hero with no words and no action: the first screen spends all its space on
  mood. Fine for a magazine, too costly when there is one action to take.
- Magazine clutter: ad slots, the "popular now" rail, a newsletter box, "prefer
  on Google". Every extra box competes with the form. The owner already finds
  the page "too simplistic" overall, which points to borrowing its mechanics
  and its photography, not its overall layout.
- A hamburger, search and account icons in the header: none of these is needed
  on a single-purpose page.

---

## Synthesis for the petition landing

### Combination that fits
- **Structure from designboom**: a full-bleed, desaturated photo of the station
  pinned behind; a cream or white sheet rising over it on scroll with the
  slogan, one-line ask, deadline and sign form. Then a normal vertical article.
- **Palette and voice from jailhouselawyers**: cream, near-black and one strong
  accent; a heavy condensed display face for slogans; black-and-white or sepia
  archival images; a few hand-drawn marks pointing to the form and key numbers.
- **Restraint from adamclarkecolour**: one type family plus one display face, a
  visible column grid with hairline rules, and a single "focus" moment for one
  media block, triggered by scroll position rather than hover.

### Rules so that nothing stands between the visitor and the signature
1. The form, or a button that scrolls to it, is on the first screen on both
   desktop and mobile.
2. A compact "Sign" button stays pinned (bottom bar on mobile, header on
   desktop) once the first form has scrolled out of view, and hides while the
   form is on screen.
3. A second, identical form after the "We call on you to" list, where a
   convinced reader finishes.
4. Native vertical scrolling only. No scroll-jacking, no horizontal timeline
   driven by vertical scroll, no custom cursor.
5. Text is always readable without waiting for an animation. Reveal effects are
   short, play once, and are switched off under `prefers-reduced-motion`.
6. Nothing important depends on hover.
7. The deadline (16 December / end of December 2026) is visible near the form.
8. Light weight: compressed images, at most one short muted video with a poster
   image, no heavy animation libraries. The page must load quickly on a phone
   opening a shared link.
9. Full RTL support for Hebrew: mirrored layout, arrows and marks pointing the
   right way, and a display face that has a matching Hebrew design.
10. No menus, search, or account icons. At most an in-page anchor list and a
    language switch.

---

## Revision 2026-12-02: Architectural Archive

The design was revised on the basis of a Lovable draft (`docs/lovable/`). The
structure from designboom stays: the pinned photo with a sheet rising over it.
The voice moves from a campaign poster towards an architectural archive.

- **Palette.** Signal orange on cream read as a protest flyer. A light stone
  background (`#FAF8F3`) with a brick-red accent (`#C83226`) is quieter and
  closer to the building's materials. It still keeps a single strong colour
  for the Sign buttons and the one date that matters now. White on brick is
  5.3:1.
- **No hand-drawn marks.** The arrow and the circle around "16,000" came from
  jailhouselawyers and felt casual next to a concrete megastructure. Thick
  ink rules, numbering (01/02/03) and the accent colour now do the pointing.
- **Monospaced labels.** Coordinates, numbering, years and counters set in
  the system monospace stack read as an archive index and cost no download.
- **Horizontal timeline.** NOTES.md disliked jailhouselawyers' two-way
  scrolling because vertical scroll drove it. Here the timeline is a
  self-contained horizontal track that the visitor swipes or pages with
  buttons. The page itself always scrolls vertically, and the track opens on
  the nearest upcoming date, so the current moment is visible without
  searching.
- **Autonomy.** The hero no longer states the deadline; dates live only in the
  timeline, which picks its focus from today's date. Nothing on the page goes
  stale after December.
- **Rule 7 above** ("the deadline is visible near the form") is replaced by
  this autonomy rule; rule 3 (a second form after the demands) is replaced by
  the sticky bar and the final call.
