# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The marketing website for Clause, a venture studio. It is a plain static site: eight HTML pages (five main pages plus three venture pages), no build step, no package manager, no tests, no linter. Each page was designed as a Claude artifact and then exported here (the home page is the "Clause Site" artifact, the Ventures page the "Ventures | Clause" artifact).

To preview, serve the repo root over HTTP so the relative image paths and ES module import map work:

```sh
python3 -m http.server 8000   # then open http://localhost:8000/ and /ventures/, /ventures/lode/ (and wake/, bcca/), /about/, /opportunities/, /contact/
```

## Layout

- `index.html` — Home. `about/`, `contact/`, `opportunities/`, `ventures/` each hold one `index.html`.
- `ventures/<venture>/index.html` — one page per venture (`ventures/lode/`, `ventures/wake/`, `ventures/bcca/`), all built from the same template: only the `<title>`, `claude:search`, image preload and the `<article>` content differ. These sit two folders deep, so they link `../../styles.css` etc. and set `<body data-root="../../">` for `components.js`. Opening one from the list: the list page flies the card's real photo (a `.fly` element) to where the venture page's panel sits (`.flyto` mirrors `.lpanel`'s position, so keep them in step), then navigates; a cross-document View Transition only crossfades the two pages. Don't name the photos for the View Transition: crossfading snapshots of the 3:2 card crop and the tall panel crop shows a double image.
- `images/` — venture photos (`lode`, `wake`, `bcca`). Home references them as `images/…`, subpages as `../images/…`, venture pages as `../../images/…`.
- `Copy.md` — the source of truth for all wording, organised by page (Home, Ventures, Opportunities, About Us, Contact, Global Elements), each with an **OBJECTIVE** line. Take copy from here rather than inventing it.
- `Claude outputs/design.md` — the design system: tokens, typography, spacing, shared chrome, components, motion, accessibility, and a new-page skeleton plus pre-ship checklist. Read it before changing or adding any page. Where it disagrees with the approved Home and Ventures pages, the pages win. When you change a page's design or behaviour (a component, motion, layout or colour rule), update design.md in the same commit without being asked. The exception is when the user says we're in an ideation or exploration phase: then leave design.md alone until they say the direction is settled.

## How a page is built

Shared pieces live at the root; everything page-specific stays inline in the page.

- `styles.css`: tokens (`:root`), resets, header/`#navmask` CSS and footer CSS. Each page links it (`styles.css` on Home, `../styles.css` elsewhere) before its own `<style>` blocks. The page sets its own `html`/`body` ground colour and any small overrides, such as Contact and Opportunities starting `#navmask` light.
- `components.js`: the header (with the single copy of the logo SVG) and the footer.
  - Each page has `<body data-page="home|ventures|about|opportunities|contact">`, then `<script src="components.js" data-part="header">` at the top of `<body>` and `data-part="footer"` where the footer goes.
  - It's a synchronous classic script that writes its markup in place of the tag. This keeps the header and footer in the DOM before the page's own scripts query `header`, `#navmask` or `#fcube`. Don't make it `defer` or `async`, and don't make it a module.
  - It builds relative links (`ventures/`, or `../ventures/` from a subpage) and sets `aria-current="page"` from `data-page`. To add a page, add it here and give it a `data-page`.
- `footer-cube.js`: the Three.js footer cube (`#fcube`), loaded as a module after the import map on Contact, Ventures, Opportunities and the venture pages. Home and About keep their own copy inside their page module, because it shares `makeTree` with their hero and `#mcube` scenes.
- Three.js 0.160 comes from jsDelivr via `<script type="importmap">`.
- Each page keeps its own nav-mask script (`sampleBg()` / `syncHeaderColor()` / `sizeNavmask()`). On scroll it samples the band behind the fixed header and sets `header[data-bg]` and `--hdr`, which drives `--head-top` (the section heading offset). New sections must be full-bleed bands with a solid background so the sampling works.
- Fonts: Urbanist from Google Fonts (display) + Helvetica Neue (body).

## Current state / gotchas

- Links are folder-style (`ventures/`), so preview through a server: opening the files directly (file://) shows folder listings. Privacy and Terms are still `#privacy`/`#terms` placeholders.
- Every page has `<meta name="robots" content="noindex, nofollow">` and a `claude:search` meta description from the artifact export.
- Design non-negotiables (details in design.md): no border radius anywhere; accent `#F1FF57` only on dark grounds or as small filled squares, never as text on light; sections open with a numbered `.sec-head` (`[1]`, `[2]`, …) and alternate light/stone/dark grounds; motion is scroll- or pointer-driven and must honour `prefers-reduced-motion`.
