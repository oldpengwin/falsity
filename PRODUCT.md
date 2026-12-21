# Product

<!-- impeccable:product-schema 1 -->

This file was written from the owner's explicit brief on 2026-12-21. No
additional product interview was performed; inferred items are marked.

## Platform

web

## Stack

Static HTML, CSS and JavaScript for the GitHub Pages site. The Windows
application and its standalone build remain outside this site.

## Users

People in live video calls who want a second opinion on the picture. Primary
users are call participants, moderators, researchers, civil-society
practitioners and programme audiences who need a local tool that does not send
their meeting to a server. Secondary users are people evaluating Falsity before
downloading it.

## Product Purpose

Falsity is a free Windows overlay that watches a framed region of a video call
and surfaces visual anomalies as a heat field. Success means a visitor
understands the offer in one viewport, trusts the privacy model, and can install
the app without reading internal documentation.

## Positioning

A local, deterministic visual check with no pre-trained model, no model
download, no cloud and no telemetry. It reports evidence against the stream's
own measured baseline rather than claiming to prove a face is real or fake.

## Operating Context

Windows 10 version 2004 or later, x64. The user places the overlay over a video
call (Zoom, Meet, Teams or any captured screen), keeps a little background
visible and lets it calibrate. The website is a GitHub Pages marketing surface
for the same product. The public binary is the live overlay; the private
development source contains additional file-forensics tools.

## Capabilities and Constraints

Confirmed:

- A free, local, screen-overlay build for Windows.
- No pre-trained weights, no learned face detector and no model runtime.
- No telemetry or background upload by default.
- No source code in the public repository or the public binary.
- The compiled build is unsigned and may trigger Windows SmartScreen.
- The binary is the live overlay; the file bitstream, provenance and
  steganography tools and the optional active-probe sender are not in the public
  build.
- A per-user Windows installer with a Start Menu shortcut and uninstaller, plus
  the portable archive.
- A 36-second public-domain found-footage advert, recut as the site demo.
- The public site has to remain deployable on GitHub Pages with no build server.

Undecided or owner-supplied:

- The exact UN programme affiliation and its display rules. The owner supplied
  the phrase "UN Feminism and AI programme". No official UN emblem asset was
  supplied.

## Brand Commitments

- The name **Falsity**.
- The existing blue smiley mark and the heat-field visual language.
- The phrase "A second look at every frame" is the current public promise.
- The owner's requested programme line: **UN Feminism & AI programme**.
- The owner wants a clean, modern startup presentation, not a research-paper
  layout.
- The current blue, cyan and thermal-orange material treatment is the starting
  point for the website and README; it may be extended but not replaced with an
  unrelated identity.
- One continuous dynamic halftone/heat field behind the whole site, not a stack
  of section panels.
- A found-advert demo: a public-domain 1970 telephone commercial recut on the
  same field. The archive frame stays 4:3 within a 16:9 cut.
- The UN mark is a custom typographic programme mark. No official UN emblem or
  programme URL was supplied.

## Evidence on Hand

- Public source-free release repository: https://github.com/oldpengwin/falsity
- The 0.1.0 Windows release, installer and portable archive.
- The reskinned advert: `docs/assets/demo.mp4`, with `demo-web.mp4` for the
  site.
- `heat.png` — the synthetic test pair heat field.
- `falsity-logo.png` — the blue smiley mark.
- The private source repository and the 105-test suite.
- No testimonials, customers, funding, benchmark results or press coverage are
  available and none may be invented.

## Product Principles

- Local by default; the meeting is not uploaded.
- Evidence, not a verdict.
- No learned population prior; the method is fixed and inspectable in principle.
- The interface should make the signal legible before it explains the maths.
- The public build must be honest about what it does not contain.

## Accessibility & Inclusion

- WCAG AA contrast for text and controls.
- Keyboard-reachable navigation and visible focus states.
- Reduced-motion treatment for every nonessential animation.
- The site should work on mobile, tablet and desktop widths.
- The programme line must not be presented as an official UN endorsement unless
  the owner supplies the authorisation.
- The advert carries embedded captions and a visible Sound control.
