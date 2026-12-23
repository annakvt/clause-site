# Clause website: design.md

The style rules for building new pages of the Clause website. This was taken from the two approved pages, the **Clause Site** artifact (home) and the **Ventures | Clause** artifact (ventures list plus the Lode venture page). If this file and those pages disagree, the pages win. Copy wording comes from `Copy.md`.

**What the brand should feel like:** calm, exact and engineered. It's a warm off-white and olive-black palette with one electric chartreuse accent. There are no rounded corners. Everything is square: squares, rules and pixels. Motion is quiet, and it's tied to scrolling or to the pointer. The footer tagline says it: *Clear in reasoning. Simple in design. Reliable in use.*

---

## 1. Tokens

Every page starts with this `:root`. Copy it exactly.

```css
:root {
  --light: #F3F2EC; --stone: #CDCBC1; --mid: #4F4B3E; --dark: #2B2A22; --accent: #F1FF57;
  --ink: var(--dark); --paper: var(--light); --muted: var(--stone);
  --stage-end: var(--stone);            /* home uses #F3F2EC; only matters for pinned scenes */
  --display: "Urbanist", "Helvetica Neue", Helvetica, Arial, sans-serif;
  --body: "Helvetica Neue", Helvetica, Arial, sans-serif;
  --pad: clamp(20px, 6.3vw, 81px);      /* side padding of every band */
  --hdr: 91px;                          /* header height, overwritten by sizeNavmask() */
  --hpb: 20px;                          /* header bottom padding (10px under 640px) */
  --head-top: calc(var(--hdr) - var(--hpb) + clamp(36px, 5vh, 48px)); /* section heading offset */
}
* { box-sizing: border-box; min-width: 0; }
body { margin: 0; font: 16px/1.4 var(--body); overflow-x: clip; -webkit-font-smoothing: antialiased; }
h1, h2, h3, p { margin: 0; font-weight: 400; }
a { color: inherit; text-decoration: none; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```

Fonts: `<link href="https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet">`, with preconnects to fonts.googleapis.com and fonts.gstatic.com.

### Colour

| Token | Hex | Use |
|---|---|---|
| `--light` | #F3F2EC | Light ground, text on dark |
| `--stone` | #CDCBC1 | Stone ground, meta text on dark, hairline rules on light, legal text in the footer |
| `--mid` | #4F4B3E | Secondary text on light (meta, descriptions, lede), the footer rule, hover on dark buttons |
| `--dark` | #2B2A22 | Dark ground, text on light, card panels, buttons on light |
| `--accent` | #F1FF57 | Chartreuse. Sparingly, see below. Hover shade: #E3F23A |

**Grounds.** Each section is a full-bleed band of one ground: light, dark or stone. Text is `--paper` on dark and `--ink` on light or stone. Set the `body` and `html` background to the page's main ground. Home is dark and Ventures is light.

**Accent rules.** Only use the accent on dark surfaces, or as a small filled shape:
- The "Get in touch" button over dark bands
- Step titles on dark, and active or done stepper nodes. On light, only the active node, with a 1px dark inset edge
- Footer column labels
- Network label outlines, nodes and lines
- Pointer pixel trails
- Venture names on the photo-card wash

Never use the accent for body text, and never as text or a line on a light or stone ground.

**Shadows.** Only lifted cards and photos use a shadow: `0 22px 34px -14px rgba(43,42,34,.55), 0 8px 14px -8px rgba(43,42,34,.35)`. Use nothing else.

### Shape

- `border-radius: 0` everywhere, buttons included.
- Nodes, markers and pixels are squares, never circles.
- Rules are 1px: `--stone` on light, `--mid` on dark.

---

## 2. Typography

Urbanist (`--display`) is for headings, nav, labels, buttons, links and meta. Helvetica Neue (`--body`) is for running text. Monospace (`"SF Mono", Menlo, Consolas, "Courier New", monospace`) only appears in the network labels.

