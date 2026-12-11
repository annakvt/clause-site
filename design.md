# Clause website: design specification

Status: v1.4, 2026-12-10 (step name vs step label wording in 2.2)
Audience: Claude Code and whoever maintains the site after it.
Stack: Next.js (App Router, TypeScript) with Tailwind CSS. Every decision here is expressed as a CSS custom property first, so it carries over unchanged if the site moves to Webflow.

This document is the single source for brand, styling and layout. If something isn't specified here, choose the simplest option that uses the existing tokens, and add the decision to this file in the same change.

---

## 0. Principles

1. **Every element has a job.** If a line, label, icon or box doesn't help someone read, navigate or act, remove it.
2. **Few tokens, used strictly.** Use only the tokens in this file. No new hex values, sizes, radii or durations in components.
3. **Structure is the decoration.** Use hairlines, whitespace, alignment and the occasional dark band for visual interest. Don't use gradients, shadows or imagery for it.
4. **Quiet confidence.** Clause informs; it doesn't sell. No hype, no urgency, no persuasion patterns.
5. **Getting in touch is the only conversion.** Each page leads naturally to the Contact page, without pushing.

---

## 1. Colour

### 1.1 Brand palette (raw tokens)

Keep the brand guide's names in code. Components never use raw tokens directly (section 1.2 gives the roles).

```
SANDSTONE                     EMPERADOR
sandstone-100  #FEFCF0        emperador-100  #F3F2EC
sandstone-200  #F6F1E5        emperador-200  #E3E1D9
sandstone-300  #EEE9DD        emperador-300  #CDCBC1
sandstone-400  #E3DFCA        emperador-400  #ABA89B
sandstone-500  #D4CEB4        emperador-500  #858070
sandstone-600  #BDB495        emperador-600  #686351
sandstone-700  #9C9272        emperador-700  #4F4B3E
sandstone-800  #776E53        emperador-800  #403E33
sandstone-900  #4E4733        emperador-900  #2B2A22
sandstone-1000 #282418        emperador-1000 #161511
```

The site is **Emperador-led (grey)**. Sandstone appears in two places only: the accent (1.3) and the light surface (1.2).

### 1.2 Roles

Components use only these role tokens. Each role has a light value (default) and a dark value (used inside a dark band, section 1.4).

| Role token | Used for | Light | Dark |
|---|---|---|---|
| `--color-bg` | Page background | emperador-100 | emperador-1000 |
| `--color-surface` | Venture cards, image frames, surface bands ("Let's talk", closing bands) | **sandstone-200** | emperador-900 |
| `--color-text` | Headings, body, primary button fill | emperador-1000 | emperador-100 |
| `--color-text-muted` | Secondary text, captions, inactive nav items, small labels | emperador-700 | emperador-400 |
| `--color-border` | Hairlines, dividers, card outlines (decorative only) | emperador-300 | emperador-800 |
| `--color-border-strong` | Form field outlines, card outline on hover | emperador-500 | emperador-500 |
| `--color-accent` | See 1.3 | sandstone-800 | sandstone-700 |
| `--color-hover-fill` | Primary button hover | emperador-800 | emperador-300 |

### 1.3 Accent

The palette has no saturated colour, so warmth is the accent: warm Sandstone against cool grey. The adopted setup is **A + D**.

**A: Signal colour.** `--color-accent` marks state only: the active element in an illustration, the active process step, the status dot on venture cards and the active marker in the side index. It is never used for text, buttons or large fills.
- `sandstone-700` is only 2.77:1 on the light background, which is below the 3:1 that meaningful graphics need. So on light backgrounds the accent is `sandstone-800` (4.52:1 on emperador-100, 4.50:1 on sandstone-200), and on dark backgrounds it is `sandstone-700` (5.89:1).

**D: Warm surface.** The light surface role is `sandstone-200`. Venture cards, image frames and surface bands read warm against the grey page.
- sandstone-200 and emperador-100 have almost identical lightness (1.0:1); they differ only in hue. So **every light surface keeps a 1px `--color-border` edge**: an outline on cards and frames, and top and bottom hairlines on full-width surface bands. Never rely on the fill alone to separate a surface from the page.

**Considered and not adopted** (recorded so a later change is a one-line edit in `tokens.css`):
- B, accent as text: small labels in the accent colour, using `--color-label: var(--color-accent)`.
- C, warm dark band: the dark role values swap to sandstone-1000, 900, 100 and 600.

### 1.4 Dark bands

A dark band is a full-width section with `data-band="dark"` that swaps every role token to its dark value. Components inside it need no dark-specific styling.

Where dark bands are used:
- Home: the "How a venture gets built" section.
- The footer, on every page.

Nowhere else. Two dark bands are never adjacent, so the section before the footer is always light or surface.

**Surface bands** (`data-band="surface"`) use `--color-surface` with a 1px `--color-border` hairline at the top and bottom edges (see 1.3).

### 1.5 Checked contrast pairs (WCAG 2.2 AA)

| Text / element | On | Ratio | Allowed use |
|---|---|---|---|
| emperador-1000 | emperador-100 | 16.29 | All text |
| emperador-1000 | sandstone-200 | 16.21 | All text |
| emperador-700 | emperador-100 | 7.77 | All text |
| emperador-700 | sandstone-200 | 7.74 | All text |
| emperador-500 | emperador-100 | 3.52 | Field borders, inactive large text of 24px and up (section 8.4) |
| emperador-500 | sandstone-200 | 3.50 | Field borders, inactive large text |
| emperador-100 | emperador-1000 | 16.29 | All text |
| emperador-400 | emperador-1000 | 7.66 | All text |
| emperador-400 | emperador-900 | 6.04 | All text |
| emperador-500 | emperador-1000 | 4.63 | Field borders, large text |
| sandstone-800 | emperador-100 | 4.52 | Accent graphics |
| sandstone-800 | sandstone-200 | 4.50 | Accent graphics |
| sandstone-700 | emperador-1000 | 5.89 | Accent on dark |
| emperador-300 | emperador-100 | 1.45 | Decorative hairlines and surface edges only, never the only boundary of a control |
| sandstone-200 | emperador-100 | 1.00 | Surface fill: always paired with a border (1.3) |

