# Clause website: design.md

The style rules for the Clause website and for building new pages. They describe the live pages: Home, Ventures (list and venture pages), About, Opportunities and Contact. Home and Ventures were the first approved pages; if this file and those two disagree, the pages win. Copy wording comes from `Copy.md`.

**What the brand should feel like:** calm, exact and engineered. It's a warm off-white and olive-black palette with one electric chartreuse accent. There are no rounded corners. Everything is square: squares, rules and pixels. Motion is quiet, and it's tied to scrolling or to the pointer. The footer tagline says it: *Clear in reasoning. Simple in design. Reliable in use.*

---

## 1. Foundations

### Shared files

Nothing shared is copied into a page. It lives at the repo root:

- **`styles.css`**: tokens, resets, header and `#navmask` CSS, footer CSS. Every page links it before its own `<style>` blocks.
- **`components.js`**: writes the header (with the only copy of the logo SVG) and the footer in place of its `<script>` tag. The page names itself with `<body data-page="…">`, which sets `aria-current="page"` and builds the relative links. It must stay a plain synchronous script, so the header and footer exist before the page's own scripts run.
- **`footer-cube.js`**: the footer's Three.js cube (`#fcube`), a module loaded after the import map. Home and About keep their own copy inside their page module, because it shares `makeTree` with their other scenes.

The page itself sets its `html`/`body` ground and colour, and holds everything page-specific inline.

### Tokens (in `styles.css`)

```css
:root {
  --light: #F3F2EC; --stone: #CDCBC1; --mid: #4F4B3E; --dark: #2B2A22; --accent: #F1FF57;
  --ink: var(--dark); --paper: var(--light); --muted: var(--stone);
  --stage-end: var(--stone);            /* Home sets #F3F2EC; only matters for pinned scenes */
  --display: "Urbanist", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --body: "Helvetica Neue", Helvetica, Arial, sans-serif;
  --pad: clamp(20px, 6.3vw, 81px);      /* side padding of every band */
  --hdr: 91px;                          /* header height, overwritten by sizeNavmask() */
  --hpb: 20px;                          /* header bottom padding (10px under 640px) */
  --head-top: calc(var(--hdr) - var(--hpb) + clamp(36px, 5vh, 48px)); /* section heading offset */
  --gap1: clamp(48px, 7vw, 96px);       /* heading to first content */
  --bandpb: clamp(110px, 12vw, 170px);  /* band bottom padding */
  --shadow: 0 22px 34px -14px rgba(43,42,34,.55), 0 8px 14px -8px rgba(43,42,34,.35); /* the lift shadow */
}
```

Use the tokens rather than retyping their values. Don't override them per page, except `--stage-end` on Home. Resets (`box-sizing`, zero margins, weight 400 headings, plain links, the `:focus-visible` outline, `.sr`, and the global reduced-motion kill switch) are in `styles.css` too.

Fonts: `<link href="https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet">`, with preconnects to fonts.googleapis.com and fonts.gstatic.com.

### Colour

| Token | Hex | Use |
|---|---|---|
| `--light` | #F3F2EC | Light ground, text on dark |
| `--stone` | #CDCBC1 | Stone ground, meta and secondary text on dark, hairline rules on light, legal text in the footer |
| `--mid` | #4F4B3E | Secondary text on light (meta, descriptions, lede, opener copy), rules and field lines on dark, hover on dark buttons |
| `--dark` | #2B2A22 | Dark ground, text on light, card panels, buttons on light |
| `--accent` | #F1FF57 | Chartreuse. Sparingly, see below. Hover shade: #E3F23A |

**Grounds.** Each section is a full-bleed band of one solid ground: light, stone or dark. Text is `--paper` on dark and `--ink` on light or stone. Set the `html` and `body` background to the page's main ground: Home is dark, every other page is light. Neighbouring bands alternate grounds.

