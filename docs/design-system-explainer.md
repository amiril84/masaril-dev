# Explainer design system ("Swiss explainer")

Extracted from the blog post
[Project Portfolio Management, explained from scratch](https://blog.masaril.dev/project-portfolio-management-explained/)
(source: `blog/src/styles/project-portfolio-management-explained.css`,
`blog/src/scripts/project-portfolio-management-explained.js`,
`blog/src/fragments/project-portfolio-management-explained.html`).

Use it for long, interactive explainer articles on the blog: management, finance, data and
technology topics that have no visual identity of their own. It is a reading system first and a
dashboard system second: one wide reading column, numbered sections and figures that teach.

---

## 1. Principles

1. **Swiss timetable.** White, black, one signal red, two greys. A strict left edge, thick black
   rules, large red section numerals hanging in a left column.
2. **Every visual teaches.** Each figure has a title, the visual, and a caption that starts with
   **Notice:** and says what the reader should see.
3. **Never colour alone.** Every status carries a word, a glyph or a pattern as well as a colour.
4. **Red means "look here".** Red is used for the accent, for problems (late, over 100%, stop) and
   for the one item to follow in a chart. Never for decoration.
5. **Flat.** No shadows, gradients, rounded corners or accent bars on the side of cards. Depth comes
   from grey panels and 2–3 px black top rules.
6. **Honest numbers.** Made-up teaching numbers carry an `Illustrative` label; tables use tabular
   figures.
7. **Phone first.** Everything must read at 360 px without sideways page scroll.

---

## 2. Design tokens

### 2.1 Colour

All colours are CSS custom properties defined with `light-dark()`, so one set of tokens serves both
themes.

| Token      | Light     | Dark      | Use                                                                 |
| ---------- | --------- | --------- | ------------------------------------------------------------------- |
| `--bg`     | `#ffffff` | `#0e0e0e` | Page background; card background inside panels                      |
| `--ink`    | `#111111` | `#f1f1f1` | Body text, rules, "on track" fill, primary bars                     |
| `--mute`   | `#555555` | `#a9a9a9` | Captions, meta lines, axis labels, field labels                     |
| `--line`   | `#d2d2d2` | `#353535` | Hairlines: table rows, list dividers, chart grid lines              |
| `--panel`  | `#f1f1f1` | `#191919` | Figure and callout background; alternate section band               |
| `--panel2` | `#e3e3e3` | `#262626` | Bar tracks, low heatmap cells                                       |
| `--red`    | `#e4002b` | `#ff5268` | Accent: section numerals, focus ring, sliders, problems, highlights |
| `--onred`  | `#ffffff` | `#ffffff` | Text on red fills                                                   |
| `--g1`     | `#8c8c8c` | `#8a8a8a` | Mid grey: third chart category, stalled pattern, mid heatmap cells  |
| `--g2`     | `#c4c4c4` | `#4a4a4a` | Light grey: fourth chart category, stripes                          |

**Categorical order for charts** (use in this order, at most five series):
`--ink`, `--red`, `--g1`, `--g2`, then a hatch pattern (`--g1` stripes on `--bg`) for "other / none".

**Section bands** alternate `--bg` and `--panel` (`.sec` and `.sec.alt`). Inside an `.alt` band,
figures and callouts flip to `--bg` so they still stand out.

### 2.2 Contrast (WCAG 2.x ratios)

| Pair                  | Light | Dark  | Verdict                            |
| --------------------- | ----- | ----- | ---------------------------------- |
| `--ink` on `--bg`     | 18.88 | 17.09 | AAA                                |
| `--ink` on `--panel2` | 14.71 | 13.40 | AAA                                |
| `--mute` on `--bg`    | 7.46  | 8.21  | AAA                                |
| `--mute` on `--panel` | 6.60  | 7.48  | AA                                 |
| `--red` on `--bg`     | 4.85  | 6.12  | AA                                 |
| `--red` on `--panel`  | 4.29  | 5.57  | Light: AA for large/bold text only |
| `--onred` on `--red`  | 4.85  | 3.15  | Dark: AA for large/bold text only  |
| `#111` text on `--g1` | 5.62  | 5.47  | AA                                 |

See [§9 Known gaps](#9-known-gaps-and-recommended-fixes) for the two weak pairs.

### 2.3 Typography

- **Family:** Archivo, self-hosted with `@fontsource/archivo` (weights 400, 600, 800). Fallback:
  `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`.
- **Numbers:** `font-variant-numeric: tabular-nums` on `body`, so figures line up in tables and
  sliders.
- **Case:** sentence case everywhere (titles, labels, buttons). No all-caps, no letter-spaced
  eyebrows, no monospace labels.

| Role                      | Size                        | Weight | Line height |
| ------------------------- | --------------------------- | ------ | ----------- |
| `h1` article title        | `clamp(34px, 5.4vw, 54px)`  | 800    | 1.08        |
| Section numeral `.num`    | `clamp(56px, 8vw, 112px)`   | 800    | 0.85, red   |
| `h2` section title        | `clamp(28px, 3.8vw, 42px)`  | 800    | 1.08        |
| `h3` subsection           | `clamp(21px, 2.3vw, 25px)`  | 800    | 1.08        |
| `h4` figure / card title  | 18px                        | 600    | 1.08        |
| Deck (standfirst)         | `clamp(18px, 1.8vw, 21px)`  | 400    | 1.5         |
| Body                      | 17px (16.5px under 600 px)  | 400    | 1.6         |
| Small / captions / tables | 15–15.5px                   | 400    | 1.6         |
| Labels, tags, chart text  | 13–14px (13px is the floor) | 600    |             |
| Key figures (KPI, counts) | 26–30px                     | 800    | 1.1         |

Body text is held to `max-width: 70ch` (`.prose`); captions to `80ch`; callouts to `72ch`.

### 2.4 Space, layout and breakpoints

- **Container** `.in`: `max-width: 1240px`, centred, side padding `max(16px, 5vw)` (40 px from
  1300 px up).
- **Section** `.sec`: vertical padding `clamp(40px, 6vw, 88px)`, 2 px `--ink` top rule.
- **Section grid** `.sec-g`: one column; from **960 px** a `150px | 1fr` grid with the numeral in the
  left column.
- **Hero grid** `.hero-g`: one column; from **960 px** `5fr | 6fr` (text left, picture right).
- **Figure** `.fig`: `margin: 28px 0 32px`, padding `clamp(14px, 2.4vw, 26px)`; `.wide` caps it at
  1000 px.
- **Responsive grids:** `.g2` / `.g3` use
  `repeat(auto-fit, minmax(min(100%, 300px | 240px), 1fr))` with an 18 px gap. They collapse to
  one column on phones without media queries.
- **Breakpoints:** 600 px (phone tables, smaller body), 620 px (donut beside legend), 700 px
  (decision-tree two columns), 900 px (process step numeral column), 960 px (section and hero grids).
- **Overflow guard:** `* { box-sizing: border-box; min-width: 0 }` and `body { overflow-x: clip }`.
  Anything wider than the screen sits in its own `.scroll` wrapper.

### 2.5 Rules and borders

| Rule             | Where                                                        |
| ---------------- | ------------------------------------------------------------ |
| 12 px `--ink`    | Top of the hero and top of the closing note                  |
| 2 px `--ink`     | Section tops, table header underline, meta line, toggles     |
| 3 px `--ink` top | Cards, callouts, KPI tiles, mistake cards, MoSCoW columns    |
| 3 px `--red` top | The one card that is a warning (pitfall callout, KPI behind) |
| 6 px top         | 30-60-90 columns (ink / grey / red: start, middle, finish)   |
| 1 px `--line`    | Table rows, list dividers, glossary entries                  |

Corners are always square.

### 2.6 Motion

- Only state changes animate: `background-color` / `border-color` 0.35 s (tiles, heatmap) and bar
  `width` 0.4 s.
- No scroll-triggered reveals; everything is visible at load.
- `@media (prefers-reduced-motion: reduce)` turns off all animations, transitions and smooth
  scrolling.

---

## 3. Theming

```css
:root {
  color-scheme: light dark;
  --bg: light-dark(#fff, #0e0e0e);
  --ink: light-dark(#111, #f1f1f1);
  /* …the other tokens from §2.1… */
}
:root[data-theme='light'] {
  color-scheme: light;
}
:root[data-theme='dark'] {
  color-scheme: dark;
}
```

The site's theme toggle sets `data-theme` on `<html>`; with no attribute, the reader's system
setting decides. Never hard-code a colour in a component: SVG uses `fill="var(--ink)"` and the
like, so charts follow the theme without redrawing. The one exception is `#111` text on mid-grey
fills, which stays dark in both themes.

---

## 4. Page anatomy

```
hero            12 px black rule · h1 · deck · meta (reading time) · table of contents
                └ right column: the "picture" (an interactive figure that sums up the article)
section 1..n    numeral (red) │ h2 · prose · callouts · figures · cards · tables
                bands alternate white / grey
closing note    12 px black rule · one muted line (e.g. "examples are fictional")
```

- One `<main>`, one `<h1>`. The blog layout supplies the site bar, category, date and footer.
- The hero picture fills 35–55 % of the first screen and is a working figure, not decoration.
- The table of contents is an ordered list in two columns (`columns: 2 220px`), red counters,
  1 px dividers.

---

## 5. Components

Class names are the ones used in the source post.

### 5.1 Section with numeral

```html
<section class="sec alt" id="what" aria-labelledby="h-what">
  <div class="in sec-g">
    <div class="num" aria-hidden="true">2</div>
    <div>
      <h2 id="h-what">What is Project Portfolio Management?</h2>
      …
    </div>
  </div>
</section>
```

Plain integers (2, not 02). The numeral is hidden from screen readers; the heading carries the
meaning.

### 5.2 Callouts

Grey panel, 3 px top rule, bold label on its own line. Four kinds, named in the label text:

| Label          | Rule colour             | Use                                            |
| -------------- | ----------------------- | ---------------------------------------------- |
| Analogy        | ink                     | An everyday comparison before an abstract idea |
| Example        | ink                     | A mini-scenario with roles and numbers         |
| Key idea       | ink                     | The one sentence to remember from a section    |
| Common pitfall | red (`.pit`), red label | What goes wrong in practice                    |

```html
<aside class="call pit">
  <span class="cl">Common pitfall</span>
  <p>…</p>
</aside>
```

### 5.3 Figure

```html
<figure class="fig wide">
  <h4>Title that states what is shown</h4>
  <!-- visual -->
  <figcaption><b>Notice:</b> what the reader should see. Illustrative numbers.</figcaption>
</figure>
```

Captions are 15 px `--mute`, with **Notice:** in `--ink`. A hint line (`.hint`, 13 px) explains how
to read or use the figure ("Swipe sideways…", "Read across a row…").

### 5.4 Cards and grids

`.card`: `--bg` background, 3 px ink top rule, padding 14 × 16, `h4` title. Placed in `.g2` / `.g3`.
Used for roles, problems, benefits.

### 5.5 Tables

- Full width, 15.5 px, 1 px row lines, 2 px ink header underline; numeric columns `.n` right
  aligned; `tr.hi` makes a row semibold.
- Every table sits in `.fig.scroll` or `.scroll`.
- **Phone layout `.stack`** (under 600 px): the header row hides, each row becomes a block, and each
  cell shows its column name in an 8 em muted label column. A short script fills `data-l` on each
  cell from the header:

```js
for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
  let i = 0,
    p = c;
  while ((p = p.previousElementSibling)) i += p.colSpan;
  c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
}
```

Use `.stack` for tables with more than four columns or long text; keep small, purely numeric
matrices as normal tables.

### 5.6 Tags (status words)

`.tag`: 13 px, semibold, 1.5 px border, square.

| Class       | Look                | Meaning             |
| ----------- | ------------------- | ------------------- |
| `.tag.go`   | ink fill, bg text   | Continue, good fit  |
| `.tag.hold` | dashed ink border   | Pause, adapt, amber |
| `.tag.stop` | red border and text | Stop, poor fit, red |
| `.tag`      | ink border          | Neutral, new        |

### 5.7 Controls

- **Segmented toggle** `.seg`: 2 px ink border, buttons 44 px tall; the pressed one is ink-filled.
  State is `aria-pressed`, never only a class.
- **Button** `.btn`: 2 px ink border, transparent, 44 px tall; inverts on hover.
- **Range slider:** `accent-color: var(--red)`, 44 px tall, `width: min(100%, 340px)`; its value
  shown in an `<output>` (20 px, weight 800) next to the label.
- **Checkbox:** 20 px, `accent-color: var(--red)`, the whole label row is the 44 px target.
- **Focus:** `outline: 3px solid var(--red); outline-offset: 2px` on `:focus-visible`.

### 5.8 Bar rows

HTML bars, not SVG: `.rows` › `.row` (label | `.track` › `.fill`). Fill is ink, `.r` red (the item
to follow, or a problem), `.g` grey. Width is set from script through the CSSOM
(`el.style.width = …`). Variant `.row.r3` adds a third column for a result word ("Fits", "Waits",
"month 6"). For Gantt-like rows, give the fill a `left` offset as well as a width.

### 5.9 Segmented (stacked) bar

`.seg-bar` with spans `.sb-a` (ink), `.sb-b` (red), `.sb-c` (grey), `.sb-x` (hatch), each labelled
with its count and word ("16 continue").

### 5.10 Timeline

`.tl`: a 3 px ink line on the left, square markers; `.k` makes a marker red for key milestones.
Each item has `.when` (19 px, 800) and `.what`.

### 5.11 Process steps

`.steps` › `.step`: 2 px ink top rule, red 40 px counter in its own column from 900 px. Inside:
`h3`, a short paragraph, a `.facts` grid of small labelled facts (Who, In → out), then
"**Pitfall:**" in red and the running example.

### 5.12 Swimlane

`.lane` grid: a 150 px lane-header column plus one column per phase, 3 px gaps, minimum width
820 px inside a focusable `.scroll` region with a "swipe sideways" hint. Lane headers are ink
filled; phase headers have a 3 px red underline.

### 5.13 Decision tree

`.dt` › `.q` cards: question with a red "Q1" marker on the left, answer buttons on the right (two
columns from 700 px). The chosen answer gets `.on` (red border); questions off the path get `.dim`
(45 % opacity). The result line `#dtout` is `aria-live="polite"`. All questions and outcomes are
printed at load, so the tree also works as a static diagram.

### 5.14 Stage-gate row

`.gates`: wrapping flex row of stage boxes (2 px ink border) and gate boxes (red fill, white
800-weight text).

### 5.15 Heatmap

`.hm` grid: a label column plus six month columns, 3 px gaps, the number printed in each cell.
Bands: `.lo` (≤ 85 %, `--panel2`), `.md` (86–100 %, `--g1`), `.hiw` (> 100 %, red with a "!"
appended). A one-line key under the grid states the bands in words.

### 5.16 Donut and legend

SVG donut (circle strokes with `stroke-dasharray`, 34 px ring, starts at 12 o'clock), the headline
percentage in the centre (30 px, 800). Legend `.lg`: swatch, name, value per row, 1 px dividers.
Side by side from 620 px.

### 5.17 KPI tiles

`.kpis` grid of `.kpi`: value 30 px / 800, label 14 px muted, 3 px ink top rule; `.kpi.w` turns the
rule red for the number that is behind. Always followed by a "decisions needed" table.

### 5.18 Other blocks

| Block          | Class   | Notes                                                                 |
| -------------- | ------- | --------------------------------------------------------------------- |
| MoSCoW columns | `.msc`  | Four columns, the first ("Must") with a red top rule                  |
| 30-60-90 plan  | `.plan` | Three columns with checkboxes and an `aria-live` "x of n done" line   |
| Funnel         | `.fun`  | Centred bars at 100/86/72/58/46 % width, alternating ink and red      |
| Mistake cards  | `.mk`   | Counter-numbered cards: Looks like / Why / Example, then `.fix` panel |
| Takeaways      | `.take` | Numbered list, red 24 px counters, 1 px dividers                      |
| Glossary       | `.gl-l` | `<dl>` in two columns (`columns: 2 300px`), term bold, inline         |
| Illustrative   | `.ill`  | 13 px bordered muted label after a title or sentence                  |

---

## 6. Status encoding

One encoding is used everywhere, so readers learn it once.

| Status           | Fill                         | Mark | Tag         | Word         |
| ---------------- | ---------------------------- | ---- | ----------- | ------------ |
| On track / go    | ink                          | none | `.tag.go`   | "On track"   |
| Late / problem   | red                          | `!`  | `.tag.stop` | "Late"       |
| Stalled          | grey stripes (`--g1`/`--g2`) | none |             | "Stalled"    |
| Waiting / paused | dashed ink outline           | `…`  | `.tag.hold` | "Waiting"    |
| Stopped          | empty                        | `×`  | `.tag.stop` | "Stopped"    |
| Over capacity    | red                          | `!`  |             | value > 100% |

---

## 7. Charts (SVG)

- **Draw at the real width.** Each chart is an `<svg class="chart">` drawn by script at its
  `clientWidth` and redrawn by a named `ResizeObserver`
  (`const roBubble = new ResizeObserver(draw); roBubble.observe(svg)`), so text stays 13–14 px on
  every screen instead of shrinking with a `viewBox`.
- **Height** scales with width inside a range, e.g. `max(320, min(440, w * 0.62))`.
- **Margins** about `{ l: 44–50, r: 12–14, t: 12–14, b: 46–48 }`; axis titles in 600 weight, the
  y-axis title rotated.
- **Colours** come from tokens: `.chart { fill: var(--ink) }`, `.chart .m` muted text,
  `.chart .gl` grid lines in `--line`, `.chart .ax` axis in ink. Data marks use `var(--…)` in their
  `fill` / `stroke` attributes.
- **Highlight one thing** in red: the chosen point, the budget line, the "pearl" quadrant.
- **Labels in place,** no separate legend where a label fits; keep labels inside the plot
  (clamp x) and give dense labels a halo (`.halo`: `paint-order: stroke`, 5 px stroke in the
  panel colour).
- **Phones:** under about 520 px, shrink marker sizes (×0.75) and use fewer x ticks.
- **Accessible name:** every chart has a `<title>` (and `role="img"`); toggled charts update an
  `aria-label` with the numbers.
- Bars, timelines and stacked bars are HTML (§5.8–5.10), not SVG.

---

## 8. Content patterns

- **Analogy, then example.** Each abstract idea gets an everyday analogy callout, then a realistic
  organisational example.
- **One running example** (a fictional organisation) through definitions, process, techniques and
  the case study.
- **Define on first use** in bold, and repeat every term in the glossary.
- **Technique blocks** end with a `.facts` grid: _Use it when · Pros · Cons_.
- **Figures** carry an `h4` title, a "Notice:" caption, and `Illustrative` where numbers are made
  up.
- **Reading time** in the hero meta line, honest (about 230 words per minute of running text).

---

## 9. Known gaps and recommended fixes

Two colour pairs pass AA only for large or bold text. They are used for bold labels today, but new
work should use the fixes:

| Issue                                                      | Fix for new work                                                                                   |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Light: red text on `--panel` is 4.29:1 (callout labels)    | Add a text-only red, `--red-text: light-dark(#d6002a, #ff5268)` (4.78:1 on panel, 5.39:1 on white) |
| Dark: white text on red `#ff5268` is 3.15:1 (tiles, gates) | Set `--onred: light-dark(#fff, #0e0e0e)` (6.12:1 in dark)                                          |

---

## 10. Blog constraints (always)

From `CLAUDE.md` and the `blog-post` skill:

- No `style=""` attributes, no inline `<style>` in the markup, no inline event handlers (strict
  CSP). Styles live in the post CSS; script-built styles go through the CSSOM.
- One script, events bound with `addEventListener`, wrapped in `{ }`.
- Fonts self-hosted through `@fontsource/*`; no remote images, CDNs or third-party requests.
- Nothing scrolls sideways at 360 px; 44 px touch targets; inputs at 16 px or more.
- No theme button inside the article; follow `data-theme` on `<html>`.

---

## 11. Starter

```html
<!-- in the article HTML -->
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;800&display=swap"
/>
```

```css
:root {
  color-scheme: light dark;
  --bg: light-dark(#fff, #0e0e0e);
  --ink: light-dark(#111, #f1f1f1);
  --mute: light-dark(#555, #a9a9a9);
  --line: light-dark(#d2d2d2, #353535);
  --panel: light-dark(#f1f1f1, #191919);
  --panel2: light-dark(#e3e3e3, #262626);
  --red: light-dark(#e4002b, #ff5268);
  --red-text: light-dark(#d6002a, #ff5268);
  --onred: light-dark(#fff, #0e0e0e);
  --g1: light-dark(#8c8c8c, #8a8a8a);
  --g2: light-dark(#c4c4c4, #4a4a4a);
}
:root[data-theme='light'] {
  color-scheme: light;
}
:root[data-theme='dark'] {
  color-scheme: dark;
}
* {
  box-sizing: border-box;
  min-width: 0;
}
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font:
    17px/1.6 Archivo,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  font-variant-numeric: tabular-nums;
  overflow-x: clip;
}
h1,
h2,
h3,
h4 {
  line-height: 1.08;
  margin: 1.5em 0 0.45em;
  font-weight: 800;
}
h1 {
  font-size: clamp(34px, 5.4vw, 54px);
  margin: 0 0 18px;
}
h2 {
  font-size: clamp(28px, 3.8vw, 42px);
  margin-top: 0;
}
h3 {
  font-size: clamp(21px, 2.3vw, 25px);
}
h4 {
  font-size: 18px;
  font-weight: 600;
}
:focus-visible {
  outline: 3px solid var(--red);
  outline-offset: 2px;
}
.in {
  max-width: 1240px;
  margin: 0 auto;
  padding-inline: max(16px, 5vw);
}
.prose {
  max-width: 70ch;
}
.hero {
  border-top: 12px solid var(--ink);
  padding-block: clamp(24px, 4vw, 52px) 8px;
}
.sec {
  padding-block: clamp(40px, 6vw, 88px);
  border-top: 2px solid var(--ink);
}
.sec-g {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0 40px;
}
@media (min-width: 960px) {
  .sec-g {
    grid-template-columns: 150px minmax(0, 1fr);
  }
}
.num {
  font-size: clamp(56px, 8vw, 112px);
  font-weight: 800;
  line-height: 0.85;
  color: var(--red);
}
.alt {
  background: var(--panel);
}
.alt .fig,
.alt .call {
  background: var(--bg);
}
.fig {
  margin: 28px 0 32px;
  background: var(--panel);
  padding: clamp(14px, 2.4vw, 26px);
}
figcaption {
  font-size: 15px;
  color: var(--mute);
  margin-top: 12px;
  max-width: 80ch;
}
figcaption b {
  color: var(--ink);
}
.call {
  background: var(--panel);
  padding: 16px 18px;
  margin: 22px 0;
  max-width: 72ch;
  border-top: 3px solid var(--ink);
}
.cl {
  display: block;
  font-weight: 800;
  font-size: 14px;
  margin-bottom: 4px;
}
.call.pit {
  border-top-color: var(--red);
}
.call.pit .cl {
  color: var(--red-text);
}
.scroll {
  overflow-x: auto;
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```

For every other component, copy its rules from
`blog/src/styles/project-portfolio-management-explained.css`.
