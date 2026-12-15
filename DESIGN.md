---
name: jackhaek.dev
description: A pilot's kneeboard stack of flight test cards, printed in black ink on white card stock over sage twill.
colors:
  sage: "#8b9072"
  sage-deep: "#6d7257"
  sage-shade: "#565b44"
  sage-ink: "#1b1e14"
  card: "#fcfcf9"
  card-tint: "#f1f2ec"
  card-yellow: "#f3d64e"
  ink: "#15171a"
  ink-2: "#474b45"
  ink-3: "#6a6e67"
  rule-soft: "#c9ccc3"
  red: "#c3261c"
  red-deep: "#8e1a12"
  metal-hi: "#e4e6e3"
  metal: "#b9bdb8"
  metal-lo: "#8f948e"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 1.6rem + 5.4vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 72"
  headline:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.4rem, 1.6rem + 3vw, 4rem)"
    fontWeight: 900
    lineHeight: 0.92
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  section:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.7rem, 1.3rem + 1.4vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 78"
  title:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 850
    lineHeight: 1.02
    fontVariation: "'wdth' 76"
  lead:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 88"
  label:
    fontFamily: "Archivo Variable, Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.08em"
    fontVariation: "'wdth' 90"
  data:
    fontFamily: "B612 Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    fontFeature: "'tnum'"
rounded:
  card: "2px"
  stamp: "3px"
  clip: "6px"
spacing:
  s-1: "0.25rem"
  s-2: "0.5rem"
  s-3: "0.75rem"
  s-4: "1rem"
  s-5: "1.5rem"
  s-6: "2rem"
  s-7: "3rem"
  s-8: "4rem"
  s-9: "6rem"
  s-10: "8rem"
  gutter: "clamp(1rem, 0.4rem + 2.4vw, 2.5rem)"
  page-max: "1280px"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.card}"
    padding: "0 1.5rem"
    height: "46px"
  button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    typography: "{typography.button}"
    rounded: "{rounded.card}"
    padding: "0 1.5rem"
    height: "46px"
  button-solid-hover:
    backgroundColor: "{colors.sage-shade}"
    textColor: "{colors.card}"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  card-yellow:
    backgroundColor: "{colors.card-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  card-head-cell:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0.5rem 1rem"
  stamp:
    textColor: "{colors.red}"
    rounded: "{rounded.stamp}"
    padding: "0.2em 0.6em 0.15em"
  stamp-ink:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.stamp}"
  tab:
    backgroundColor: "{colors.sage-deep}"
    textColor: "{colors.card}"
    typography: "{typography.label}"
    padding: "0 1rem"
    height: "40px"
  tab-selected:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
  clip-bar:
    backgroundColor: "{colors.metal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.clip}"
    height: "58px"
  input:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "0"
    padding: "0.5rem"
---

# Design System: jackhaek.dev

## Overview

**Creative North Star: "The Kneeboard Stack"**

Every page is a flight test card clipped to a pilot's kneeboard. The ground is sage flight-suit twill, and it stays visible: it carries 30 to 60 percent of every viewport, with section headings printed straight onto it. On top sit white bond cards printed in black ink: a header block of labelled cells, ruled section bands, numbered test points, checkboxes, a revision cell. A brushed-aluminium clip across the top of the viewport holds the navigation. The site reads as paperwork from a test range, not as a developer portfolio.

The density is that of a real test card: compact labelled cells, hairline and 1.5px rules, uppercase condensed grotesk for structure, generous reading measure for prose. Colour is rationed. Black ink does nearly everything; red ink is the pen and the rubber stamp (limits, stamps, check marks, the current-state rule, form errors); one card in the stack is yellow, the debrief. Motion is physical paper behaviour: cards deal off the stack, lean toward the pointer, lift on hover; the home card pins in place while you scroll and flies a five-beat sortie (Preflight, Live, Virtual, Constructive, One picture), the WebGL maneuver sketch adding each kind of traffic as its beat arrives.