**Accent rules.** Only use the accent on dark surfaces, or as small filled squares on any ground. On dark:
- Buttons: the header's "Get in touch" over dark bands, and the accent button (§5)
- Step titles, active and done stepper nodes, and subsection titles on dark (Opportunities [3])
- Footer column labels
- Network label outlines, nodes and lines (Home [1])
- The chosen route branch and its leaves' lines (Contact [2]), and the form's topic square
- Value-card line art and its twinkling squares (About [3])
- The pointer pixel trail, and the focus ring on dark cards

As small filled squares on light or stone: the active node of a light stepper (with a 1px dark inset edge), a lit leaf node in a light tree (Opportunities [4]), newborn Game of Life cells and the chartreuse flecks in the Ventures pixel shadow.

Never use the accent for body text, and never as text or a line on a light or stone ground.

**Shadows.** One shadow: the lift shadow `var(--shadow)`, for lifted photos and cards. On a dark ground it uses black instead of olive (`rgba(0,0,0,.55)` / `rgba(0,0,0,.35)`, same offsets), as on the About team cards. Use nothing else. The Ventures cards' pixel shadow (§5) is drawn in squares, not a CSS shadow.

### Shape

- `border-radius: 0` everywhere, buttons and form fields included.
- Nodes, markers and pixels are squares, never circles.
- Rules are 1px: `--stone` on light, `--mid` on dark.

---

## 2. Typography

Urbanist (`--display`) is for headings, nav, labels, buttons, links and meta. Helvetica Neue (`--body`) is for running text and form fields. Monospace (`"SF Mono", Menlo, Consolas, "Courier New", monospace`) only appears in the network labels.

| Role | Font | Size / line-height | Tracking | Notes |
|---|---|---|---|---|
| Venture name (venture page h1) | display 400 | clamp(56px, 7vw, 104px) / .95 | -.02em | Long names: `min(…, 11cqi)` so they set on two lines |
| Index row name (Home [3]) | display 400 | clamp(30px, 3.6vw, 52px) / 1.02 | -.015em | |
| Statement / footer tagline | display 400 | clamp(30px, 3.3vw, 46px) / 1.1 | -.01em | max-width 13em. The opener statement uses the footer tagline style |
| Hero tagline / closing line | display 400 | clamp(26px, 3.6vw, 46px) / 1.1 | -.005em | Centred. Home h1 and the About closing CTA |
| Title (h2/h3) | display 400 | clamp(24px, 2.2vw, 30px) / 1.1 | | One title style for step titles, `.lsec` h2, value cards, milestones, and `.st` subsection titles. Accent on dark where noted in §1 |
| Section heading `.sec-head` | display **500** | clamp(21px, 2.05vw, 26px) / 1.13 | -.002em | See §3 |
| Card name (photo and team cards) | display 400 | clamp(20px, 1.8vw, 24px) / 1.15 | -.005em | Ink on light, below the image |
| Lede | display 400 | clamp(19px, 1.65vw, 23px) / 1.3 | | `--mid` on light, `--stone` on dark, max-width 24em. Also the form's sent message |
| Route label (Contact tree) | display 400 | clamp(16px, 1.35vw, 20px) / 1.15 | | 16px when the tree turns vertical |
| Nav links | display 400 | 18px / 1 (15px under 640px) | | |
| Button | display 400 | 18px / 1 | | |
| Stepper name, chips, form topic | display 400 | 16px / 1–1.3 | | The topic label sits after a 10×10 accent square with a 12px gap |
| Body | body | 16px / 1.42 | .012em | max-width 34em; `p + p` margin 1.15em. Home [1] uses 1.38 |
| Body, small | body | 15px / 1.42 | .012em | Value cards, footer links |
| Description (under cards and rows) | body | 14px / 1.62 | .012em | `--mid` on light, `--stone` on dark, max-width 34em |
| Text link | display 400 | 15px / 1 | | See §5 |
| Meta (sector, title, labels) | display or body | 13px / 1.3 | .012em | `--mid` on light, `--stone` on dark |
| Counter `.k` ("01 / 05", "01") | display 400 | 13px / 1 | .08em | opacity .55, tabular-nums |
| Footer column label | body **500** | 12px / 1.2 | .08em | UPPERCASE, accent |
| Scroll cue | display 400 | 13px / 1 | | `--mid` or `--stone`, with a bobbing chevron (Home only) |