Error and success states don't use colour; they use text and icons (section 6.5). The palette has no red or green, and none will be added.

---

## 2. Typography

### 2.1 Families

```css
--font-heading: "Urbanist", "Helvetica Neue", Helvetica, Arial, sans-serif;
--font-body: "Helvetica Neue", Helvetica, Arial, sans-serif;
```

- Load Urbanist from Google Fonts, weights **400 and 500 only**, `display=swap`. In Next.js use `next/font/google`, which self-hosts at build time and adds no font files to the repo. In Webflow use its Google Fonts integration.
- The body font is never loaded; it's a system stack.

### 2.2 Scale

There are eight text styles and no others. Fluid sizes interpolate between a 390px and a 1440px viewport.

| Token | Family / weight | Size (mobile → desktop) | Line height | Tracking | Used for |
|---|---|---|---|---|---|
| `display` | Urbanist 400 | 44 → 72px `clamp(2.75rem, 1.93rem + 3.35vw, 4.5rem)` | 1.05 | -0.02em | Home hero h1 only |
| `h1` | Urbanist 400 | 36 → 56px `clamp(2.25rem, 1.78rem + 1.9vw, 3.5rem)` | 1.1 | -0.015em | Page titles |
| `h2` | Urbanist 400 | 28 → 40px `clamp(1.75rem, 1.47rem + 1.14vw, 2.5rem)` | 1.15 | -0.01em | Section headings, core beliefs list, footer tagline |
| `h3` | Urbanist 500 | 20 → 24px | 1.25 | 0 | Card titles, capabilities list, the step name in the process panel, value names, feature names |
| `body-lg` | Body 400 | 18 → 20px | 1.5 | 0 | The hero blurb and page intros only. Everything else in a section, including its first paragraph, is `body` |
| `body` | Body 400 | 16px | 1.6 | 0 | Everything else |
| `ui` | Body 400 | 15px | 1.4 | 0 | Nav links, side index, footer links, back links, the step label under each process drawing, field messages, privacy line, legal line |
| `label` | Body 500 | 13px | 1.3 | 0.06em, uppercase | Sector, status, step numbers, footer column headings, form labels |

Rules:
- Bold appears only as the `h3` weight and as bold lead-ins in feature lists (`<strong>` = body 500). No italics except titles of works.
- Headings use sentence case as written in the copy, never uppercase.
- `label` is the **only** uppercase style. It is allowed only when it states a fact the reader needs: a sector, a status, a step number or a form field name. See anti-pattern 1 for what's banned.
- Body text measure is at most **68ch** (`max-w-prose` equivalent: `--measure: 68ch`).
- Numerals in labels use `font-variant-numeric: tabular-nums`.

---

## 3. Space, grid and width

### 3.1 Spacing scale (4px base)

```
--space-1: 4px    --space-6: 32px
--space-2: 8px    --space-7: 48px
--space-3: 12px   --space-8: 64px
--space-4: 16px   --space-9: 96px
--space-5: 24px   --space-10: 128px
```

No other values for spacing. This scale covers the space between and inside elements: margins, padding and gaps. Fixed component dimensions written in section 6 are separate from it: for example, the 72px and 64px header heights, the 48px and 40px button heights, the 56px logo box, 44px hit areas, the 6px and 3px underline offsets and the 104px scroll margin. Use those as written, and add any new one to section 6 before using it.

Common uses:
- Section padding (top and bottom): 64px mobile, 96px tablet, 128px desktop.
- Heading to body: 24px. Body paragraph to paragraph: 16px.
- Between blocks in a section: 48px mobile, 64px desktop.
- Card padding: 24px mobile, 32px desktop.

### 3.2 Grid

| Breakpoint | Min width | Columns | Gutter | Outer margin |
|---|---|---|---|---|
| base | 0 | 4 | 16px | 20px |
| `md` | 768px | 8 | 24px | 40px |
| `lg` | 1024px | 12 | 24px | 64px |
| `xl` | 1280px | 12 | 32px | 80px |

- Content container max width: **1280px** inside the margins. On wider screens it centres, and only the band backgrounds bleed to full width.
- Default section layout at `lg` and up: the heading takes columns 1–4, the content takes columns 6–12 (one empty column between them). This asymmetric split is the site's signature layout; use it unless a section says otherwise.
- Pages with a side index (section 6.8): the index takes columns 1–3, the content takes columns 5–12.

---

## 4. Radius, border and shadow

| Token | Value | Used for |
|---|---|---|
| `--radius-none` | 0 | Bands, images, dividers, side index |
| `--radius-sm` | 4px | Buttons, form fields, cards, image frames |
| `--radius-full` | 9999px | Status dot only |

- **Borders:** always 1px. `--color-border` for structure and `--color-border-strong` for controls. Hairline dividers run the full width of their column, never part-width.
- **Shadows:** none, anywhere. Depth comes from the surface colour or a dark band.
- Focus rings are the only 2px lines (section 6.1).

---

## 5. Imagery and illustration

### 5.1 What imagery the site uses

| Type | Where | Rule |
|---|---|---|
| Line illustrations | Home hero, process sequence, venture card fallback | Built as inline SVG by Claude Code (5.2) |
| Venture logos | Venture cards, venture page heads | Supplied by the ventures. Monochrome where possible: shown in `--color-text`, unless the logo is only usable in colour. |
| Product screenshots | Venture detail pages only | Inside a frame (6.6). One to three per venture. |
| Photography | None | Not used. No headshots, no stock imagery. |

Images are never the focal point of a section. The largest image on any page is a product screenshot at most 8 columns wide.

### 5.2 Illustration system

