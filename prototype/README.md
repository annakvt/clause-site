# Clause — Website Prototype

One prototype of four Clause pages — Home, Ventures, About Us, and Opportunities — built from `context.md`, `Copy.md`, and `Clause Branding.pdf`.

The site is plain HTML and CSS: no build step, no framework, no JavaScript. The only external dependency is Urbanist from Google Fonts.

The copy is verbatim from `Copy.md`, with the exceptions listed under **UI labels**. The palette uses the Emperador values from the branding PDF for a cool, grey-green tone across the site.

## Viewing

Open `index.html` for a hub linking all four pages, or serve the folder:

```
cd prototypes
python3 -m http.server 4173
```

Then visit `http://localhost:4173/` for the hub, or `http://localhost:4173/layout-2/` directly.

The site was designed and checked at 1440px wide and at 390px (mobile).

## Files

| Path | Contents |
| --- | --- |
| `index.html` | Hub linking all four pages |
| `Logo/color=black.svg`, `Logo/color=white.svg` | Clause wordmark, referenced by every page |
| `layout-2/index.html` | Home |
| `layout-2/ventures.html` | Ventures, with anchored records for Wake, BCCA, and Lode |
| `layout-2/about.html` | About Us |
| `layout-2/opportunities.html` | Opportunities |
| `layout-2/styles.css` | All styling and design tokens |

## The direction

A sticky bordered header with plain-text navigation, a split hero with a bordered panel, a visible four-cell section index, bordered step cards, and venture records built from labelled modules and feature tables.

The layout makes the operating model itself the design: numbered, bounded, and easy to scan. It is explicit about *how* Clause works and keeps the process and the ventures legible as one system.

Colour is Emperador-led: an off-white grey page, layered grey surfaces for panels and bands, near-black ink, and a near-black footer. Brand values are kept as named tokens, so the warm Sandstone family can be reintroduced or mixed back in later without touching every rule.

## Placeholders

### Text placeholders

Bracketed values exist only in the markup. They mark content that was not supplied: team profile details and the legal page destinations.

| Placeholder | Where | Reason |
| --- | --- | --- |
| `[Name]`, `[Title]`, `[2-3 sentence background]` | About Us, team profiles | Team details not supplied |
| `[LinkedIn URL]` | About Us, team profile links | Individual profile URLs not supplied |
| `[Page not in prototype scope: Privacy Policy]` | Footer | Legal page not in prototype scope |
| `[Page not in prototype scope: Terms of Use]` | Footer | Legal page not in prototype scope |

### Image placeholders

No photography or product imagery was supplied. Every image is an on-palette dashed box labelled with its intended subject and aspect ratio.

| Page | Placeholder | Ratio |
| --- | --- | --- |
| Home | Studio and product visual | 21:9 |
| Home | Wake / BCCA / Lode product visual | 16:9 |
| Ventures | Wake / BCCA / Lode logo | 1:1 |
| Ventures | Wake / BCCA / Lode product interface | 16:9 |
| About Us | Team member headshot (×8) | 1:1 |

The ratios are art-direction proposals, not constraints. Each label states the ratio the box actually renders at.

## UI labels

`Copy.md` does not specify table headers or record meta labels, so the prototype introduces a small amount of navigational wording. These are the only visible strings not taken directly from the copy:

- `No.`, `Venture`, `Sector`, `Status`, `Section`, `Step`, `Description`, `Value`, `Milestone` — table headers. The fields come from the copy; the header wording is conventional shorthand.
- `Problem statement`, `Partnership origins`, `The product`, `Key features` — normalised from the copy's field labels (`The Product:`, `Key Features:`).
- `Our ventures` — shortened link text, used where a longer label did not fit. Navigation still reads "Ventures".
- `Clause` and `Opportunities` — page labels above the About Us and Opportunities headings, reusing copy and navigation wording.
- `Headshot` — placeholder label on team images.

Please confirm these or supply preferred wording.

## Assumptions

1. Brackets in `Copy.md` mark copy for use, not literal brackets; all copy is rendered without them.
2. Sandstone 400 is listed in the branding PDF as `#FEFCF0`, identical to Sandstone 100. It is treated as one token; the duplication is assumed to be an error in the source PDF.
3. Colour is Emperador-led. Emperador 100 is the page surface, 200 and 300 the panels and bands, 900/1000 the text and footer. No off-palette hex values are used. The full Sandstone family remains defined as tokens.
4. Scope is Home, Ventures, About Us, and Opportunities. The legal pages are linked but not designed. Contact is an anchored section on the homepage; the navigation link scrolls to it and the contact block's "Get in touch" opens `mailto:info@clause.tech`. From subpages, Contact links back to `index.html#contact`.
5. Venture cards link to anchored records on `ventures.html` (`#wake`, `#bcca`, `#lode`). Separate venture detail pages were not built.
6. All imagery is a placeholder. The reference photographs informed composition and spacing only and are not embedded.
7. Urbanist (weights 300–600) is loaded from Google Fonts. Body text uses the specified Helvetica Neue stack, which falls back to Arial on machines without Helvetica Neue.
8. Of the design references, Design Example 1 contributed its restraint and generous whitespace only; its centred photographic hero, client-logo wall, testimonial slider, and project grid were not adopted because they read as agency marketing. The Wireframe example is explicitly conversion-oriented — hero calls to action, partner logos, review cards, FAQ, closing CTA — and was used as a list of patterns to avoid. Design Examples 2, 3, and 5 contributed nothing structural: their soft rounded cards, neon accent, stat tiles, and logo strips were left out to stay on-palette and non-promotional.
9. The home page's four-cell section index keeps its numerals (01–04) as a navigation device; numerals were removed from the header navigation and from section and step headings. Remaining numerals on About Us (values, milestones) are structural, not copy.
10. The footer year, 2026, is taken from `Copy.md`.
11. `Copy.md` gives no page headline for About Us, so the navigation label "About Us" is used as the `h1`, with the mission statement as the page intro. The mission and values content then follows in its original order.
12. No team names, titles, backgrounds, or profile URLs were supplied. The eight profile slots are placeholders at the ratio shown; the count follows `Copy.md`.
13. The milestones have no dates in the copy, so they are presented as a numbered sequence rather than a dated timeline.
14. The contact form is defined in `Copy.md` under Opportunities, but its fields are general-inquiry fields and belong with the Contact page. It is not built in this prototype; this is flagged for a decision when Contact is designed.

## Verification

- Checked at 1440px and 390px across all four pages and the hub: no horizontal overflow, no console errors, one `h1` per page, unique IDs, and all in-page anchors resolve.
- Contrast: every rendered text/background pair was checked against WCAG AA after the Emperador switch. The smallest labels meet at least 4.5:1.
- Copy containment: an automated diff against `Copy.md` found no missing or shortened blocks over 60 characters.
- Placeholder aspect ratios were measured in the browser at both widths and match their labels.

## Not included

Legal pages; venture detail pages; the contact form defined in `Copy.md`; form handling; CMS integration; analytics; and any production build or deployment configuration.