The retired dark, cyan-accented "Kinetic Blueprint" world (described in the obsolete `src/kinetic_logic.md`) is the anti-reference: no dark ground, no neon accent, no glow, no split hero with a row of equal cards.

**Key Characteristics:**
- Sage twill ground, white card stock, black ink; red only as pen and stamp; one yellow card.
- One text family, Archivo, driven along its width axis; B612 Mono only for measured values, IDs, dates and times.
- Every card opens with a printed header block of labelled cells.
- Paper-on-fabric shadows and slight rotations; nothing glows.
- Motion is paper physics: deal, tilt, lift, tick.

## Colors

Field-kit palette: a muted olive-sage ground, warm-white card stock, near-black ink, and two rationed inks (red and yellow).

### Primary
- **Test-Card Ink** (`ink`): All text, rules and controls on card stock. Solid buttons, the live track and markers in the maneuver sketch, the `::selection` background, list markers. Rules use the same value at 1px (cell dividers) and 1.5px (header block underline, section bands).

### Secondary
- **Range Red** (`red`): The pen and the rubber stamp. Used for: stamps (ACTIVE, IN PROGRESS), the range-limit boundary in the maneuver sketch and its legend, test-point check marks, the current-page rule under the active nav link, the reading-progress rule on writeups, link underlines and link hover in prose, the focus ring, the caret and focus underline in form fields. 5.6:1 on card stock.
- **Error Red** (`red-deep`): Form error text and the failed-send status in the contact modal, where small red text must stay legible.

### Tertiary
- **Debrief Yellow** (`card-yellow`): The single yellow card in the stack (the home debrief/contact card), plus the selection text colour and the ink-on-yellow hover inversions inside that card and the contact modal's close button. Never a second yellow card.

### Neutral
- **Flight-Suit Sage** (`sage`): The page ground, overlaid with a two-direction twill weave and a fine fibre noise. Never a card fill.
- **Sage Deep** (`sage-deep`): Unselected index tabs; scrollbar track.
- **Sage Shade** (`sage-shade`): Solid-button hover; scrollbar thumb.
- **Sage Ink** (`sage-ink`): Text printed directly on the ground: ground headings, counts, notes, back and "all reports" links.
- **Card Stock** (`card`): Every card surface, the hero's secondary-button fill, sketch labels and readout panel.
- **Card Tint** (`card-tint`): Inset areas on cards: code blocks, architecture diagrams, table-row and test-point hover.
- **Ink 2** (`ink-2`): Secondary text on cards and prose body copy (8.6:1).
- **Ink 3** (`ink-3`): Cell labels, captions, descriptions, mono counters (5.1:1).
- **Soft Rule** (`rule-soft`): Hairlines inside a card that must not compete with the printed rules: photo mats, timeline rows, the hatched perf track, pre blocks.
- **Clip Aluminium** (`metal`, with `metal-hi` and `metal-lo`): The sticky kneeboard clip that carries the nav; `metal-lo` draws its lower edge and rivets.

### Named Rules
**The Red Pen Rule.** Red marks what a pilot would mark with a red pen or a stamp: a limit, a stamp, a tick, the current state, an error. It never fills a surface, never decorates a heading, never becomes a brand accent.

**The One Yellow Card Rule.** Exactly one card in the stack is yellow, and it is the debrief: CV and contact. A second yellow surface dilutes the only call to action that has its own colour.

**The Ground Shows Rule.** Sage twill stays visible around and between cards on every page; cards never tile edge to edge into a white page.

## Typography

**Display Font:** Archivo Variable (with Archivo, Helvetica Neue, Arial)
**Body Font:** Archivo Variable, same family
**Label/Mono Font:** B612 Mono (with ui-monospace, SFMono-Regular, Menlo), for data only

**Character:** One grotesk does every job by moving along its width axis: names and titles run condensed (68 to 78 percent) and heavy (800 to 900) in uppercase, labels sit at 85 to 92 percent with wide tracking, body text stays at normal width. B612 Mono, the cockpit-display face, appears only where a number or identifier is being read off an instrument.

