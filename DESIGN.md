# Falsity design system

Version 0.1.0 · December 2026

## Idea

**A second look.** The surface is one continuous blue halftone field with a thermal
signal moving through it. Content sits on the field; section panels do not. The
product is the moment a picture stops agreeing with itself, so the interface
should feel like looking at a signal rather than reading a dashboard.

Evidence, not a verdict. The visual language carries the same restraint as the
product: it shows a direction to look, not a certified answer.

## Voice

- Short sentences. Human, precise, unhurried.
- Evidence language: "shows", "surfaces", "asks", "where the picture stops
  behaving like a camera".
- No "AI-powered", "military-grade", "unbreakable", "proves real or fake".
- No invented user numbers, testimonials, benchmarks, funders or press.
- Limits are stated plainly and early enough to matter.

## Palette

| Token | Value | Use |
|---|---|---|
| Ink | `#030817` | Page edge, deep scrim |
| Navy | `#050C2A` | Base field, dark footer |
| Blue | `#1D4CFF` | Action, focus, link energy |
| Cyan | `#6CF4FF` | Signal, labels, active accents |
| Heat | `#FF5D3A` | Thermal anomaly |
| Text | `#F4F7FF` | Primary type |
| Muted | `#B4C1EA` | Secondary type |
| UN blue | `#009EDB` | Programme mark only |

Thermal colour is never the only carrier of meaning. Bands and labels carry the
same information in text, and the thermal field is illustrative evidence rather
than a score.

## Type

- **Display:** Bricolage Grotesque, 500–600. Headlines at 0.92–0.98 line height
  and no tighter than -0.04em.
- **Body:** Geist, 400–600, 1.45–1.65 line height.
- **Labels:** Geist Mono, 10–14px, for status and archive marks only.

Self-hosted in `docs/assets/fonts/`. Licences: SIL Open Font License 1.1, included
beside the files. No webfont request leaves the page.

## Layout

- One fixed, full-viewport canvas behind the entire site. The same field is
  behind the hero, the explanation, privacy, programme, install and FAQ. No
  solid section backgrounds and no stacked cards.
- Content width: `min(calc(100% - 48px), 1260px)`.
- Hero: 100svh, two columns above 1020px, one column below.
- Section rhythm: about 112–120px vertical padding.
- Navigation floats over the field and has no solid bar.
- Mobile is composed, not collapsed: full-width type, 16px gutters, a compact
  menu, and one-column evidence blocks.
- Buttons are pills. Primary is white on dark; blue on the light action panel.
  Hover changes colour, never position.

## Motion

- The background is the main motion: 12px dot grid with a slow sinusoidal radius
  field, two or three drifting thermal sources, a pointer-following source and a
  faint scan line. It runs at a capped 30fps.
- The field keeps moving while the page scrolls. It pauses when the tab is
  hidden and respects `prefers-reduced-motion`.
- The advert autoplays muted. Its narration is available through an explicit
  **Sound** control. The film loop, sound and background share one pause state.
- No scroll-reveal animation, no scroll-jacking, no marquee. Content is visible
  without JavaScript.

## Components

- **Brand mark:** blue smiley + "Falsity" in Bricolage.
- **Programme mark:** a custom typographic UN roundel with a programme line.
  It is not the official UN emblem and must not be described as an official UN
  product seal.
- **Demo window:** 16:9, one thin border, no browser chrome. The embedded advert
  carries the 4:3 archive image on the same field.
- **Heat example:** the synthetic measured field, captioned as synthetic.
- **Band table / facts:** rules and spacing, not boxed cards.
- **FAQ:** native `details`/`summary` with a rotating chevron.
- **Footer:** quiet, credit-bearing, same field showing through at low opacity.

## Accessibility

- WCAG AA text and control contrast; secondary text is not used for the only
  copy of an instruction.
- Visible focus on every link, button, summary and form control.
- Skip link, keyboard-operable menu, `aria-expanded`, `aria-pressed`.
- Reduced-motion stops the field and the video unless the visitor explicitly
  presses play.
- Captions are burned into the advert so the found narration is legible muted.
- Touch targets at least 40px; 44px where the layout allows.
- No motion is required to understand a band, a limit or an action.

## Advert

- Found footage: *Television Commercials: Telephone* (1970), Prelinger Archives /
  Internet Archive, public domain. Recut as a Falsity piece; credited on the
  site, in the README and on the end card.
- The 4:3 archive frame sits on the live thermal field. No side panels.
- The found copy does the setup. Falsity adds one pivot: "Now the picture can be
  made to lie." The end card carries the product promise and the programme line.
- Captions are embedded; the narration is the original public-domain audio.

## Do not

- Invent customers, benchmarks, funding, press or official UN endorsement.
- Present the programme mark as the official UN emblem.
- Say the tool "proves" a face is real or fake, or name a manipulation method it
  does not identify.
- Replace the blue/cyan/thermal material with a generic startup gradient.
- Add solid section panels that break the one-field idea.

## Source of record

- `PRODUCT.md` — product brief and constraints.
- `docs/styles.css` — the live tokens and rules.
- `docs/app.js` — the field.
- `docs/index.html` — the structure.
- `README.md` — public promise, install and limits.
