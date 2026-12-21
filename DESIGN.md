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
| Ink | `#030817` | Page, field base |
| Blue | `#4D8FFF` | Halftone dots, field |
| Cyan | `#6CF4FF` | Signal, active accents |
| Heat | `#FF5D3A` | Thermal light, `watch` |
| Text | `#F4F7FF` | Primary type |
| UN blue | `#009EDB` | Official UN emblem only |

Thermal colour is never the only carrier of meaning. The film and FAQ label the
same thing in text.

## Type

- **Display and body:** Bricolage Grotesque, 400–600. Hero and film headlines at
  0.9–0.98 line height and no tighter than -0.04em. The site is one family; it
  gives the small answers the same voice as the title.
- **Film metadata:** Geist, 16px, uppercase, tracked. No monospace costume.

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
- No footer. The film credit and the UN question live in the FAQ.
- Mobile is composed, not collapsed: one column, full-width type, 16px gutters,
  the same top bar. The wordmark hides below 760px; the marks and download stay.

## Motion

- The field is the main motion: 18–24px halftone dots with a travelling
  sinusoidal radius field, a drifting thermal ribbon, and a slow scan. It runs at
  a capped 30fps.
- The field covers the whole viewport and continues across both screens. It
  pauses when the tab is hidden and respects `prefers-reduced-motion`.
- The film autoplays muted and loops. The sound and motion buttons sit beneath
  the film; sound is explicit, never forced.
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
  own title, source label and end card. The site adds only sound and pause.
- **Controls:** two icon buttons, focus-visible, `aria-pressed`, labels that
  change with state. No caption row.
- **FAQ:** native `details`/`summary` with a rotating chevron; no scripted
  accordion.
- **Field fallback:** a still from the same canvas. No graphic from the old
  design is reused.

## Film

- 15 seconds, 1920×1080, 30fps. A new narrative, not a recolour.
- **Beats:** a 1970 telephone still; a simulated call with an AI-generated face;
  the face made synthetic; Falsity's overlay, frame and heat; the end card.
- **Copy:** "The telephone taught us to trust a voice." → "The screen taught us
  to trust a face." → "They said a face couldn't be made. It can." → "Falsity
  shows where." → "A second look at every frame."
- **Archive:** a still from *Television Commercials: Telephone* (1970), Prelinger
  Archives, public domain. No old audio and no old copy is reused.
- **Modern call:** simulated. The face is AI-generated and the voice is synthetic
  neural TTS. Labels in the film say "Simulated call".
- **Product overlay:** the ROI, heat, scan and `watch` band are simulated in the
  film. No real call is recorded.
- **UN emblem:** official artwork on the end card, with "Made for the UN Feminism
  & AI programme". Falsity is not a UN product.
- **Storyboard:** `STORYBOARD.md`.

## Accessibility

- WCAG AA text and control contrast on the ink field. Secondary text is not the
  only copy of an instruction.
- Visible focus on every link, button and summary.
- Skip link, keyboard-operable controls, `aria-pressed` with changing labels.
- Reduced motion stops the field and the film until the visitor presses play.
- The film carries its story in text, so it works muted. Sound is opt-in.
- The film labels the simulated call and the synthetic subject.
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

## Source of record

- `PRODUCT.md` — product brief and constraints.
- `STORYBOARD.md` — film beats, timings, assets and credits.
- `docs/styles.css` — live tokens and rules.
- `docs/field.js` — the field.
- `docs/index.html` — the two-viewport structure.
- `README.md` — public promise, install and limits.