| Role | Font | Size / line-height | Tracking | Notes |
|---|---|---|---|---|
| Hero tagline (home h1) | display 400 | clamp(26px, 3.6vw, 46px) / 1.1 | -.005em | Centred |
| Venture name (detail page h1) | display 400 | clamp(56px, 7vw, 104px) / .95 | -.02em | |
| Footer tagline | display 400 | clamp(30px, 3.3vw, 46px) / 1.1 | -.01em | max-width 13em |
| Step / subsection title (h2/h3) | display 400 | clamp(26px, 2.5vw, 34px) / 1.12 | | Accent on dark, ink on light |
| Card name (dark cards) | display 400 | clamp(24px, 2.2vw, 30px) / 1.1 | | |
| Section heading `.sec-head` | display **500** | clamp(21px, 2.05vw, 26px) / 1.13 | -.002em | See §3 |
| Photo-card name | display 400 | clamp(20px, 2.05vw, 27px) / 1 | -.005em | Accent, centred |
| Lede | display 400 | clamp(19px, 1.65vw, 23px) / 1.3 | | `--mid` on light, max-width 24em |
| Nav links | display 400 | 18px / 1 (15px under 640px) | | |
| Body, large | body | 17px / 1.45–1.5 | .012em | max-width 34em |
| Body | body | 15–16px / 1.38–1.42 | .012em | Paragraph block 460–640px wide; `p + p` margin 1.15em |
| Description (under cards) | body | 14px / 1.62 | .012em | `--mid`, max-width 34em |
| Meta (sector, status) | display or body | 13px / 1.3 | .012em | `--mid` on light, `--stone` on dark |
| Form topic label (Contact [2]) | display 400 | 16px / 1.3 | .012em | `--stone`, after a 10×10 accent square with a 12px gap. It matches the fields and chips, not 13px meta |
| Step counter `.k` ("01 / 05") | display 400 | 13px / 1 | .08em | opacity .55, tabular-nums |
| Footer column label | body **500** | 12px / 1.2 | .08em | UPPERCASE, accent |
| Scroll cue | display 400 | 13px / 1 | | `--mid` or `--stone`, with a bobbing chevron |

Weights are only 300, 400 and 500. Keep headings at 400 except `.sec-head` and the footer labels, which are 500. Don't use bold in body text. The `<b>` inside a feature list is display 500 at 17px.

---

## 3. Layout and spacing

- **Side padding:** `var(--pad)` on every band. The header uses `calc(var(--pad) * .63)`.
- **Section heading.** Every section opens with a numbered heading. Number the sections on each page starting at [1]. Use `h1` for a page's first section and `h2` after that.

```html
<h2 class="sec-head" id="x-h"><span class="n" aria-hidden="true">[1]</span>What we do</h2>
```
```css
.sec-head { font: 500 clamp(21px, 2.05vw, 26px)/1.13 var(--display); letter-spacing: -.002em; }
.sec-head .n { display: inline-block; margin-right: 1.95em; }
```

- **Vertical rhythm:**
  - Band top padding: `var(--head-top)`, so every heading sits the same distance below the fixed header.
  - Heading to first content: `clamp(48px, 7vw, 96px)`.
  - Intro to grid or gallery: `clamp(24px, 4vw, 56px)`.
  - Band bottom padding: `clamp(96px, 14vh, 150px)` to `clamp(110px, 12vw, 170px)`.
  - Subsections inside a long page: `padding-bottom: clamp(72px, 12vh, 140px)`.
- **Grids:**
  - Listings use 3 columns, then 2 under 900px, then 1 under 600px.
  - Gaps: `clamp(48px, 5vw, 64px)` vertical and `clamp(24px, 3.1vw, 40px)` horizontal for the photo gallery. The dark cards use 28px.
  - Two-column text plus visual: `minmax(0, 460px) minmax(0, 1fr)`, with a column gap of `clamp(32px, 9vw, 130px)`. It goes to one column under 820px.
  - Detail page: a sticky photo panel of `minmax(0, 36vw)` beside the content, with a gap of `clamp(40px, 5vw, 72px)`. It stacks under 820px.
- **Breakpoints used:** 480, 600, 640, 760, 820, 860, 900, 1100, 1320. Don't invent new ones unless you need to.

---

## 4. Shared chrome (identical on every page)

### Header and nav mask
- The header is fixed and transparent. The logo SVG is on the left: `width: clamp(110px, 11vw, 150px)`, or 92px under 640px. Copy it from either page. The nav is on the right: **Ventures, About us, Opportunities, Get in touch**.
- On the current page's link, set `aria-current="page"`. The links get a 1px underline on hover (`border-bottom`, .2s).
- **"Get in touch"** is a square button with padding 10px 18px. Over dark it's accent with dark text (hover #E3F23A). Over light it's dark with light text (hover `--mid`). Both lift 1px on hover. `header[data-bg]` switches between them.
- **`#navmask`** is a solid bar under the header. On each scroll tick, `sampleBg()` matches it to the band behind it. `syncHeaderColor()` blends the header text between light and dark by luminance and sets `data-bg`. `sizeNavmask()` writes `--hdr`. Copy the Ventures page script ("Nav mask"), which has no hero or process branches. Make it skip see-through elements, the way it skips `.card`.

