# Falsity design system

Version 0.1.0 · December 2026

## Idea

**Two views, one field.** The page is a product statement and a question list,
held on one moving signal. There is no brochure between them.

The product is a picture that has stopped agreeing with itself. The site should
feel like looking at a signal, not reading a dashboard: deep navy, an electric
blue halftone wave that travels, one restrained thermal light.

Evidence, not a verdict. The visual language carries the same restraint as the
product.

## Voice

- Short, declarative. Pangram register: a claim, then the thing that makes it
  concrete.
- Evidence language: "marks", "shows", "where the picture stops behaving like a
  camera".
- No "AI-powered", "military-grade", "unbreakable", "proves real or fake".
- No invented users, testimonials, benchmarks, funders or press.
- Limits are stated plainly. The first screen says what it does; the FAQ says
  what it does not.

Live copy:

- **Falsity**
- **A local deepfake check for video calls.**
- **It marks where the picture stops behaving like a camera.**
- **No model. No cloud. No upload.**
- **A second look at every frame.**

## Palette

| Token | Value | Use |
|---|---|---|
| Ink | `#030817` | Page, field base, film negative space |
| Blue | `#4D8FFF` | Field, film signal cubes |
| Cyan | `#6CF4FF` | Site signal, film type and dots |
| Heat | `#FF5D3A` | Thermal light, film anomaly |
| Text / film paper | `#F4F7FF` | Primary type, film paper card |
| UN blue | `#009EDB` | Official UN emblem only |

Thermal colour is never the only carrier of meaning. The film and FAQ label the
same thing in text. The film uses the same ink, blue, cyan, heat and paper as the
site; it has no red. The Falsity mark stays blue and the UN emblem stays white.

## Type

- **Display and body:** Bricolage Grotesque, 400–600. Hero and film headlines at
  0.9–0.98 line height and no tighter than -0.04em. The site is one family; it
  gives the small answers the same voice as the title.
- **Film metadata:** Geist Mono, 13–16px, uppercase, tracked. It is data, not
  costume.

Self-hosted in `docs/assets/fonts/`. Licences: SIL Open Font License 1.1, included
beside the files. No webfont request leaves the page.

## Layout

- **Exactly two viewports.** The hero is the product, the film and the download.
  The second is the FAQ and nothing else. No how-it-works, privacy, programme or
  install sections.
- **One fixed canvas** behind both viewports. The same moving field is behind the
  hero and the FAQ. No section panels, no stacked cards.
- Content width: `min(calc(100% - 48px), 1260px)`.
- **Top bar:** Falsity, FAQ, the official UN emblem, the official GitHub mark,
  Download. It floats over the field with a gradient scrim. The actual optimised
  Octocat mark and UN emblem replace the earlier custom roundel and outline icon.
- **Hero:** the name, one claim, one consequence, one constraint, one download on
  the left; the 16:9 film on the right. The film is the explanation.
- **FAQ:** a large `FAQ` label on the left and native `details`/`summary` rows on
  the right.
- No footer. The FAQ carries the synthetic-call answer and the UN question.
- Mobile is composed, not collapsed: one column, full-width type, 16px gutters,
  the same top bar. The wordmark hides below 760px; the marks and download stay.

## Motion

- The field is the main motion: 18–24px halftone dots with a travelling
  sinusoidal radius field, a drifting thermal ribbon, and a slow scan. It runs at
  a capped 30fps.
- The field covers the whole viewport and continues across both screens. It
  pauses when the tab is hidden and respects `prefers-reduced-motion`.
- The film autoplays muted and loops. Its five cuts land on a 120 BPM grid. The
  sound and motion buttons sit beneath the film; sound is explicit, never
  forced.
- Pause stops the film and the field. Reduced motion starts paused; the visitor
  can press play.
- No scroll-reveal animation, no scroll-jacking, no marquee. Content is visible
  without JavaScript; the fallback field is a still of the same system.

## Components

- **Brand mark:** blue smiley + "Falsity" in Bricolage.
- **Programme mark:** the official UN emblem, sourced as artwork, used with
  "Made for the UN Feminism & AI programme". It is not a custom roundel and it is
  not an official UN product seal.
- **Repository mark:** the official GitHub mark, in white for the dark bar.
- **Film window:** 16:9, one thin border, no browser chrome. The film carries its
  own labels and end card. The site adds only sound and pause.