Weights are only 300, 400 and 500. Keep headings at 400 except `.sec-head` and the footer labels, which are 500. Don't use bold in body text. The `<b>` term in a feature list is display 500 at 17px.

---

## 3. Layout and spacing

- **Side padding:** `var(--pad)` on every band. The header uses `calc(var(--pad) * .63)`.
- **Section heading.** Every section opens with a numbered heading. Number the sections on each page starting at [1]. Use `h1` for a page's first section and `h2` after that. The only unnumbered bands are Home's hero and a closing CTA band (§5).

```html
<h2 class="sec-head" id="x-h"><span class="n" aria-hidden="true">[1]</span>What we do</h2>
```
```css
.sec-head { font: 500 clamp(21px, 2.05vw, 26px)/1.13 var(--display); letter-spacing: -.002em; }
.sec-head .n { display: inline-block; margin-right: 1.95em; }
```

- **Vertical rhythm:**
  - Band top padding: `var(--head-top)`, so every heading on every page sits the same distance below the fixed header. Pinned stages place their heading at `top: var(--head-top)`.
  - Heading to first content: `var(--gap1)`.
  - Statement to copy, intro to grid: `clamp(24px, 3vw, 36px)` to `clamp(40px, 4vw, 56px)`.
  - Band bottom padding: `var(--bandpb)`. Home [3] uses `clamp(96px, 14vh, 150px)`.
  - Subsections inside a long page: `padding-bottom: clamp(72px, 12vh, 140px)`.

### Page opening (Ventures, About, Contact, Opportunities)

Every page but Home opens the same way: a light band cut short of the fold, so the next band and its heading peek up beneath it. No scroll cue.

- The band: `padding: var(--head-top) var(--pad) 0; min-height: calc(100svh - var(--head-top) - clamp(56px, 7vh, 80px)); display: flex; flex-direction: column`.
- Under the `[1]` heading, after `var(--gap1)`: a grid of `minmax(0, 600px) minmax(0, 1fr)`, column gap `clamp(32px, 6vw, 96px)`, that fills the rest of the band.
- Left: the **statement**, then `--mid` body copy `clamp(24px, 3vw, 36px)` below it, with `padding-bottom: clamp(56px, 8vh, 96px)`.
- Right: a **generative field** (§5) that runs to the band's bottom edge and stops flush with the next band.
- Under 820px it stacks: copy, then the field at a fixed height (or hidden, on Ventures).

### Grids

- **Listings:** 3 columns, 2 under 900px, 1 under 600px. Gaps `clamp(48px, 5vw, 64px)` vertical and `clamp(24px, 3.1vw, 40px)` horizontal.
- **Team:** 4 columns, 3 under 1100px, 2 under 900px, 1 under 480px, same gaps.
- **Value cards:** 4 columns, 2 under 1100px, 1 under 600px, gap 28px.
- **Text plus visual:** `minmax(0, 460px) minmax(0, 1fr)`, column gap `clamp(32px, 9vw, 130px)`. One column under 820px.
- **Form plus contact details:** the details column and a form of at most 520–640px, column gap `clamp(32px, 4vw, 64px)` to `clamp(32px, 9vw, 130px)`. Stacks under 820px (1100px on Contact, where the tree takes the left).
- **Venture page:** a sticky photo panel of `minmax(0, 36vw)` beside the content, gap `clamp(40px, 5vw, 72px)`. Stacks under 820px.

### Breakpoints

480, 600, 640, 760, 820, 860, 900, 1100, 1320. Write a max-width query as one less than the breakpoint (`max-width: 819px`), so the layout switches at exactly that width and matches any `min-width: 820px` rule or `innerWidth < 820` check. Some older rules use the round number; the difference is one pixel. Don't invent new breakpoints unless you need to.

---

## 4. Shared chrome

The header and footer come from `components.js` and `styles.css` and are the same on every page. Don't restyle them in a page. The one per-page setting: Contact and Opportunities start `#navmask` light, to match their opening band before the first scroll sample.

