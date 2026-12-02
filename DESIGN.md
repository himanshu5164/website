---
name: DSA with C++ for Beginners
description: A DSA course read as a bus route; every chapter is a stop on a rolling depot destination board.
colors:
  depot: "#0e3a2e"
  depot-deep: "#082a20"
  legend: "#ffd200"
  legend-hover: "#ffe14d"
  turn-soft: "#fff0a3"
  calico: "#f2efe6"
  calico-bright: "#fbf9f3"
  calico-code: "#e6e2d4"
  ink: "#14211c"
  ink-2: "#47554e"
  rule: "#c8c4b4"
  code-ink: "#e9e5d8"
  code-gutter: "#7f9a8c"
  good: "#0b6b3a"
  good-soft: "#e8f5ec"
  bad: "#b42318"
  bad-soft: "#fdf0ee"
typography:
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(2.1rem, 10vw, 4.2rem)"
    fontWeight: 900
    lineHeight: 0.92
    fontVariation: "'wdth' 62"
  route-number:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "clamp(4rem, 20vw, 7.5rem)"
    fontWeight: 900
    lineHeight: 0.9
    fontVariation: "'wdth' 62"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 68"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 68"
  label:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "1rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.05em"
    fontVariation: "'wdth' 70"
  body:
    fontFamily: "Literata, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  code:
    fontFamily: "JetBrains Mono, Consolas, monospace"
    fontSize: "0.84rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "'liga' 0, 'calt' 0"
rounded:
  none: "0px"
spacing:
  gutter: "16px"
  tape: "22px"
  touch: "44px"
  column: "68ch"
  rail: "250px"
  rail-gap: "3.5rem"
  page: "1212px"
components:
  button-ink:
    backgroundColor: "{colors.depot}"
    textColor: "{colors.legend}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.6rem"
  button-ink-hover:
    backgroundColor: "{colors.depot-deep}"
  button-turn:
    backgroundColor: "{colors.legend}"
    textColor: "{colors.depot}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.6rem"
  button-turn-hover:
    backgroundColor: "{colors.legend-hover}"
  button-quiet:
    textColor: "{colors.depot}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.55rem 1.3rem"
  destination-board:
    backgroundColor: "{colors.depot}"
    textColor: "{colors.legend}"
    padding: "0 16px 14px"
  current-window:
    backgroundColor: "{colors.depot}"
    textColor: "{colors.legend}"
    height: "50px"
  feature-box:
    backgroundColor: "{colors.depot}"
    textColor: "{colors.calico}"
    rounded: "{rounded.none}"
    padding: "1.25rem 1.2rem 1.35rem"
  feature-box-watch:
    backgroundColor: "{colors.legend}"
    textColor: "{colors.depot}"
  widget:
    backgroundColor: "{colors.calico}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  code-panel:
    backgroundColor: "{colors.depot}"
    textColor: "{colors.code-ink}"
    typography: "{typography.code}"
    rounded: "{rounded.none}"
  code-line-marked:
    backgroundColor: "{colors.legend}"
    textColor: "{colors.depot}"
  input-field:
    backgroundColor: "{colors.calico-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  input-field-turn:
    backgroundColor: "{colors.turn-soft}"
  toc-number:
    backgroundColor: "{colors.depot}"
    textColor: "{colors.legend}"
    size: "3.4rem"
---

# Design System: DSA with C++ for Beginners

## Overview

**Creative North Star: "The Depot Destination Board"**

The course is a bus route and each chapter is a stop. The site is the destination board every Indian student reads at the bus stand: a drenched depot-green blind with tall chrome-yellow legends, the previous stop half visible above a stitched seam, the current stop filling the window, the next stop half visible below. Reading happens on calico, a calm cloth column; code runs on the green board itself.

The world is made of three dyes and cut cloth. Panels, primary buttons, tabs and the sticky window strip are cut on a bias (slanted parallelograms), never rounded. Rank is shown by inversion: whatever is current, or whatever is the reader's turn, prints green on yellow. A punched eyelet tape runs down the left edge of the board, the cover and the rail as the index. Changes snap one course with a small overshoot, like a blind stepping; nothing glides.

It is light only, built mobile-first at 360px, and it refuses both the soft textbook page and the generic learning-app card grid.

Not yet built, and so not part of the system: a cloth weave texture, brass eyelets, split half-legends inside the window, and larger desktop lettering. Treat them as a future ceiling, not as rules.