### Hierarchy
- **Display** (900, `--fs-display` clamp 3rem to 6rem, line-height 0.86, width 72%, uppercase): The name on the home card and the crew card. The debrief title pushes the same voice further (clamp 3.5rem to 7.5rem, width 68%, line-height 0.82).
- **Headline** (900, `--fs-h1` clamp 2.4rem to 4rem, line-height 0.92, width 72%, uppercase, balanced): Writeup titles on detail cards; the equipment card heading.
- **Section** (800, `--fs-h2` clamp 1.7rem to 2.4rem, line-height 1, width 78%, uppercase): Ground headings printed on the sage, prose h2, modal title. A ground heading may carry a small count beside it on the same baseline ("3 of 5 filed").
- **Title** (850, 1.55rem, line-height 1.02, width 76%, uppercase): Report-card titles; the lead report scales to clamp 1.8rem to 2.6rem. Prose h3 is the sentence-case sibling (700, 1.3rem, width 92%).
- **Body** (400, 1.0625rem, line-height 1.6; prose 1.72, measure 68ch, colour ink-2): All running text. Lead copy is 1.2rem.
- **Label** (600 to 700, 0.6875rem to 0.75rem, tracking 0.08em to 0.12em, width 85 to 92%, uppercase): Cell labels, card-rule heads, section bands, tabs, nav links, go-links, field labels.
- **Data** (B612 Mono 400, 0.75rem, tabular figures): Card numbers, report IDs (TR-4F2), dates (2025.06.15), the revision cell, the sketch clock and readouts, test-point numbers, stat values (1.6rem), years logged, perf values, section-band counters, code.

### Named Rules
**The Instrument Mono Rule.** B612 Mono is reserved for values read off an instrument: measured numbers, IDs, dates and times (`.cell-value--data`, stat and perf values, readouts, code). Names, roles, categories and prose are never mono.

**The No Kicker Rule.** A heading never gets an eyebrow, kicker or overline above it. Context lives in the card's header block cells or in a count on the heading's own baseline.

**The Plain Title Rule.** Collection titles authored in `SNAKE_CASE` are displayed through `displayTitle()` as plain words (known acronyms such as FFT, LVC, GAN stay upper-case). The CODE_NAME voice is retired from the UI.

## Layout

Single page frame: content max 1280px plus a fluid gutter (clamp 1rem to 2.5rem) on each side. The clip bar spans the same width, sticky at the top; the first card tucks 6px under it.

The home page is a stack of three cards with ground between them: the sortie card (header block with a live Phase cell, a full-body maneuver sketch, one page of copy per beat on the left, and the test-point table across the foot; the card is sticky for five viewport heights of scroll), the test reports (a lead report across the full row, then two below in a two-column grid, each slightly rotated), the equipment card, and the yellow debrief card. Sections are separated by 6rem of ground (`s-9`). Index pages put a ground heading and tabs on the sage above a grid of cards. Detail pages are one long card, max 900px: a centred title block (title, stamp, objective, equipment), the photo, then a single 68ch reading column centred in the card. Paragraphs stay left-aligned; takeaways (stat strips and callouts) are centred.

Spacing runs on a ten-step scale from 0.25rem to 8rem (`s-1` to `s-10`). Card header cells use 0.5rem by 1rem; card bodies 1rem to 3rem depending on weight.

Responsive: at 1100px secondary header cells drop; at 900px the sortie's beat copy becomes a band across the bottom of the sketch (the camera's view offset keeps the scene above it), test-point names drop to their TP numbers, and report grids go to one column; at 760px the debrief collapses to one column; at 640px the clip drops the role line; at 480px the header block shrinks to two cells.

## Elevation & Depth