### Header and nav mask
- The header is fixed and transparent. The logo is on the left: `width: clamp(110px, 11vw, 150px)`, or 92px under 640px. The nav is on the right: **Ventures, About us, Opportunities, Get in touch**.
- The current page's link has `aria-current="page"`. The links get a 1px underline on hover (`border-bottom`, .2s).
- **"Get in touch"** is a square button with padding 10px 18px (8px 14px under 640px). Over dark it's accent with dark text (hover #E3F23A). Over light it's dark with light text (hover `--mid`). Both lift 1px on hover. `header[data-bg]` switches between them.
- **`#navmask`** is a solid bar the height of the header. Each page keeps its own nav-mask script. On each scroll tick, `sampleBg()` matches the bar to the band behind it; `syncHeaderColor()` blends the header text between light and dark by luminance and sets `data-bg`; `sizeNavmask()` writes `--hdr`. Start from the Ventures page script ("Nav mask"), which has no hero or process branches. Make it skip anything see-through scrolling past (cards, photos), so the bar takes the band's colour behind them.
- Pages joined by a View Transition (the Ventures list and venture pages) name `header` and `#navmask` (`vt-header`, `vt-navmask`) so they don't blink.

### Footer
- A dark band with padding `clamp(64px, 9vw, 110px) var(--pad) 40px`.
- On the left is a draggable see-through wireframe cube with a decision tree inside (`#fcube`, Three.js 0.160 via the import map).
- On the right are the tagline and three columns: QUICK LINKS, CONTACT and SOCIALS.
- A legal row sits below a 1px `--mid` rule, in 14px `--stone`.

---

## 5. Components

### Links and buttons
- **Text link:** display 15px with a 1px `currentColor` bottom border and padding 6px 0. Hover is opacity .75. Add an arrow where the link moves you: "View →" or "Contact us →" (the arrow nudges 3px in its direction on hover, .25s), "LinkedIn ↗" for external links, and a chevron for back ("‹ All ventures", whose border appears on hover instead).
- **Primary button (on light):** `--dark` fill with `--light` text, display 18px, padding 14px 22px, square. Hover is `--mid` with `translateY(-1px)`. A trailing → or ↗ sits 10–12px after the label.
- **Accent button (on dark):** the same button in `--accent` with `--dark` text, hover #E3F23A. Used for the main action on a dark band ("Send message" on Contact, "Apply to the talent pool").
- **Square icon button:** 44×44, a 1px inset `--dark` outline, display 18px arrow. Hover fills dark with light text. Disabled is opacity .3. Used for back and forward (About milestones).
- **Chips:** square toggles, display 16px, padding 10px 14px, 1px outline in the text colour. Hover is a faint fill (6–8%); pressed (`aria-pressed="true"`) fills solid with the ground colour as text.
- Don't use pill or ghost buttons, and don't use gradients on controls.

### Contact form (`.cf`, Contact [2] on dark and Opportunities [5] on light)
- A 2-column grid (gap 28px 24px), 1 column under 600px. Name and organization share a row; email, message and the rest span both.
- **Fields** are underlined only: no box, `font: 400 16px/1.4 var(--body)`, padding 12px 0, a 1px bottom rule (`--mid` on dark, `--stone` on light) that turns `--paper`/`--dark` on focus or error. Placeholders are the visible labels, in `--stone` on dark or `--mid` on light, with an `.sr` `<label>` for each field. The message is at least 140px tall.
- **Topic** (Contact): the chosen route as a 16px line after a 10×10 accent square.
- **"Interested in"** chips appear for joining or advising, with an optional LinkedIn or portfolio field.
- **Last row:** the privacy note in meta style on the left, the submit button on the right (accent on dark, primary on light). Once sent, the form is replaced by a lede-sized confirmation.
- **Contact details** (`.alt`) sit beside it: a title or lede, then the email, address and LinkedIn in display 16px, with address in the secondary colour.

### Static info cards (`.vcard`, About [3] "Our values")
Dark cards on a stone band, for content you read in place: values, principles, beliefs, capabilities. Use them to make a short set of ideas feel visual when the card doesn't lead anywhere. A card that opens a page lifts or grows on hover (photo cards, index rows); these don't, so that movement on hover always means "this goes somewhere".