**Key Characteristics:**
- Three dyes: depot green, chrome yellow, calico. Green and red exist only for right and wrong.
- Tall condensed caps (Archivo, width 62 to 75, weight 800 to 900) for every legend.
- Literata reading column at 68ch; JetBrains Mono code on green with ligatures off.
- Bias cuts instead of radii; zero corner radius everywhere in the world layer.
- Punched eyelet tape as the index.
- One snap with overshoot (spring stiffness 520, damping 24, mass 0.9); reduced motion honoured.

## Colors

A three-dye cloth palette: one drenched dark green, one chrome legend yellow, one warm calico; everything else is a shade of those three or a verdict colour.

### Primary
- **Depot Green** (depot): the board, the cover, the sticky window, feature boxes, code panels, table heads, tabs, primary buttons, outlines on every widget and field. Drenched, not accented.
- **Depot Night** (depot-deep): the eyelet tape ground, the darker prev and next courses on the board, the line-number plate of a marked code line, button hover.

### Secondary
- **Chrome Legend Yellow** (legend): every legend on green, and the current or reader's-turn element inverted (yellow ground, green ink). Hover lifts to a lighter chrome (legend-hover).
- **Turn Wash** (turn-soft): a pale yellow ground for the reader's turn at low weight: the active dry-run row, the turn textarea, hints, freshly printed output.