The references are `references/reference_illustration_1.jpg` and `reference_illustration_2.png` (the steps-v2 concept). From the first, take its construction: thin lines, simple shapes, hollow and filled points, open arrowheads. Don't copy its abstraction. The second sets the process glyphs and how they change state.

**Purpose rule.** Every illustration shows a specific Clause process or idea from the copy next to it: how Clause researches, builds, launches or grows a venture, or how it works with partners. Before drawing one, write a single sentence naming what it shows (for example: "Experts and researchers feed into one structure that produces a clear outcome"). Put that sentence in a comment at the top of the SVG. If it can't be written, don't draw the illustration. Never use decorative or purely abstract shapes.

**No text in illustrations.** SVGs contain no words, numbers or labels. The copy beside the illustration does the explaining, and step names are HTML below the glyphs, not part of the drawing.

**Construction**
- **Stroke:** one weight, 1.25px (`vector-effect: non-scaling-stroke`), round caps and joins, `currentColor`.
- **Colour:** everything is drawn in `currentColor` (`--color-text`). At most **one** element per illustration takes `--color-accent`. That's the element that changes when a state is active.
- **No fills** except points (below). No shading, gradients, textures, perspective or hand-drawn wobble.
- **Sizes:** step glyphs use a 96×96 viewBox with 8px clear space on each edge. The hero uses a 480×400 viewBox.

**Vocabulary.** Each shape has one meaning, used the same way everywhere:

| Element | Drawn as | Means |
|---|---|---|
| Hollow point | Circle, r = 4, stroke only | A starting point or input: a partner, an expert, a question |
| Filled point | Circle, r = 2.5 (a small detail) or r = 6 (an outcome), filled | A resolved element: a finding, a decision, an outcome |
| Line or path | Straight line, or a single smooth curve (cubic Bézier, no kinks) | A connection or flow between points |
| Arrow | A path ending in an open chevron: two 6px strokes at ±35°, no filled head | Direction: something moves forward or is released |
| Grid | Points on an even 24px pitch | Ordered logic, structure decided before the interface |
| Nested squares | Concentric squares, 12px apart | A system being refined, layer by layer |
| Ellipse or orbit | Closed ellipse, stroke only | An iterative cycle: sprints, reviews, feedback |
| Fan or branch | Several curves from one point | One source reaching many outcomes, or growth |

**Process glyphs** (Home, section 6.9). These are reproduced from `reference_illustration_2`. Each glyph has exactly one accent element, which is the only thing that changes when the step is active.

| Step | Drawing (96×96) | Accent element when active |
|---|---|---|
| Research & Validate | 12 filled points (r 2.5) scattered irregularly over the glyph area, none aligned | One point, which grows to r 4 (the validated problem) |
| Design | A 3×3 grid of filled points (r 2.5) on a 24px pitch, centred | The centre point |
| Refinement | Three concentric squares: 64, 40 and 16px | The innermost square |
| Launch | A 56px square open at the top centre, a 24px square inside it near the bottom, and an arrow rising from the inner square through the gap and out of the top | The arrow |
| Grow | A short horizontal base line, a vertical trunk, two curved branches from mid-trunk to the upper left and right, and three filled points (r 3) at the tips | The centre tip point |

**Connectors.** In the step row, a 1px horizontal line at glyph mid-height joins each glyph to the next, in `--color-border`. Leave 16px of space on either side so connectors never touch the glyphs. Connectors are HTML or CSS rather than part of the SVGs, so they stretch with the layout.

**Hero illustration** (Home, section 8.1). It shows the hero copy: Clause works alongside experts and researchers to build tools that bring clarity.
- Left: four or five hollow points (the experts, practitioners and researchers) at different heights.
- From each hollow point, a smooth curve fans in (the reference's fan construction) to the open side of a three-layer nested-square structure in the centre (Clause's structured approach).
- From the structure's far side, a single straight path with an arrow runs to one filled outcome point (r 6) on the right.
- **Accent:** the single path from the structure to the outcome.
- The scroll behaviour is in section 7.3.

**Venture fallback:** if a venture has no logo, use its initial in Urbanist 500 inside a 1px square. Don't draw a new illustration.

**New illustrations.** Any illustration added later must use only the vocabulary above, pass the purpose rule, and be added to this section first.

---

## 6. Components

Every component lives in `components/` and uses only role tokens. "States" is the full list; don't add others.

### 6.1 Shared interaction rules

- **Focus:** `:focus-visible` gives a 2px `--color-text` outline with a 3px offset on every interactive element, on both light and dark backgrounds (the role swaps automatically). Never remove it.
- **Hit area:** at least 44×44px.
- **Cursor:** pointer on links and buttons only.
- **Transitions:** colours and borders change over `--duration-fast` (section 7).

### 6.2 Buttons

There is one size and two variants, plus a text link.

| Property | Primary | Secondary |
|---|---|---|
| Height | 48px (40px in the header) | 48px (40px in the header) |
| Padding | 0 24px (0 16px in the header) | same |
| Type | `body` at weight 500 (`ui` at weight 500 in the header) | same |
| Radius | `--radius-sm` | same |
| Default | fill `--color-text`, text `--color-bg` | transparent, 1px `--color-text` border, text `--color-text` |
| Hover | fill `--color-hover-fill` | fill `--color-surface` |
| Active (pressed) | fill `--color-text-muted` | fill `--color-border` |
| Focus | 6.1 ring | 6.1 ring |
| Disabled | fill `--color-border`, text `--color-text-muted`, no pointer | border `--color-border`, text `--color-text-muted` |

- Use at most **one primary button per viewport**. A second action is always secondary. The header's **Get in touch** button is exempt: it doesn't count towards this limit.
- No icons inside buttons, except `↗` after labels that open an external site.
- `mailto:` buttons use the email address as their label (for example, `info@clause.tech`). Users then know what will happen, and can copy it.

**Text link**
- Inline: `--color-text`, 1px underline at a 3px offset.
- Hover: the underline thickens to 2px.
- Standalone ("See all ventures"): body 500, followed by `→`. On hover the arrow moves 4px right.
- External links end in `↗` and open in a new tab, with `rel="noopener"`.