- **When to use:** 3–4 items of the same kind, each a title and one or two sentences, with nothing further to open.
- **Panel:** `--dark`, padding 30px 26px 28px, height `clamp(380px, calc(100vh - 330px), 460px)`.
- **Art:** a large line drawing in accent (1.25 stroke, `vector-effect: non-scaling-stroke`) fills the top of the card and runs off its top and side edges, where it is cut. Every card's art box gets the same height (`--art-h`, set by script from the most crowded card), so the shapes come out at the same scale. Each drawing has one filled accent square, the same size on every card, drawn as dot squares that twinkle slowly (paused off-screen and under reduced motion).
- **Text:** the title (h3, title style) 36px below the art, the body 15px/1.42 16px below it, in `--paper`. Titles and first lines line up across cards.
- **Static by design:** no grow, lift, shadow, scale, link or arrow. The only response to the pointer is the **pixel trail**, clipped to the panel. They aren't focusable and read in order as a heading and paragraph.

### Photo cards (Ventures [2], on stone)
- A 3:2 frame on a `--dark` backing holds the grayscale photo, scaled 1.04 at rest. Below it, `clamp(30px, 3vw, 38px)` down, a stack 8px apart: meta (sector), card name, then the 14px description.
- **Hover or focus:** the frame lifts 4px (.5s `cubic-bezier(.65,0,.25,1)`), the photo settles to scale 1 (.9s `cubic-bezier(.2,.7,.2,1)`), and a **pixel shadow** grows beneath it over .45s and plays back on leave. The shadow is drawn on a canvas around the frame: a halftone on a 6px grid of a softened rectangle a little larger than the photo, cast 9px right and 6–16px down, its edge wobbled and feathered. Squares are 1–4px, `--dark` at 4–19%; about one in seven is chartreuse at 30–65%, picked afresh each hover.
- **Arrival:** the cards fade up 24px as the row comes into view (.8s opacity, .9s `cubic-bezier(.2,.7,.2,1)`), staggered by `--i × 110ms`.
- Focus: `outline: 2px solid var(--dark); outline-offset: 4px` on the frame.

### Venture index (Home [3])
- A type-led list of the ventures. Each row (`.vrow`, a link) is a grid of `5em 1fr 15em auto`: the counter, the name with its description below, the sector, and a "View →" text link. Rows have 1px `--stone` rules between them, and the list a rule at the bottom.
- A 3:2 photo frame (`--fw: clamp(220px, 22vw, 320px)`, lift shadow, a 30% dark veil) sits sticky in the middle of the window, centred on the list. The photos run through it as one strip, scrubbed by scroll. The row crossing the middle is the live one: opacity 1 (others .42) and its name and description slide 10px right (.45s).
- Text passing over the frame is redrawn in light by a clipped copy of the list (`.vghost`) above the photo.
- Under 820px rows become `3em 1fr`, with the sector and link under the name, and the frame shrinks and shifts right.

### Team cards (About [5], on dark)
- Each card (`.pcard`, 4:5, `--dark`) links to the person's LinkedIn. It shows the person as **scanlines** on a canvas, never a photo or a dot-matrix face, because pixel faces looked uncanny. The source is a 64×80 brightness map with the background removed.
- Rules run every 7px across the card, cut into 4px segments. Each segment takes the *average* brightness around it (not a point sample, so features stay soft): thickness `1 + 3v` px (1–4px), colour `--paper` at opacity `.35 + .5v`, and nothing below `v < .06`. Snapped to device pixels, DPR capped at 2, redrawn on resize.
- Hover or focus adds the black lift shadow (.55s); focus also gets a 2px accent outline. The name (card name style) sits 18px below, the title in meta 6px below that, then the bio in 14px `--stone`.

### Closing CTA band (About)
A light band after the last section, not numbered: a centred line in the hero tagline style and a primary button 36px below it. Padding `clamp(110px, 14vw, 180px) var(--pad)`. Use it to point visitors on to the next page.