- **Controls:** two icon buttons, focus-visible, `aria-pressed`, labels that
  change with state. No caption row.
- **FAQ:** native `details`/`summary` with a rotating chevron; no scripted
  accordion.
- **Field fallback:** a still from the same canvas. No graphic from the old
  design is reused.

## Film

- 15 seconds, 1920×1080, 30fps. Five three-second cuts on a 120 BPM grid.
- **World:** a brutalist data dossier in Falsity's palette. Ink navy `#030817`,
  paper `#F4F7FF`, blue `#4D8FFF`, cyan `#6CF4FF`, heat `#FF5D3A`; no red.
  White/navy halftone plates; blue/cyan 3D signal cubes; thermal-orange data
  field; white ROI; hard cuts; giant Bricolage type and Geist Mono labels.
- **Beats:** white halftone telephone on navy; paper-white card with a navy
  halftone face; full-bleed glitch face; the product overlay; the end card.
- **Copy:** "We trusted a voice." → "Then we trusted a face." → "They said a face
  couldn't be made. It can." → "Falsity shows where." → "A second look at every
  frame."
- **Archive:** a still from *Television Commercials: Telephone* (1970), Prelinger
  Archives, public domain. No old audio and no old copy is reused.
- **Modern call:** simulated. The face is AI-generated; the voice is synthetic
  British TTS. The film labels it `SYNTHETIC`; the FAQ answers "Is the call
  real?".
- **Product overlay:** the ROI, thermal-orange data field, scan and `WATCH`
  label are simulated. No real call is recorded.
- **Sound — one motif per idea, not a texture strip:**
  - `F/A` telephone dial tone + two rotary clicks = the old voice (0–3s).
  - CRT power-on at 3s = the screen; the 4/4 machine clock starts there. The
    first three seconds are a heartbeat, not a dropped beat.
  - The same `F/A` carrier, bitcrushed at 6s = the synthetic face corrupting the
    telephone signal.
  - One reversed `F/A` carrier into 9s = the old voice becoming data.
  - `A/E` sonar at 9.72s = Falsity's threshold; the `WATCH` label crosses.
  - `A-C-E` minor from 12s = the telephone's major third resolves into the
    score's minor chord. The `F` is gone; the `A` stays.
  - No scanner ticks, UI beeps, chimes, random impacts or generic risers.
- **Score:** original 120 BPM: heartbeat → 4/4 machine clock at the screen →
  bitcrushed break at the synthetic → full drop at Falsity → minor resolve.
- **Voice:** a British female Kokoro voice, processed for presence and clarity.
  No vintage filter on the narration.
- **UN emblem:** official artwork on the end card, with "Made for the UN Feminism
  & AI programme". Falsity is not a UN product.
- **No provenance on the site:** the page does not name the archive or the
  production sources. The production record is in `STORYBOARD.md`.
- **Storyboard:** `STORYBOARD.md`.

## Accessibility

- WCAG AA text and control contrast on the ink field. Secondary text is not the
  only copy of an instruction.
- Visible focus on every link, button and summary.
- Skip link, keyboard-operable controls, `aria-pressed` with changing labels.
- Reduced motion stops the field and the film until the visitor presses play.
- The film carries its story in text, so it works muted. Sound is opt-in.
- The film labels the synthetic beat (`03 / SYNTHETIC`) and the site answers
  whether the call is real.
- No motion is required to understand the claim, the limits or the download.

## Do not

- Invent customers, benchmarks, funding, press or official UN endorsement.
- Describe the UN emblem as a custom brand mark or Falsity as a UN product.
- Say the tool "proves" a face is real or fake, or name a manipulation method it
  does not identify.
- Add a synthetic egg-face or any other stand-in for the product.
- Replace the blue/cyan/thermal field with a generic startup gradient.
- Add solid section panels that break the one-field idea.
- Add a third viewport, a footer, a card grid or a feature catalogue.
- Put archive names, source links or production provenance on the site. That is
  not product information; it stays in the production record.
- Reintroduce red into the film. The film's accents are blue, cyan and thermal
  orange; red belongs to the reference, not to Falsity.

## Source of record

- `PRODUCT.md` — product brief and constraints.
- `STORYBOARD.md` — film beats, timings, assets and credits.
- `docs/styles.css` — live tokens and rules.
- `docs/field.js` — the field.
- `docs/index.html` — the two-viewport structure.
- `README.md` — public promise, install and limits.