### 6.3 Header and navigation

**Desktop (`lg` and up)**
- Sticky at the top, 72px tall, background `--color-bg`.
- A 1px `--color-border` bottom line appears once the page has scrolled more than 8px. It is absent at the top of the page.
- Left: the logo (`Logo/color=black.svg`) links to `/`. **Logo height 20px** (about 70px wide). Size it so its visual weight matches the 15px `ui` nav text. It must never be taller than the 40px button's text block. Check optically and adjust in steps of 2px.
- Right, in order: Ventures, About Us, Opportunities, then the **Get in touch** button (primary, header size) linking to `/contact`. Nav links are `ui`, `--color-text`, with 32px between items.
- Link states:
  - Default: no underline.
  - Hover: underline (1px, 6px offset).
  - Current page: underline plus `aria-current="page"`. A venture detail page marks "Ventures" as current.
- There's no Home link (the logo does that) and no Contact link (the button does that).

**Mobile and tablet (below `lg`)**
- 64px tall. The logo sits at 18px height. On the right is a text button, "Menu", in `ui`.
- Tapping it opens a panel in `--color-bg` that fills the screen below the header. The header stays visible, so "Close" is always in reach. It lists the links in `h2` style, stacked with 24px gaps, with the Get in touch button (full width) at the bottom. The "Menu" label becomes "Close".
- Focus is trapped in the panel, Esc closes it, focus returns to the toggle, and body scroll is locked.
- The panel opens with a fade (`--duration-base`). There's no slide.

**Skip link:** "Skip to content" is the first focusable element. It appears top-left on focus.

### 6.4 Cards

There is one card component, the **venture card**, used on the Home carousel and the Ventures index.

**Anatomy**, top to bottom:
1. The logo, in a 56px square area (or the fallback from 5.2).
2. 48px of space.
3. The name (`h3`).
4. The sector (`label`, muted).
5. The one-line description (`body`, muted, maximum 3 lines).
6. 32px of space.
7. The status row: a dot, then the status `label`. For "Spun out" the dot is filled with `--color-accent`. For "In development" it's a 1.5px accent ring. The status is pushed to the bottom of the card.

**Box:** `--color-surface`, a 1px `--color-border` outline, `--radius-sm`, and 32px padding (24px mobile). All cards in a row have equal heights.

The whole card is one link to `/ventures/[slug]`. Its accessible name is the venture name.

**States**
- Default: as above.
- Hover: the border becomes `--color-border-strong`, and a `→` in the top-right corner moves 4px right. (The arrow is always visible, in `--color-text-muted`.)
- Focus: the 6.1 ring around the whole card.
- Active: the border becomes `--color-text`.

No other card types. Values, milestones, team entries and "other ways to work with us" are **not cards**. They are open blocks separated by hairlines (section 8).

### 6.5 Forms

The form is fully specified now but **not built in this phase**. Contact currently uses `mailto:`. When the form is built, it goes on `/contact` and replaces the mailto button as the primary action.

**Field anatomy**
- A visible label above the field (`label` style, `--color-text`) with 8px between label and field. Placeholders are never the only label.
- Optional fields add " (optional)" to the label, in muted text. Required fields are not marked; they are the default.
- Copy.md's placeholder text becomes the label: Name, Organization, What can we help with?, Message. The message placeholder ("Tell us about the challenge…") stays as a placeholder in the textarea, in `--color-text-muted`.

**Input, select and textarea**
- Height 48px (textarea minimum 160px, vertically resizable).
- 1px `--color-border-strong` border, `--radius-sm`, background `--color-bg`, 0 16px padding, body text at 16px (which prevents iOS zoom).
- The select uses the native element with `appearance: none`, plus a 12px chevron drawn in 1.25px stroke on the right.

**States**

| State | Treatment |
|---|---|
| Default | Border `--color-border-strong` |
| Hover | Border `--color-text-muted` |
| Focus | Border `--color-text`, plus the 6.1 ring |
| Filled | Same as default |
| Error | 2px `--color-text` border. Below the field (8px gap) is a message: a `⚠` glyph plus text, `ui`, `--color-text`, linked with `aria-describedby`, and `aria-invalid="true"` on the field. Shown after blur or on submit, never while typing. |
| Disabled | Background `--color-surface`, text `--color-text-muted` |

**Error messages** (plain, specific): "Enter your name." / "Enter a message."

**Layout:** a single column, at most 6 grid columns wide, with 24px between fields. Below the message field come the privacy statement (`ui`, muted), then the **Send message** primary button.

**Inquiry type options:** in this order, as given in Copy.md:
1. General inquiry
2. Partnership or collaboration opportunity
3. Event partnership (co-facilitate/host/sponsor)
4. Speaking engagement
5. Career opportunity
6. Media inquiry
7. Industry challenge or venture opportunity
8. Exploring a potential problem or idea
9. Something else

"Something else" moves to the end, which is the only reordering. "Media Inquiry" becomes sentence case.

**Submit**
- While sending: the button label becomes "Sending…" and the button is disabled.
- On success: the form is replaced by a `--color-surface` panel reading "Message sent. We'll be in touch shortly." Focus moves to the panel, which is `role="status"`.
- On failure: an inline message above the button: "Something went wrong. Email us at info@clause.tech instead." The address is a link.

### 6.6 Media frame

Product screenshots sit on `--color-surface` with 16px padding (32px at `lg`), a 1px `--color-border` outline and `--radius-sm`. The screenshot itself has no radius and no shadow.

- Aspect ratio follows the screenshot. Don't crop UI.
- Use `next/image`, sized to the column, with descriptive alt text ("BCCA compliance checklist showing passed and pending requirements"). Never alt text like "screenshot".

### 6.7 Carousel (Home ventures)