### Pixel trail (pointer)
Accent squares on a 14px grid. At most seven show at once, each fading out over 0.6s. The newest is about 7px and each older one is smaller, down to about 4px. The trail sits on a canvas above the panel and under the text. It ignores touch and is off under reduced motion.

### Stepper (progress nav)
- Five rows, each 34px high. Each row is a 9×9 square node and a name in display 16px, 14px apart. A 1px segment line between nodes (at 20% of the text colour) fills as you progress.
- Opacity is .42 for future steps, .72 for done steps or on hover, and 1 for the active step.
- **On dark (Home [2], About [2]):** the node is a 1px outline, and the active and done nodes fill with accent, as does the segment fill.
  - **Hand-off (Home [2]):** over the last 35% of a step, eased with smoothstep, the next node (`li.next`) fills with accent from the top. The fill is a soft vertical gradient front (`linear-gradient(to bottom, acc q·200%−100%, transparent q·200%)`, with `--q` going from 0 to 1), carrying on the segment line as it arrives. The node is full by the time its step begins. The last step never hands off.
  - **About [2]** shows the same stepper as a progress readout only: not clickable and `aria-hidden`, with an `.sr` list carrying the content.
- **On light (venture pages):** done nodes fill dark, the active node is accent with a 1px dark inset edge, and the segment fill is dark.
  - **Hand-off:** scrolling drives the change from accent to dark; it doesn't happen all at once when the class changes, because that reads as a flicker. Over the last 35% of a section, eased with smoothstep, the active node fills with dark from the top (`linear-gradient(to bottom, dark p·200%−100%, accent p·200%)`, with `--p` from 0 to 1), following the segment filling below it. At the same time the next node (`li.next`) fills in with accent from transparent (`--q` from 0 to 1). When the active step switches, both nodes already show their new colours. `spy()` sets `--p` and `--q` on each `li`.
  - Nodes have no `background-color` transition. A transition there fades the plain fill in from transparent while the gradient drops away immediately, so the node flashes the light ground.
- Under 820px (Home) or 1320px (venture pages) it becomes a horizontal row, and only the active name shows. On a venture page it's sticky (at `calc(var(--head-top) + 2px)`, or under the header with a light backing when horizontal) and works as a scroll-spy.

### Numbered subsection (`.lsec`, venture pages)
A counter `.k` ("01 / 05"), then an h2 in the title style 18px below, then 16px body text 20px below, at most 34em wide.

### Feature list (`.feats`)
- Rows with a 1px `--stone` rule above each, and below the last one. Padding is 18px 0, max-width 40em, 28px below the text above.
- Two columns, `9.5em 1fr`, with a 20px gap. The term is `<b>` in display 500 at 17px and the text is 16px/1.5.
- It stacks under 820px.

### Venture page (template, `ventures/<venture>/`)
- On the left is a sticky grayscale photo panel from `--head-top` to the bottom of the window. On the right, in order:
  - "‹ All ventures" back link
  - Meta, `clamp(32px, 4vw, 52px)` below
  - Huge name, 12px below
  - Lede, 22px below
  - Then, `clamp(56px, 7vw, 96px)` below, a grid of a 170px sticky stepper and the numbered subsections, ending with "Visit the company" and a primary button to the venture's site (↗)
- Under 820px the panel becomes a 56svh photo above the content.
- **Arrival:** the copy fades up 14px and the stepper items slide in 18px from the right, staggered by `--i × 70ms` (.7s opacity, .8s `cubic-bezier(.2,.7,.2,1)`).
- **From the list:** everything but the clicked photo fades out (.22s) and the stone band turns light. The photo holds for a beat, then flies into the panel over 1000ms (`cubic-bezier(.65,0,.25,1)`) as its shadow drops away. The list page runs the flight on a real copy of the photo (`.fly`), landing exactly where the venture page's panel sits (`.flyto` mirrors `.lpanel`, so keep them in step), then navigates under it. A cross-document View Transition only crossfades the two pages; don't name the photos for it, because crossfading the 3:2 and tall crops shows a double image. "All ventures" steps back through history when the visitor came from the list, so it returns at the same scroll position.