Depth is paper lying on fabric. Cards carry a layered, sage-tinted shadow (a contact shadow, a short drop and a long soft fall), and many are rotated a fraction of a degree, so the stack looks handled rather than laid out. There is no glow, no blur and no coloured shadow. Inside a card, depth is printed: rules and tints, not shadows, except for mounted photos, which sit on a white mat with their own small shadow and a slight rotation.

### Shadow Vocabulary
- **Card at rest** (`--shadow-card`: `0 1px 1px rgba(27,30,20,0.22), 0 6px 10px -4px rgba(27,30,20,0.28), 0 22px 40px -18px rgba(27,30,20,0.45)`): Every card.
- **Card lifted** (`--shadow-lift`: `0 2px 2px rgba(27,30,20,0.2), 0 14px 22px -8px rgba(27,30,20,0.32), 0 40px 60px -26px rgba(27,30,20,0.5)`): A report card on hover, together with a 6px lift.
- **Clip** (`0 2px 2px rgba(27,30,20,0.2), 0 10px 18px -10px rgba(27,30,20,0.4)`): The aluminium nav clip.
- **Mounted photo** (`0 6px 12px -8px rgba(27,30,20,0.5)` to `0 8px 18px -10px rgba(27,30,20,0.45)`): Photos matted on a card.

### Named Rules
**The Paper On Fabric Rule.** Shadows are always tinted with sage ink (27,30,20), never neutral black, and always fall downward. Anything that is not a sheet of paper or the metal clip has no shadow.

## Shapes

Card stock is cut square: 2px corners on cards and buttons, 3px on stamps and the tops of index tabs, 6px only on the bottom corners of the aluminium clip. Form fields are write-in lines (a 1.5px bottom rule, no box, no radius). Structure is drawn with rules: 1.5px ink under a header block and above section bands, 1px ink between cells, soft rules for hairlines. Checkboxes are 20px ink squares; a dashed box marks a test point that leaves the page. Rotations are small and fixed per element (between -0.6 and 1 degree on cards and photos, -4 degrees on stamps).

## Components

### Buttons
Printed controls, uppercase and condensed.
- **Shape:** square-cut (2px), 1.5px ink border, 46px minimum height.
- **Outline (default):** transparent fill, ink text; inverts to ink fill with card-stock text on hover; presses down 1px on active. On the hero card the outline button takes a card-stock fill so it holds over the sketch.
- **Solid:** ink fill, card-stock text; hover shifts to sage shade. On the yellow debrief card both buttons invert to ink with yellow text on hover.
- **Icons:** inline 16px stroked SVG, square caps.
- **Go-link:** a label-size uppercase text link with an arrow that slides 4px on hover; used inside cards and on the ground ("Read report", "All reports", back links).

### Cards / Containers
- **Corner Style:** 2px.
- **Background:** card stock; the debrief card alone is yellow.
- **Shadow Strategy:** card at rest; report cards lift on hover (see Elevation & Depth).
- **Header block:** every card opens with a grid of labelled cells (label over value), divided by 1px ink and underlined with 1.5px ink. Values that are IDs, dates or revisions use the data face.
- **Rule head:** a label-size band between a 1.5px top rule and a 1px bottom rule titles a section inside a card.

### Stamps
Rubber stamps for status: a 2px currentColor border, 3px corners, uppercase heavy condensed label, rotated -4 degrees, multiplied onto the paper at 92% opacity. Red for live status (ACTIVE, IN PROGRESS); the ink variant for settled status (COMPLETED, ARCHIVED) and the SYNTHETIC DATA mark on the sketch.

### Tabs (filters)
Index tabs on the ground: sage-deep fill with card-stock text, top corners rounded 3px, sitting 4px low; hover raises them flush; the selected tab turns card stock with ink text, reading as the tab of the card beneath.

### Equipment list
Tags printed as a run of small items, each led by a square bullet in ink-3; no pills, no chips.

### Inputs / Fields
- **Style:** write-in lines on card stock: translucent white fill, no border except a 1.5px ink bottom rule, uppercase micro label above.
- **Focus:** fill goes to card stock, the rule turns red and doubles in weight, caret is red.
- **Error:** red rule, error text in error red at 650 weight.