### Neutral
- **Calico** (calico): the page and all prose. Also the ground of widgets, rails and exercise cards.
- **Bright Calico** (calico-bright): cells, inputs, tables and scene props that sit on calico and need to read as a slightly lighter patch.
- **Calico Shade** (calico-code): inline code on calico surfaces.
- **Ink** (ink) and **Ink Two** (ink-2): reading text and secondary text on calico; ink-2 also marks locked stops.
- **Rule** (rule): dashed dividers between stops and table cells.
- **Code Ink** (code-ink) and **Gutter Green** (code-gutter): text and line numbers on green code panels. Syntax keywords take legend yellow; strings a pale green (#a9dba0); comments a grey green (#95b0a2); numbers white.

### Verdict
- **Right Green** (good, good-soft) and **Wrong Red** (bad, bad-soft): only for right and wrong answers, solved marks, and done tallies.

### Named Rules
**The Three Dyes Rule.** Every surface is depot green, chrome yellow or calico. No fourth hue enters the world. A new colour is a new world, not a token.

**The Verdict Rule.** Green and red mean right and wrong, nothing else, and never alone: every verdict carries a word and a check or cross icon.

**The Inversion Rule.** Rank is inversion. The current stop, the current section tab, the lit cell, the marked code line, the pressed segment and the reader's turn all print green on yellow. Do not rank with size, glow or a new colour.

## Typography

**Display Font:** Archivo variable (with Arial Narrow, sans-serif), loaded at width 62 to 125, weight 400 to 900.
**Body Font:** Literata (with Georgia, serif), optical sizing on.
**Label/Mono Font:** JetBrains Mono (with Consolas, monospace), ligatures and contextual alternates off.

**Character:** A tall, tight, painted-legend sans set entirely in caps, against a bookish serif that carries every sentence. The mono sits on the green board, not on the page.

### Hierarchy
- **Route number** (900, clamp(4rem, 20vw, 7.5rem), 0.9, width 62%): the chapter number in a 3px yellow-outlined box on the board.
- **Display** (900, clamp(2.1rem, 10vw, 4.2rem), 0.92, width 62%, caps, balanced): the chapter title on the board. The cover title runs larger (clamp(3.6rem, 19vw, 8rem), 0.86) and the prev and next courses run at clamp(2rem, 9vw, 3.4rem) at 0.45 opacity.
- **Headline** (900, 1.9rem, 1, width 68%, caps, depot): section headings, led by a section number plate (green plate, yellow figures, width 75%).
- **Title** (900, 1.35rem, width 68%, caps): sub-sections; widget titles and stop titles in the contents run at 1.2 to 1.45rem, width 66%.
- **Window legend** (900, 1.15rem, width 66%, caps): the sticky strip; section number in calico, heading in yellow, ellipsis when long.
- **Label** (800 to 900, 0.85 to 1rem, width 70 to 75%, caps, tracking 0.04 to 0.1em): buttons, box labels, rail links, table heads, chips, the language switch.
- **Body** (400, 1.0625rem, 1.65): prose in a 68ch column, text-wrap pretty.
- **Code** (400, 0.84rem, 1.55; 0.72rem under 420px): code panels with a hanging indent: wrapped lines hang under the text column, never under the line number.

### Named Rules
**The Painted Legend Rule.** Every legend is Archivo caps at width 62 to 75 and weight 800 to 900. Narrower and heavier as it gets larger. No sentence-case headings, no wide or light Archivo.

**The Calico Column Rule.** Reading text is Literata at 68ch on calico. Legends never run as paragraphs, and prose never sits in condensed caps.

**The No Ligature Rule.** Code turns off ligatures and contextual alternates so `!=`, `<=` and `->` read as typed.

## Layout

Mobile-first from 360px. The page gutter is 16px. On a phone the chapter is a stack: full-width destination board, sticky current window, a fold-out stop list (a 48px toggle under the board, closed by default), then the calico column.

At 1000px and wider the chapter body becomes a grid: a 250px sticky rail of stops on the left, a 3.5rem gap, then the column at 68ch, inside a 1212px page (1180px content plus gutters). The board bar, board courses and window legend all align to that same 1180px measure. The contents page runs inside 1000px.

Every touch target is at least 44px: language buttons, window route plate, scrubbers and sliders, the rail toggle (48px). Smaller breakpoints adjust density, not structure: 420px tightens code and dry-run cells, 520px lays segmented controls in one row, 640px sets the call-vs-reference cards side by side.

### Named Rules
**The 360 First Rule.** Design at 360px and widen. Desktop adds the rail; it does not add new content.

**The Touch Rule.** No interactive target under 44px in either dimension.

## Elevation & Depth

Flat. Depth is cloth, not light: darker courses (depot-deep) behind the half-visible stops, a stitched seam (3px dashed in black at 55%) between courses, the eyelet tape punched through the edge, and outlines (2px solid or dashed depot) around calico panels. The sticky window sits above the page by z-index and its bias-cut bottom edge, not a shadow.

### Named Rules
**The Cut Cloth Rule.** No drop shadows. A surface separates by dye, outline, seam or cut.

## Shapes

Zero radius throughout. Form is the bias cut: a parallelogram or trapezoid made with clip-path.
- Feature boxes: both long edges slanted by 10px (top rises left to right, bottom mirrors).
- Primary buttons, the contents "you are here" tag and the rail's current section number: 6 to 8% slant on both ends.
- Widget title tabs and box label tabs: square on the left, cut at 88 to 90% on the bottom right.
- The window strip: bottom edge falls 10px to the left; its route plate is cut at 82% on the bottom right.
- The celebration toast: a 4% slant.

The eyelet tape is the other recurring shape: a 22px strip of 4px calico holes ringed in green, repeating every 30 to 34px.

Dashed outlines mean "stitched" or "not yet": pattern boxes, the quiet button, output panels, locked stops, and the ticket prop.

### Named Rules
**The Bias Rule.** Corners are cut, never rounded. If a container needs emphasis, slant it; do not round it.

## Components

### Destination Board (signature)
The chapter header. Depot green, 16px gutter, 14px bottom padding, eyelet tape down the left edge. A top bar carries the Contents link (yellow caps, 0.06em tracking) and, in yellow outline, the XP chip and language switch. Below it, the previous stop's legend half shows on a depot-deep course, a stitched seam, the current course (route number in a yellow-outlined box plus the chapter title in yellow display caps), a second seam, and the next stop half showing. Changing chapter snaps the current course in from below and out above with the STEP spring.

### Current Window (signature)
A 50px sticky strip at the top of the viewport, depot green with a bias-cut bottom edge. On the left a 44px yellow route plate with the chapter number in green; on the right a glass where the section legend (number in calico, heading in yellow caps) rolls to the section on screen. One snap with overshoot (spring stiffness 520, damping 24, mass 0.9), never a glide. It is decorative for assistive tech; headings carry the structure.

### Navigation: Rail and Eyelet Tape
On desktop, a sticky list of stops with eyelet tape on its left. Links are Archivo caps 0.98rem, width 75%, in ink, divided by dashed rules. The current section's number becomes a yellow bias-cut tab with green figures (`aria-current`). On mobile the rail is a fold-out: a 48px toggle in green caps, list hidden until opened, framed by a 2px green outline.

### Buttons
- **Shape:** bias-cut parallelogram, zero radius.
- **Ink (primary):** depot ground, yellow caps (900, 1rem, width 70%, 0.05em tracking), 0.55rem 1.6rem; hover darkens to depot-deep.
- **Turn:** yellow ground, green caps, same cut; for the reader's action. Hover lifts to the lighter chrome.
- **Quiet:** no ground, green caps, 2px dashed green stitch, square; hover turns the stitch solid.
- **Press:** every button drops 2px on active.
- **Segmented:** a green frame with 2px green gaps; segments calico, the pressed one yellow.

### Feature Boxes
Bias-cut panels in the reading column. Try, Know and default boxes are depot green with calico text, yellow labels and links. Watch-out boxes are inverted: yellow ground, green text. Pattern boxes stay calico, uncut, with a 2px dashed green stitch inset 8px.

### Widgets
Calico panels with a 2px green outline and no radius. The widget title is the tab: depot ground, yellow caps 1.2rem, bias-cut on the right, sitting flush on the panel's top-left edge.

### Code
Code panels are depot green with code-ink text, keywords in yellow. Line-numbered code (CodeLines, TracePlayer) uses a two-column grid so wrapped lines hang under the code, not the numbers. The line being run is marked by inversion: yellow line, green text, its number on a depot-deep plate. The editor is green with a depot-deep gutter and a yellow caret. Output panels are calico with a dashed green stitch.

### Inputs / Fields
Bright calico ground, 2px solid green outline, zero radius. The reader's-turn textarea takes the turn wash. Dry-run cells mark right and wrong with green or red border, soft ground, an icon and a word. Focus is a 3px solid green outline.

### Exercise Route Card
A calico card with a 2px green outline and a full-width green head carrying the yellow label and a level plate (yellow, square). In the ladder the level plate flips to green with yellow figures. Hints sit on the turn wash. Solved marks are square and use the verdict green with a check and a word.

### Contents: Cover and Route Chart
The cover is depot green with eyelet tape, the "DSA · C++" mark in tracked yellow caps, and a huge yellow title (width 62%, line-height 0.86). The route chart is a list of stops under a 3px green rule: a 3.4rem green number plate with yellow figures, the stop title in green caps, dashed rules between rows. Locked stops show a dashed outline plate and ink-2 title; appendices invert their plate to yellow; the current stop carries a yellow bias-cut "you are here" tag.

### Chips and Celebration
The XP chip and language switch are square 2px yellow outlines on green; the pressed language inverts to yellow. A celebration toast drops in as a bias-cut green legend with a yellow border and yellow emphasis, in caps.

### Story Intros and Scroll Scenes
Story intros and scroll-linked scenes (carts, coaches, seats, tickets, halving tracks) are drawn in the same cloth: bright calico props with 2px green outlines, lit items inverted to yellow. Under reduced motion they show their final state.

### Icons
One small set on a 24px grid with a 2px round stroke (play is filled), sized 18px by default, always in currentColor. Icons accompany words; they never replace a verdict word.

## Do's and Don'ts

### Do:
- **Do** keep every surface to depot green, chrome yellow or calico.
- **Do** mark the current stop, current section, lit cell, marked line and the reader's turn by inversion: green on yellow.
- **Do** set every legend in Archivo caps at width 62 to 75, weight 800 to 900.
- **Do** keep prose in Literata at 68ch on calico, and code in JetBrains Mono on green with ligatures off.
- **Do** cut emphasis on a bias with clip-path; keep radius at 0.
- **Do** use the eyelet tape for index edges (board, cover, rail).
- **Do** animate changes with the STEP spring (stiffness 520, damping 24, mass 0.9) and wrap the app in MotionConfig reducedMotion="user"; scroll scenes show their final state when motion is reduced.
- **Do** design at 360px first and keep every target at least 44px.
- **Do** pair every right or wrong colour with a word and a check or cross icon.

### Don't:
- **Don't** add a fourth hue, a dark mode, or per-chapter colours.
- **Don't** use green or red for anything except right and wrong.
- **Don't** round corners, add drop shadows, or glide an element into place.
- **Don't** set headings in sentence case, wide Archivo, or light weights.
- **Don't** put prose in condensed caps or code blocks on calico panels.
- **Don't** build card grids or soft textbook pages.