### Network labels (Home [1])
- A `--dark` box with a 1px accent outline and an 18px solid accent square flush on its left edge as the node. Text is mono 500 14px in `--light`.
- Accent 1px lines join the labels. The labels drift slowly on a loop, slower under the pointer, and pause off-screen.

### Route tree (Contact [2])
- A decision tree on its side, drawn on a canvas on dark. An accent root square leads to four branch nodes, which are the route buttons (`.br`: a counter, a label and a 10×10 square node, `aria-pressed`). The chosen branch is accent and opens its leaves, which are small `--light` squares with names. The other branches are `--mid` and fold in. Choosing a route sets the form's topic.
- **Leaves line up:** all the leaves of a branch end on one vertical line, so their names start on a common edge. They get one x, taken at the branch's own depth, so no stagger and no perspective pushes one out of line. The line sits past the branch's label, but never so far right that the longest leaf name would leave the canvas.
- Under 1100px the tree turns 90° and runs top to bottom. The branches sit in a row with their labels underneath, and the chosen branch's leaves sit in a row below them.

### Scroll route (Opportunities [4], on stone)
- Text on the left (`minmax(0, 560px)`), a sticky SVG decision tree on the right with two leaves, one per subsection. Lines are 1px `--dark` at 25%; nodes are solid stone squares with a dark outline at 40%; labels are 13px display in `--mid`.
- Scrolling sends a dark square from the root through its branch's waypoints to its leaf. The branch, waypoints and labels light up to full dark, and the leaf fills accent. The subsection being read is at opacity 1, the other at .42 (.45s).
- Under 900px the tree becomes a 96px strip pinned under the header on a stone backing, above the text.

### Generative fields
The page openers and some dark bands carry a slow ambient field drawn in squares on a canvas. They share one density so the pages feel like a set: squares on a **9px grid, up to 4.4px**, `--dark` on light, bigger and darker where the field is denser. Each dissolves at its open edges and stops flush with the band's edge. Text blocks stay clear.
- **Ventures [1]:** Conway's Game of Life with a ragged, living edge. Newborn cells flash chartreuse; clicking or dragging plants cells. As you scroll it widens across the light band, never crossing into the stone band.
- **About [1]:** a pixel field with a faint 2D decision tree traced through it; 6-bit packets fall through the tests and darken their branch.
- **Opportunities [1]:** five equal blocks side by side (a flat team) with a slow sprint wave passing across them.
- **Contact [1]:** a vertical tree as a dot-matrix (6px grid), turning slowly; now and then a branch folds in and opens again.
- **Opportunities [3]** (on dark): a talent pool, a mosaic of 24px tiles seen through moving water, running the full height of the band and off its right edge. The pointer sends out a ripple and brightens the water around it.

### Pinned scenes
A tall section with a sticky 100svh stage, scrubbed by scroll, with its `.sec-head` at `top: var(--head-top)`.
- **Home hero:** a matte dark cube on light; the pointer reveals the decision tree inside, and scrolling flies into it until the page turns dark.
- **Home [2] "How a venture is built":** five steps beside a canvas where scattered points are sorted into squares, joined, folded into a cube and multiplied into a field of cubes that turns stone (`--stage-end`), the next section's colour. The stepper and the active step sit in a left column.
- **About [2] "What we believe":** the five beliefs are typed onto a character grid on dark, one after another, and the grid pulls back so all five fit by the end.

---

## 6. Motion

- **Quiet and causal.** Things move because you scrolled, hovered or clicked. The exceptions are slow ambient loops: the generative fields, the network, the cubes, the value-card twinkle and the scroll-cue bob.
- **Pinned scenes are scrubbed by scroll.** They play back exactly when you scroll backwards. Don't use time-based reveals in them. Outside pinned scenes, content may fade up once as it scrolls into view.
- **Durations:** .2–.25s for hover colour, borders and arrow nudges; .45–.55s for card lifts, shadows and opacity shifts; .6–.8s for fades and trails; .8–1s for image scale and page transitions.
- **Easings:** `ease` for small things, `cubic-bezier(.2,.7,.2,1)` for settling and arrivals, `cubic-bezier(.65,0,.25,1)` for travel and transforms.
- **Pixels as a motif.** Fields, shadows, trails and portraits are drawn in squares or rules rather than gradients, blurs or photos. Grids are 6px (dot-matrix), 9px (fields), 14px (pointer trail) and 7px (scanlines).
- **Performance and accessibility:**
  - Draw anything with many moving parts on a canvas, snapped to device pixels with DPR capped at 2.
  - Pause loops off-screen with an IntersectionObserver.
  - Honour `prefers-reduced-motion`: jump to end states, show fields as one still frame, and drop transitions.
  - Respect `(hover: none)` and ignore touch for pointer effects.