- A horizontal track using CSS scroll-snap (`scroll-snap-type: x mandatory`).
- Card width:
  - `lg` and up: 5 columns, so about 2.4 cards are visible and the partial card signals that the track scrolls.
  - `md`: 6 of 8 columns.
  - Mobile: 85% of the viewport.
- 24px gap between cards. The first card starts at the container's left content edge: the same edge as the section heading (column 1), not the right-hand column of the split. The track bleeds off the right edge of the viewport.
- Controls: previous and next buttons (40px squares, 1px `--color-border-strong`, `--radius-sm`, `←` and `→`), placed top-right in line with the section heading. Disabled at each end, with the disabled button styling. Swipe, trackpad and keyboard (Tab into the cards) all work natively.
- No autoplay, no dots, no looping.
- Below the track: a standalone text link, "See all ventures →", linking to `/ventures`.
- If every card fits (fewer than 3 ventures at `xl`), hide the controls and lay the cards out as a static row.

### 6.8 Side index (long pages)

Used on About Us and on each venture detail page. Only at `lg` and up; below that it is not rendered.

- Sticky at `top: 72px + 48px`, in the left 3 columns.
- A list of the page's `h2` sections, in `ui`. Default: `--color-text-muted`.
- Active (the section currently crossing 30% of the viewport, tracked with IntersectionObserver): `--color-text`, preceded by a 24px × 1px line in `--color-accent` (the pattern from reference 1). Set `aria-current="location"` on the active item.
- Hover: `--color-text`.
- Clicking an item scrolls smoothly to the section, or jumps if the user prefers reduced motion. The section headings get `scroll-margin-top: 104px`.

### 6.9 Process sequence (Home)

This lives in the dark band. It is a **pinned scroll sequence** (section 7.2): the reader scrolls normally, the section stays in place, and the scroll position decides which step is active. It's adapted from the steps-v2 concept.

**Structure, at `lg` and up with motion allowed**
- An outer track `<section>` whose height is `100vh + 4 × 60vh`: one step for each 60vh of scrolling.
- Inside it, a sticky stage: `position: sticky; top: 72px; height: calc(100vh - 72px)`. The stage contains:
  - At the top, the section heading, using the 1–4 / 6–12 split.
  - Below it, a row of five step buttons. Each is a 96px glyph (5.2) above its step label (`ui`), with connectors between the glyphs (5.2).
  - Below the row, the step panel spanning columns 6–12. It shows the step number (`label`, for example "02 / 05"), the step name (`h3`) and the description (`body`).
  - The connectors also show progress. Each connector before the active step turns `--color-accent` over `--duration-fast`, and the rest stay `--color-border`.
- Active step = `min(4, floor(progress × 5))`, where `progress` is 0–1 through the track.

**Step button states**
- Default: glyph and label in `--color-text-muted`.
- Hover: glyph and label in `--color-text`.
- Active: glyph in `--color-text`, its one accent element (5.2 table) in `--color-accent`, label in `--color-text` with a 1px `--color-accent` underline at a 6px offset, `aria-current="step"`.
- Focus: the 6.1 ring.
- Clicking a glyph scrolls the window to the start of that step's segment (smooth scroll). Nothing wraps; step 5 is followed by the next section.

**Panels**
- All five panels are in the DOM in order and stacked in the same grid cell. Inactive panels have `opacity: 0` and `visibility: hidden`. The active panel cross-fades in over `--duration-base`.
- Keyboard and screen-reader users move through the glyph buttons, which bring each step into view. There is no `aria-live`, so screen readers don't announce every scroll tick.

**Fallback: a static list.** Used below `lg`, when the viewport is less than 640px tall, and under `prefers-reduced-motion`. All five steps are stacked, each with its glyph (64px, accent element always shown), label and description, separated by `--color-border` hairlines. The step counter ("02 / 05") and the `ui` label under each glyph are hidden, so the step name appears once, as the `h3`. Nothing is pinned and there's no interaction.

### 6.10 Footer

A dark band on every page.

- **Top row:** the logo (`color=white.svg`, 20px) on the left, and the tagline in `h2` spanning columns 6–12: "Clear in reasoning. Simple in design. Reliable in use."
- **Middle row, at `lg`:** three columns starting at column 6. Each has a `label` heading in `--color-text-muted`:
  - Quick links: Ventures, About Us, Opportunities, Contact
  - Contact: info@clause.tech (mailto), and the address on two lines
  - Socials: LinkedIn ↗
  - Links are `ui`, `--color-text`, with 12px between them. Hover underlines them.
- **Bottom row:** after a 1px `--color-border` divider, a row of `ui` text in `--color-text-muted`: "© 2026 Clause Technology Inc. All rights reserved." on the left; "Privacy Policy" and "Terms of Use" on the right.
- Spacing: 96px top padding, 64px between rows, 32px bottom padding.
- **Mobile:** everything stacks into one column, and the link groups sit in 2 columns (Quick links | Contact, then Socials).

---

## 7. Motion

```
--duration-fast: 150ms   (colour, border, underline, small arrow shifts)
--duration-base: 250ms   (panel cross-fades, menu panel)
--duration-slow: 500ms   (scroll reveal)
--ease: cubic-bezier(0.2, 0, 0, 1)
```

### 7.1 Allowed motion (complete list)

1. Hover and focus transitions on colour, border and underline, and the 4px shift on `→` arrows.
2. **Pinned scroll sections** (7.2): the Home process sequence (6.9) and About's Values (8.4).
3. **Scroll highlight:** About's core beliefs (8.4). Not pinned; the line nearest the viewport centre is highlighted.
4. **Hero illustration** (7.3), linked to scroll position.
5. **Scroll reveal:** section headings and the first content block fade in from `opacity: 0; translateY(12px)` over `--duration-slow`, once, the first time they enter the viewport. Cards in a row are staggered by 60ms at most. Never applied inside pinned sections. The hero and the header don't animate on load.
6. The mobile menu fade, and smooth scrolling when a side-index or step button is clicked.

### 7.2 Pinned scroll sections: rules