### Footer
- It's a dark band with padding `clamp(64px, 9vw, 110px) var(--pad) 40px`.
- On the left is a draggable see-through wireframe cube with a decision tree inside (Three.js 0.160 via import map, `#fcube`). Use the lighter footer module from the Ventures page, which only has `makeTree` and the glyph and line materials.
- On the right are the tagline and three columns: QUICK LINKS, CONTACT and SOCIALS.
- A legal row sits below a 1px `--mid` rule, in 14px `--stone`.
- Copy the markup and CSS exactly from either page. Don't restyle it.

---

## 5. Components

### Links and buttons
- **Text link:** display 15px with a 1px `currentColor` bottom border and padding 6px 0. Hover is opacity .75, or the border shows on hover for the nav style. Add an arrow where the link moves you: "View venture →", "LinkedIn ↗" for external links, and a chevron for back ("‹ All ventures").
- **Primary button (on light):** `--dark` fill with `--light` text, display 18px, padding 14px 22px, square. Hover is `--mid` with translateY(-1px). External links get a trailing ↗.
- Don't use pill or ghost buttons, and don't use gradients.

### Dark cards on stone (home [3]); the model for listings on a stone band
- The panel is `--dark` with padding 30px 26px 28px and height `clamp(380px, calc(100vh - 330px), 460px)`.
- From top to bottom: a 64px icon (inline SVG), then pushed to the bottom (`margin-top: auto`) the name, the meta in `--stone`, a 15px description and a "View venture →" link.
- Hover or focus-within: the panel (`::before`) grows 7px outward (`inset: -7px`, .45s) so the text never moves, the icon scales 1.04, and the **pixel trail** appears. The grow is the sign that the card links somewhere; cards that don't link use **Static info cards** instead.

### Static info cards (`.vcard`, About [3] "Our values")
Dark cards on stone, built for content you read in place: values, principles, beliefs, capabilities. Use them to make a short set of ideas feel visual when the card doesn't lead anywhere. If a card opens a page or reveals more, use the linked **Dark cards on stone** instead. The two must look different, so that a card that grows or lifts always means "this goes somewhere".

- **When to use:** 3–4 items of the same kind (4 across, 2 under 1100px, 1 under 600px; gap 28px), each a title and one or two sentences, with nothing further to open or read.
- **Panel:** `--dark` on a `--stone` band, padding 30px 26px 28px, height `clamp(380px, calc(100vh - 330px), 460px)`, square corners like everything else.
- **Art:** a large line drawing in accent (1.25 stroke, `vector-effect: non-scaling-stroke`) fills the top of the card and runs off its top and side edges, where it is cut. Every card's art box gets the same height (`--art-h`, set by script from the most crowded card), so the shapes come out at the same scale. Each drawing has one filled accent square, the same size on every card, drawn as dot squares that twinkle slowly (ambient, paused under `prefers-reduced-motion`).
- **Text:** the title is an h3 in display `clamp(24px, 2.2vw, 30px)/1.1`, 36px below the art. The body is 15px/1.42, 16px below the title. Text is `--paper`.
- **Static by design:** no grow, no lift, no shadow, no scale and no link or arrow. The only response to the pointer is the **pixel trail**, clipped to the panel so no accent ever lands on the stone around it.
- **Not interactive:** because nothing happens on click, the cards aren't focusable (no `tabindex`) and get no `:focus-visible` style. They read in order as a heading and paragraph.

### Photo cards on light (Ventures list)
- Meta (sector) sits above in 13px `--mid`. The card is a grayscale photo (`filter: grayscale(1) contrast(1.02)`, scaled 1.035 at rest) under a **pixel wash** of `rgba(43,42,34,.72)` (.58 on touch devices) with the name centred in accent. A 14px `--mid` description sits below.
- Height: the 1.28 shape (`78cqi`), capped so two lines of description stay in view (`--card-top` measured by script).
- On hover or focus, the wash is removed as 7px canvas pixels from the top down with a ragged edge (650ms). Each pixel's threshold is `(row/rows)*0.7 + random*0.3`. Leaving the card plays it back. At the same time the name fades out, the photo settles to scale 1 (.9s), and the card picks up the lift shadow (.55s, `cubic-bezier(.65,0,.25,1)`).
- Focus: `outline: 2px solid var(--dark); outline-offset: 4px`.