---

## 7. Imagery and icons

- **Photos:** always grayscale (`grayscale(1) contrast(1.02)`) and `object-fit: cover`. They sit on a `--dark` backing so an empty frame is never light. Store them in `images/`. Give them real `alt` text.
- **Icons:** simple line or geometric inline SVG, 64px, in `currentColor` or accent. Keep them square and orthogonal.
- **3D:** wireframe or matte olive cubes and decision trees made of code glyphs, in Three.js. They appear in the Home hero, the footer, and About [4], where the footer's box (without its tree) is drawn in dark lines on light: its four sides pop off as the section comes into view, and the milestone arrows turn it a quarter turn. Don't add new 3D scenes casually.

---

## 8. Accessibility checklist

- Use landmarks: `header`, `nav aria-label="Main"`, `main`, and `section aria-labelledby` pointing at the `.sec-head` id. Bracket numbers get `aria-hidden="true"`.
- Every interactive element has a visible `:focus-visible` state, and hover effects also trigger on focus. Use `:focus-within` for cards.
- Toggles (route buttons, chips) use `aria-pressed`. Content that changes in place (form topic, milestones) is `aria-live="polite"`.
- Canvases are `aria-hidden`, or carry an `aria-label`/`role="img"` describing what they show. A scene that carries content (About [2]) has an `.sr` copy of it.
- Text contrast: `--mid` on `--light` is the lightest text allowed on light. Never put `--stone` text on light.

### Home exceptions
Home is built differently from the other pages and is allowed to break these rules:
- It has no `<main>`: the hero and sections sit directly in `<body>`.
- A soft blurred shadow sits under the hero cube.
- Section [1] fades in over the hero with a gradient background.

---

## 9. New page skeleton

```html
<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>Page | Clause</title>
  <!-- font preconnects + Urbanist link (§1) -->
  <link rel="stylesheet" href="../styles.css">
  <style>
    html, body { background: var(--light); } body { color: var(--ink); }
    /* page sections */
  </style>
</head>
<body id="top" data-page="page">   <!-- add the page to components.js -->
  <script src="../components.js" data-part="header"></script>
  <main>
    <section class="open" aria-labelledby="p1"><!-- page opening, §3 -->
      <h1 class="sec-head" id="p1"><span class="n" aria-hidden="true">[1]</span>Title</h1>
      <div class="hero"><div class="htext"><p class="statement">…</p><div class="copy">…</div></div><div class="hfield"><canvas aria-hidden="true"></canvas></div></div>
    </section>
    <section aria-labelledby="p2"><!-- alternate ground: stone or dark; padding var(--head-top) var(--pad) var(--bandpb) -->
      <h2 class="sec-head" id="p2"><span class="n" aria-hidden="true">[2]</span>…</h2>
    </section>
  </main>
  <script src="../components.js" data-part="footer"></script>
  <script>/* nav mask, from the Ventures page */</script>
  <script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js" } }</script>
  <script type="module" src="../footer-cube.js"></script>
</body></html>
```

**Before shipping a page, check:**
- It links `styles.css`, has a `data-page` that `components.js` knows, and doesn't restyle the header or footer.
- Tokens are used, not retyped or overridden.
- Every section has a `[n]` heading at `--head-top`.
- The bands alternate solid grounds.
- The accent only appears on dark or as small filled squares.
- There are no radii and no shadows other than the lift shadow.
- The nav mask samples correctly over every band and `aria-current` is set.
- Reduced motion is honoured and loops pause off-screen.