Pinning means a section sticks while the reader keeps scrolling, and the scroll position changes what it shows. The browser's own scrolling is never replaced.

- **Native scrolling only.** No `wheel`, `touchmove` or `keydown` handlers that call `preventDefault`. No scroll-snap on the page. No changing scroll speed. No one-flick-one-slide. Trackpad momentum, the scrollbar, Page Up and Down, find-in-page and anchor links must behave exactly as they do on a normal page.
- **Limits:** at most **two** pinned sections per page, at most **60vh** of scroll per item, and at most **300vh** of extra scroll per section.
- Pinned sections only run at `lg` and up, with a viewport at least 640px tall, and without `prefers-reduced-motion`. Otherwise they render as their static fallback. The fallback is the same markup without the pinning class, so the content is identical.
- **Implementation:** `position: sticky` plus one shared hook, `useScrollProgress(ref)`, which reads `getBoundingClientRect()` in a passive scroll listener throttled with `requestAnimationFrame`. No animation library. (If the site moves to Webflow, its native scroll interactions reproduce this.)
- Content inside a pinned section must never need more than one viewport height. If it would, shorten the copy (Appendix B) rather than scrolling inside the pin.

### 7.3 Hero illustration

- **At rest** (scroll position 0): the whole drawing is shown, except that the accent path (from the structure to the outcome) is drawn only to its midpoint, and the outcome point is hollow. This state must look finished on its own.
- **On scroll:** as the hero scrolls out of view (progress 0 to 1 across the hero's height), the accent path completes through `stroke-dashoffset`, and the outcome point fills at progress 0.8, which reads as clarity being reached. The whole drawing also moves up 48px slower than the page (a light depth effect). This is the only parallax on the site.
- **Implementation:** CSS scroll-driven animations (`animation-timeline: view()`) where supported. Browsers without support, and anyone with `prefers-reduced-motion`, see the completed state (path complete, point filled) with no motion.
- **Below `md`:** static, completed state.

### 7.4 Reduced motion

Under `prefers-reduced-motion: reduce`:
- Every duration becomes 0, and no transforms are applied.
- Pinned sections use their static fallbacks.
- The scroll reveal is off; content is simply visible.
- The core beliefs list shows every line at full `--color-text`.
- The hero shows its completed state.
- Anchors jump instead of scrolling.

Never animate layout properties (width, height, top). Animate only `opacity`, `transform`, colours and `stroke-dashoffset`.

## 8. Pages

The copy comes from Copy.md, with the edits in Appendix B. Section order follows Copy.md unless stated otherwise.

### 8.1 Home `/`

| # | Section | Background | Layout |
|---|---|---|---|
| 1 | Hero | bg | Columns 1–7: the h1 (`display`), the blurb (`body-lg`, 24px below the h1), then the buttons 48px below the blurb: **Get in touch** (primary, to `/contact`) and **See our work** (secondary, to `/ventures`). Columns 8–12: the hero illustration, vertically centred and scroll-linked (7.3). Minimum height is the content plus 128px top and bottom. It is not a full-viewport hero. |
| 2 | What we do | bg | The 1–4 / 6–12 split. The right column has the body text (`body`), then the capabilities as a list, 48px below. Each capability is one row in `h3`, with a `--color-border` hairline above every row and below the last one. No icons. |
| 3 | How a venture gets built | **dark** | The process sequence (6.9) |
| 4 | The model in practice | bg | The heading and blurb use the split, with the carousel controls top-right. Below that is the carousel (6.7). |
| 5 | Let's talk | surface | The split. Right column: the short body from Appendix B (`body`), then the **Get in touch** primary button to `/contact`. |
| – | Footer | dark | |

### 8.2 Ventures `/ventures`

- Page head: the h1 "Our ventures" and the intro (`body-lg`) in the split. No side index; the page is short.
- A grid of venture cards: 3 columns at `lg`, 2 at `md`, 1 on mobile. Same component as 6.4.
- Then the footer.

### 8.3 Venture detail `/ventures/[slug]` (Wake, BCCA, Lode)

All three are built from one template, with content in `content/ventures.ts` (typed data, not a CMS).

1. **Page head**, columns 1–12:
   - Back link "← All ventures" (`ui`, muted).
   - The logo at 64px.
   - The name in `h1`. For BCCA use the full name, "Building Code Compliance Advisor (BCCA)".
   - A meta row: the sector `label`, then the status dot and label.
   - "Visit the company ↗" as a standalone text link.
2. **Body**, with the side index (6.8) in columns 1–3 and the content in columns 5–12. The h2 sections are:
   - Problem: the problem statement in `body`.
   - Partnership origins: `body`.
   - The product: `body`, then the media frame(s).
   - Key features: a list with a hairline above each row. Each row has the feature name in `h3` and the description in `body`, side by side at `lg` (name in 3 of the content columns, description in 5) and stacked below that. For the BCCA item without a name, write the name "Audit trail"; this is flagged in Appendix B.
3. **Next venture:** a full-width row on surface reading "Next: Lode →", linking to the next venture's page. It wraps from the last back to the first.

### 8.4 About Us `/about`

This page has the side index, with these sections: What we believe, Values, Where it started, The people behind the work.

- **Page head** (no side index yet): the h1 "About Us", then the mission statement in `h2` style as the intro (it's the page's thesis).
- **What we believe:** the body in `body`, then the core beliefs as a **scroll-highlight list**. The five beliefs are `h2`-sized lines stacked with 16px gaps. The line nearest the vertical centre of the viewport is `--color-text`, and the others are `emperador-500` (3.52:1, which passes for text 24px and larger). The colour change uses `--duration-base`. There are no lines between items and no descriptions. This is the reference 5 pattern.
- **Values:** a pinned scroll section (7.2), using reference 3's layout.
  - Stage: the four value names stacked in `h2` style in columns 5–8. The active name is `--color-text`, and the others are `emperador-500`. Next to them, in columns 9–12, is the active value's text in `body`, cross-fading over `--duration-base`.
  - The track is `100vh + 3 × 50vh`.
  - The side index stays visible in columns 1–3 during the pin.
  - Fallback (7.2): a 2×2 grid at `md` and up, 1 column on mobile. Each value has a hairline on top, then its `h3` name and `body` text. Not cards.
- **Where it started:** the founding story in `body`. Then the milestones as a vertical list. Each milestone has a `label` number ("01"–"04", which carries order), an `h3` headline and `body` text, with a 1px `--color-border` rule on the left joining the items.
- **The people behind the work:** the blurb, then a team list that is **text only** (no headshots). There are 4 columns at `xl`, 2 at `md` and 1 on mobile. Each entry has a hairline on top, then:
  - the name (`h3`)
  - the title (`label`, muted)
  - the 2–3 sentence background (`body`, muted)
  - "LinkedIn ↗" if they have one.

  Team data lives in `content/team.ts`. Until it's supplied, the section renders nothing rather than placeholders.
- **Closing:** a surface band with "Interested in joining the Clause team?" in `h2` and the **See our open roles** secondary button to `/opportunities`.

### 8.5 Opportunities `/opportunities`

No side index; the page is short.

- **Page head:** the h1 "Work at Clause", then the body (`body`) in the split.
- **Open roles:** the split. The body text only; no empty table or list.
- **Not seeing the right role?:** a surface band, using the split. The body, then **Apply to the talent pool** as a primary button linking to `mailto:careers@clause.tech`. This button breaks the email-as-label rule because the copy defines this label; show `careers@clause.tech` as muted text below the button.
- **Other ways to work with us:** the heading, then two columns at `md` and up (Advisory roles | Project-based collaborations). Each has a hairline on top, an `h3` and `body`.

### 8.6 Contact `/contact`

- **Page head:** the h1 "Let's talk.", then the intro paragraph in `body-lg` in the split.
- **Main area**, using the split:
  - Right column: "If you're working in a complex environment…", then the list of the four kinds of conversation, with a hairline above each and a 16px gap. After that, the closing paragraph. Then the primary button labelled **info@clause.tech** (`mailto:`).
  - Left column, under the heading: the address (two lines) and "LinkedIn ↗", in body text, muted.
- Later, the form (6.5) replaces the mailto button in the right column.

### 8.7 Not-found page `/404`

- The h1 "Page not found.", then one line of body text, then the secondary button "Go to the home page".

---

## 9. Responsive behaviour

| Element | Mobile (below 768) | Tablet (768–1023) | Desktop (1024 and up) |
|---|---|---|---|
| Header | 64px, "Menu" toggle | 64px, "Menu" toggle | 72px, inline nav |
| Split layout (1–4 / 6–12) | Stacked; 24px from heading to content | Stacked | Side by side |
| Hero illustration | Below the text, at most 320px wide, static (completed state) | Below the text, scroll-linked | Right, columns 8–12, scroll-linked |
| Process | Static list | Static list | Pinned sequence |
| Values (About) | 1-column list | 2×2 grid | Pinned (2×2 grid if the viewport is under 640px tall) |
| Carousel card | 85vw | 6 of 8 columns | 5 of 12 columns |
| Venture grid | 1 column | 2 columns | 3 columns |
| Side index | Hidden | Hidden | Sticky, columns 1–3 |
| Values / other ways | 1 column | 2 columns | 2 columns |
| Team | 1 column | 2 columns | 4 columns at `xl` |
| Section padding | 64px | 96px | 128px |
| Buttons | Full width when they're the only action in a stack; otherwise inline | Inline | Inline |

Two rules hold at every width:
- No horizontal overflow at 320px.
- Text never sits on an image.

---

## 10. Accessibility baseline

- One h1 per page, and headings in order.
- Use landmarks (`header`, `nav`, `main`, `footer`) and give the primary nav `aria-label="Primary"`.
- Every pairing used must be one from 1.5.
- The entire site must be operable by keyboard. Focus must always be visible (6.1).
- `lang="en-CA"`.
- Decorative SVGs get `aria-hidden="true"`. The hero illustration is decorative. Step glyphs are labelled by their buttons.
- Check before merging: axe shows zero violations, and the site has been tabbed through by hand at 1440px and at 390px.
- Pinned sections: test both (the Home process sequence and About's Values) at 1024×640, the smallest viewport where they pin. Everything in the stage must fit without clipping or overlapping the header. If it doesn't fit, shorten the copy (7.2).

---

## 11. Anti-patterns

Don't do any of the following.

1. **Eyebrow text.** No uppercase kicker above a heading that repeats or decorates it ("OUR PROCESS" above "How a venture gets built", "ABOUT" above "About Us", "WHAT WE DO" above "What we do"). A `label` must state a fact: a sector, a status, a step number or a field name.
2. **Marketing patterns.** No stats tiles ("3 ventures, 20+ partners"), logo walls, testimonial sliders, "Trusted by", FAQ accordions, newsletter sign-ups, pop-ups or sticky CTA bars.
3. **Hype.** No exclamation marks, no superlatives, no countdowns, no "Book a demo".
4. **Decoration without purpose.** No gradients, shadows, glassmorphism, blobs, noise textures or icon sets beside list items. No emoji. No abstract or decorative illustrations, and no text inside illustrations (5.2).
5. **Photography or AI imagery** of any kind, including headshots.
6. **Off-token values.** No new hex values, arbitrary Tailwind values (`text-[17px]`, `mt-[37px]`), other radii or one-off durations. If something is needed, add a token here first.
7. **Font sprawl.** No Urbanist weights other than 400 and 500, no Urbanist in body text, no Helvetica in headings, no italic emphasis, no all-caps headings.
8. **Colour roles out of place.** Accent used as text, muted text below its checked ratios, a light surface without its border, or two dark bands in a row.
9. **Scroll hijacking and over-animation.** No overriding of scroll speed or direction, no wheel-to-slide, no page-level scroll-snap, no layered or photo parallax (7.3 is the only parallax), no more than two pinned sections per page, no autoplay, no animation on load, no animation that ignores reduced motion. Nothing loops.
10. **Card overuse.** Values, beliefs, milestones, team entries and capabilities are not cards. Venture cards are the only cards.
11. **Placeholders in production.** No `[Name]` text, dashed boxes or lorem ipsum. Missing content hides its section.
12. **A logo larger than the nav.** The logo must not dominate the header (6.3).
13. **Duplicate calls to action.** No more than one primary button per viewport (the header's Get in touch button is exempt), and no Contact link next to the Get in touch button.
14. **Centred body text.** Text is left-aligned everywhere. Only the 404 page may centre.

---

## Appendix A: Implementation notes (Tailwind and portability)

- All tokens live in **`app/tokens.css`** as CSS custom properties. With Tailwind v4, declare them in `@theme` so that utilities like `bg-bg`, `text-muted`, `p-6` and `text-h2` exist. With Tailwind v3, map the same variables in `tailwind.config.ts`. Either way, the variables are the source of truth. A Webflow rebuild copies them into its Variables panel.
- Raw palette tokens are named `--sandstone-100` … `--emperador-1000`. Role tokens reference them (`--color-text: var(--emperador-1000)`).
- Dark bands use `[data-band="dark"] { --color-bg: var(--emperador-1000); … }`. Surface bands use `[data-band="surface"]` (1.4). That's the only theme mechanism. There is no system dark mode. Don't use `data-theme` anywhere: hosts and theme tools may set it on `<html>`, which would turn the whole page dark.
- Type styles are single utilities (`.text-display`, `.text-h1` … `.text-label`) that set the family, size, line height, tracking and weight together. Components don't combine their own.
- Shared components: `Header`, `MobileMenu`, `Footer`, `Button`, `TextLink`, `VentureCard`, `VentureCarousel`, `ProcessSequence`, `ValuesPinned`, `HeroIllustration`, `SideIndex`, `MediaFrame`, `BeliefsList`, the `useScrollProgress` hook, `Section` (which handles padding, background and the split layout), and later `ContactForm`.
- Content lives in typed files under `content/` (`ventures.ts`, `team.ts`, `process.ts`). Page files hold layout, not copy.
- Changing the accent option (1.3) or any token must be a one-line edit in `tokens.css`.

## Appendix B: Copy edits

Copy.md stays as the record. Where this appendix differs, build from this appendix. Each edit is a trim for flow or a fix for repetition; none changes meaning.

1. **Home, "Let's talk."**: shortened, because the full version is the Contact page:
   > If you're working in a complex environment where the systems aren't as clear as they should be, we'd like to hear about it.
   >
   > [Get in touch]
2. **Home, What we do**: the first paragraph loses one beat:
   > In many complex environments (regulated industries, large-scale operations, research-to-practice contexts) the systems people depend on are hard to follow, difficult to verify, and easy to mistrust. The problem is rarely technical. It's structural.

   The other two paragraphs are unchanged.
3. **Process step descriptions**: trimmed to about 45 words or fewer so the callout fits without scrolling:
   - *Research & Validate:* We start with the problem, not the solution. With SME partners and academic advisors, we map the structural gap: unclear decisions, hard-to-follow processes, systems people work around rather than trust. Then we validate that a structured tool can meaningfully address it.
   - *Design:* Unchanged, except that the em-dash aside becomes brackets: "…flow through the system (traceable, consistent, auditable) is established…"
   - *Refinement:* Unchanged.
   - *Launch:* A Clause venture launches when it works in the real world, not just in a demo. Once the product is stable and trusted, it becomes its own entity, and Clause stays on as its technical arm, iterating as it meets the field.
   - *Grow:* Every venture makes the next one stronger. Problems surface new questions, partners join a wider network, and knowledge compounds into an interconnected portfolio, each venture improving its sector and informing the work that follows.
4. **Contact page**: the intro paragraph ("We welcome exploratory conversations…") is the page intro. The line "We are always interested in speaking with practitioners…" is removed, because it repeats the list above it. The section ends with "If you believe a process, decision, or system could be made clearer, more reliable, or easier to navigate, we'd like to hear about it."
5. **BCCA key features**: the last item needs a name. Proposed: **Audit trail.**
6. **Inquiry options**: "Media Inquiry" becomes "Media inquiry", and "Something else" moves to the end.
7. **Punctuation**: a full stop is added at the end of the hero blurb ("…clarity, trust, and reliability matter.") and of Lode's one-line description ("Program management tool for complex mining operations."). Em-dash asides inside sentences become brackets (as in items 2 and 3).

### UI labels not in Copy.md

These interface labels come from this spec, not from Copy.md. Review them with the copy owner; change them here, not in components.

| Label | Where |
|---|---|
| Skip to content | Skip link (6.3) |
| Menu / Close | Mobile menu toggle (6.3) |
| See all ventures → | Below the Home carousel (6.7) |
| Previous ventures / Next ventures | Carousel button labels for screen readers (6.7) |
| 01 / 05 … 05 / 05 | Step counter in the process sequence (6.9) |
| ← All ventures | Back link on venture pages (8.3) |
| Visit the company ↗ | Venture page head (8.3) |
| Next: [venture name] → | Bottom of each venture page (8.3) |
| Audit trail | Name for the unnamed BCCA feature (item 5) |
| Enter your name. / Enter a message. | Form errors (6.5) |
| Sending… | Form submit, while sending (6.5) |
| Something went wrong. Email us at info@clause.tech instead. | Form failure (6.5) |
| Page not found. / Go to the home page | 404 page (8.7) |
| LinkedIn ↗ | Footer, Contact page, team entries |

## Appendix C: Open items

- Venture logos and product screenshots (1–3 per venture).
- Team data (names, titles, backgrounds, LinkedIn URLs).
- Destinations for the Privacy Policy and Terms of Use pages.