### Team portraits (About [5])
- Each headshot card (`.pcard`, 4:5, `--dark`) shows the person as **scanlines** on a canvas, never a photo or a dot-matrix face, because pixel faces looked uncanny. The source is a 64×80 brightness map with the background removed.
- Rules run every 7px across the card, cut into 4px segments. Each segment takes the *average* brightness around it (not a point sample, so features stay soft): thickness `1 + 3v` px (1–4px), colour `--paper` at opacity `.35 + .5v`, and nothing below `v < .06`. Snapped to device pixels, DPR capped at 2, redrawn on resize.
- Static: hover or focus only adds the lift shadow. Name, title and bio sit below the card.

### Pixel trail (pointer)
Accent squares on a 14px grid. At most seven show at once, each fading out over 0.6s. The newest is about 7px and each older one is smaller, down to about 4px. The trail sits on a canvas above the panel and under the text.

### Stepper (progress nav)
- Five rows, each 34px high. Each row is a 9×9 square node and a name in display 16px. A 1px segment line between nodes fills as you progress.
- Opacity is .42 for future steps, .72 for done steps or on hover, and 1 for the active step.
- **On dark:** the node is a 1px outline, and the active and done nodes fill with accent, as does the segment fill.
  - **Hand-off (Home [2]):** over the last 35% of a step, eased with smoothstep, the next node (`li.next`) fills with accent from the top. The fill is a soft vertical gradient front (`linear-gradient(to bottom, acc q·200%−100%, transparent q·200%)`, with `--q` going from 0 to 1), carrying on the segment line as it arrives. The node is full by the time its step begins. The last step (Grow) never hands off.
- **On light:** done nodes fill dark, the active node is accent with a 1px dark inset edge, and the segment fill is dark.
  - **Hand-off (venture pages):** scrolling drives the change from accent to dark; it doesn't happen all at once when the class changes, because that reads as a flicker. Over the last 35% of a section, eased with smoothstep, the active node fills with dark from the top. The fill is a soft vertical gradient front (`linear-gradient(to bottom, dark p·200%−100%, accent p·200%)`, with `--p` going from 0 to 1), following the segment filling below it. At the same time the next node (`li.next`) fills in with accent from transparent (`--q` from 0 to 1). When the active step switches, both nodes already show their new colours. The last step never hands off. `spy()` sets `--p` and `--q` on each `li`.
  - Nodes have no `background-color` transition. A transition there fades the plain fill in from transparent while the gradient drops away immediately, so the node flashes the light ground.
- Under about 820px (home) or 1320px (venture page) it becomes a horizontal row, and only the active name shows. On a long page it's sticky at `calc(var(--head-top) + 2px)` and works as a scroll-spy.

### Numbered subsection (`.lsec`, venture page)
A counter `.k` ("01 / 05"), then an h2 at 26–34px, 18px below, then 17px body text, 20px below and at most 34em wide.

### Feature list (`.feats`)
- Rows with a 1px `--stone` rule above each, and below the last one. Padding is 18px 0.
- Two columns, `9.5em 1fr`, with a 20px gap. The term is `<b>` in display 500 at 17px and the text is 16px/1.5.
- It stacks under 820px.

### Detail page (venture template, `ventures/lode/`)
- On the left is a sticky grayscale photo panel from `--head-top` to the bottom of the window. On the right, in order:
  - "‹ All ventures" back link
  - Meta
  - Huge name
  - Lede
  - Then a grid of a 170px sticky stepper and the numbered subsections, ending with "Visit the company" and the primary button
- **Arrival:** the copy fades up 14px and the stepper items slide in 18px from the right. Stagger them by `--i × 70ms` (.7s opacity, .8s `cubic-bezier(.2,.7,.2,1)`).
- **From the list:** the neighbouring cards fade out (.22s). The clicked photo holds for a beat, then flies into the panel over 1000ms (`cubic-bezier(.65,0,.25,1)`) and its shadow drops away. Each venture is its own page: the list page runs the flight on a real copy of the photo, landing exactly where the venture page's panel sits, then navigates under it (a cross-document View Transition crossfades the pages). "All ventures" steps back through history when the visitor came from the list, so it returns at the same scroll position.