### Navigation
The kneeboard clip: a sticky brushed-aluminium bar with rivets at each end, the name in heavy condensed uppercase with the role beside it, and uppercase label-size links. Hover draws a half-length red rule under a link; the current page carries the full-length red rule.

### Test-point table (signature)
Across the foot of the sortie card: six numbered test points (TP-1 to TP-6, mono), each with a checkbox and a name. TP-1 to TP-4 are the sortie's beats: clicking one scrolls to it, the current beat takes a pressed cell, and a red check mark draws itself into the box (600ms stroke) once the beat is flown. TP-5 (test reports) and TP-6 (debrief) tick as those sections scroll into view.

### Maneuver sketch (signature)
A three.js figure filling the home card body, drawn like a test card prints: black-ink grid and dashed range rings on card stock, a red dashed range boundary, a live aircraft (solid track, ink-filled marker), virtual aircraft (dashed) and constructive ground units (dotted), each tagged with a mono label; a legend, a SYNTHETIC DATA ink stamp and a mono readout (clock, altitude, ground speed, heading). Scroll drives a story value from 0 to 4 (`setStory`): the camera eases between one keyframe per beat (high overview, chase view on the live jet, wider oblique, plan view) while the live, virtual and constructive tracks fade in on their beats and dashed datalinks join them in the last. The scene is pushed right of the copy on desktop and above the copy band on narrow screens with `setViewOffset`; labels de-collide and stay on the card. The pointer adds slight parallax. Without WebGL the readout hides and the copy stands alone.

### Prose blocks (MDX)
The `.prose` vocabulary for writeups: numbered section bands (rule head with a mono 01, 02 counter), boxed callouts with an uppercase lead, stat grids as ruled data tables with mono values, architecture diagrams in mono on card tint with red highlights, a dev timeline as a ruled flight log, performance bars (ink fill drawing across a hatched track when revealed), matted photos, Mermaid diagrams in a ruled box, KaTeX display math. Links are ink with a red underline.

### Motion
- **Scroll reveal:** elements marked for reveal rise 18px and fade in (700ms, ease-out `cubic-bezier(0.16, 1, 0.3, 1)`); visible by default without JS.
- **Deal:** report cards on the home and projects pages deal off the stack, driven by scroll (`animation-timeline: view()`), sliding up and in from a rotated offset; re-dealt when a filter changes.
- **Tilt and lift:** report cards lean toward a fine pointer (up to 5 degrees) and lift 6px on hover.
- **Ticks:** test-point check marks draw on as sections are reached.
- **Reading progress:** a 3px red rule under the clip grows with page scroll on writeups.
- **Modal:** the contact card drops in with a small rotation (420ms).
- **Reduced motion:** reveals show immediately, deal and tilt are off, transitions collapse, and the maneuver sketch holds a still frame with no camera drift.

## Do's and Don'ts

### Do:
- **Do** keep the sage twill ground visible around every card; print section headings directly on it in sage ink.
- **Do** open every card with a header block of labelled cells, and put IDs, dates and revisions in the data face.
- **Do** keep red to limits, stamps, check marks, the current-state rule, focus and form errors.
- **Do** use Archivo's width axis for hierarchy: condensed and heavy for names and titles, normal width for reading.
- **Do** pass collection titles through `displayTitle()` before display.
- **Do** give every motion a reduced-motion state that shows the content at rest.

### Don't:
- **Don't** put an eyebrow, kicker or overline above any heading.
- **Don't** use B612 Mono for names, roles, categories, labels or prose.
- **Don't** add a second yellow card or use yellow as a general accent.
- **Don't** fill surfaces with red or use it to decorate headings.
- **Don't** use glows, neutral-black shadows, rounded pills or a dark ground; the dark cyan "Kinetic Blueprint" look is retired.
- **Don't** show `SNAKE_CASE` CODE_NAME titles in the UI.