### Network labels (home [1])
- A `--dark` box with a 1px accent outline and an 18px solid accent square flush on its left edge as the node. Text is mono 500 14px in `--light`.
- Accent 1px lines join the labels. The labels drift slowly on a loop that pauses off-screen.

### Route tree (Contact [2])
- This is a decision tree on its side, drawn on a canvas on dark. An accent root square leads to four branch nodes, which are the route buttons (`.br`). The chosen branch is accent and opens its leaves, which are small `--light` squares with names. The other branches are `--mid` and fold in.
- **Leaves line up:** all the leaves of a branch end on one vertical line, so their names start on a common edge. They get one x, taken at the branch's own depth, so no stagger and no perspective pushes one out of line. The line sits past the branch's label, but never so far right that the longest leaf name would leave the canvas.
- Under 1100px the tree turns 90° and runs top to bottom. The branches sit in a row with their labels underneath, and the chosen branch's leaves sit in a row below them.

---

## 6. Motion

- **Quiet and causal.** Things move because you scrolled, hovered or clicked, not on their own. The exceptions are slow ambient loops: the network, the cubes and the scroll-cue bob.
- **Pinned scenes are scrubbed by scroll** (a sticky stage in a tall section). They play back exactly when you scroll backwards. Don't use time-based reveals in those scenes.
- **Durations:** .2–.25s for hover colour and borders, .45–.55s for card panels and shadows, .6–.7s for fades, washes and trails, .8–1s for image scale and page transitions.
- **Easings:** `ease` for small things, `cubic-bezier(.2,.7,.2,1)` for settling and arrivals, `cubic-bezier(.65,0,.25,1)` for travel and transforms.
- **Pixels as a motif.** Transitions dissolve in 7px squares rather than fades or blurs, wherever it fits.
- **Performance and accessibility:**
  - Draw anything with many moving parts on a canvas, snapped to device pixels with DPR capped at 2.
  - Pause loops off-screen with an IntersectionObserver.
  - Honour `prefers-reduced-motion`: jump to end states and drop transitions.
  - Respect `(hover: none)`.

---

## 7. Imagery and icons

- **Photos:** always grayscale (`grayscale(1) contrast(1.02)`) and `object-fit: cover`. They sit on a `--dark` backing so an empty frame is never light. Store them in `images/`. Give them real `alt` text.
- **Icons:** simple line or geometric inline SVG, 64px, in `currentColor` or accent. Keep them square and orthogonal.
- **3D:** wireframe or matte olive cubes and decision trees made of code glyphs. This is reserved for the hero and footer. Don't add new 3D scenes casually.

---

## 8. Accessibility checklist

- Use landmarks: `header`, `nav aria-label="Main"`, `main`, and `section aria-labelledby` pointing at the `.sec-head` id. Bracket numbers get `aria-hidden="true"`.
- Every interactive element has a visible `:focus-visible` state, and hover effects also trigger on focus. Use `:focus-within` for cards.
- Canvases are `aria-hidden`, or carry an `aria-label`/`role="img"` describing what they show.
- Text contrast: `--mid` on `--light` is the lightest text allowed on light. Never put `--stone` text on light.

---

## 9. New page skeleton

```html
<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page | Clause</title>
  <!-- Urbanist link + tokens/resets from §1 -->
</head>
<body id="top">
  <div id="navmask"></div>
  <header data-bg="light"><!-- logo + nav, aria-current on this page --></header>
  <main>
    <section id="x" aria-labelledby="x-h"  style="background:var(--light)"><!-- padding: var(--head-top) var(--pad) … -->
      <h1 class="sec-head" id="x-h"><span class="n" aria-hidden="true">[1]</span>Title</h1>
      <div class="intro"><p>…</p></div>  <!-- margin-top: clamp(48px, 7vw, 96px); max-width 640px -->
    </section>
    <section id="y" aria-labelledby="y-h"><!-- alternate ground: stone or dark --> … [2] …</section>
  </main>
  <footer><!-- copied verbatim --></footer>
  <script>/* nav mask from the Ventures page */</script>
  <script type="module">/* footer cube */</script>
</body></html>
```

**Before shipping a page, check:**
- Tokens are copied unchanged.
- Every section has a `[n]` heading at `--head-top`.
- The bands alternate grounds.
- The accent only appears on dark or as filled squares.
- There are no radii.
- The header mask is sampled and `aria-current` is set.
- Reduced motion is honoured.
- The footer is identical to the other pages.
