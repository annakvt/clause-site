# Context on Clause (for Claude Code)

Read this first. It explains what the site is, who it's for, and how to work on it. **All branding, styling, layout, component and motion decisions are in `design.md`.** This file contains none of them on purpose. If the two ever seem to conflict on a design question, `design.md` wins.

## About Clause

Clause Technology is a venture studio that builds technology to help professionals navigate complex rules, information and decisions with greater clarity, consistency and confidence. Its work is grounded in domain expertise and collaborative research, developed through close partnerships with subject matter experts (SMEs), practitioners and academic institutions.

## Audience

- SMEs and practitioners in regulated environments where existing systems lack clarity or consistency
- Academic and research partners looking to move work into applied contexts
- Regulatory and governmental bodies interested in structured approaches to sector challenges
- Potential team members, advisors and specialist collaborators

## What the site is for

- To position Clause as a credible leader in the venture studio space, skilled at bringing clarity to complex problems.
- It is **not** a sales site. There's no pricing, no product pitches and no hype-driven calls to action.
- The one conversion is **getting in touch**. For now that's a `mailto:info@clause.tech` button on the Contact page. A contact form is specified in `design.md` (section 6.5) but not built yet.
- There's no login, no payments, and no dynamic functionality beyond that.

## Sitemap

| Route | Page | Notes |
|---|---|---|
| `/` | Home | Hero, What we do, How a venture gets built, ventures carousel, Let's talk |
| `/ventures` | Ventures | All ventures as cards |
| `/ventures/[slug]` | Venture detail | `wake`, `bcca`, `lode`. One template, content in `content/ventures.ts` |
| `/about` | About Us | Beliefs, values, founding story, team (text only, no headshots) |
| `/opportunities` | Opportunities | Talent pool via `mailto:careers@clause.tech` |
| `/contact` | Contact | `mailto:` for now, form later |
| `/404` | Not found | |

Navigation: the logo links Home, followed by Ventures, About Us, Opportunities and a **Get in touch** button that links to `/contact`. There's no separate Home or Contact link in the header. The footer does include a Contact link.

## Sources of truth

| What | Where |
|---|---|
| Brand palette, colour roles, type, spacing, grid, components, imagery, motion, responsive rules, anti-patterns | `design.md` |
| Site copy | `Copy.md`, **as amended by `design.md` Appendix B** (where they differ, build from Appendix B) |
| Page structure | `design.md` section 8 (it supersedes the prototype) |
| Design references and the owner's likes/dislikes | `references/` and `references/README.md` |
| Logo | `prototype/Logo/color=black.svg` and `color=white.svg` |
| Prototype | `prototype/`: historical only. Don't copy its styling, tokens or markup. |

## Build context

- **Stack:** Next.js (App Router, TypeScript) with Tailwind CSS. Use no other runtime libraries unless `design.md` calls for them. In particular, no animation library: the pinned scroll sections use `position: sticky` plus one small hook.
- **Portability:** the site may move to Webflow later (Webflow Cloud, or rebuilt in Webflow). Keep tokens as CSS custom properties in `app/tokens.css` (see `design.md` Appendix A), so they can be copied across without Next.js tooling.
- **Fonts:** Urbanist is loaded via `next/font/google`. The body font is a system Helvetica stack. No font files go in the repo.
- **Content:** typed files under `content/` (`ventures.ts`, `team.ts`, `process.ts`). No CMS and no database. Page files hold layout, not copy.
- **Missing content:** if content is missing (team data, venture screenshots), hide the section. Never ship placeholders.

## Working rules

1. **Tokens before code.** Every colour, size, space, radius and duration comes from `design.md`. If something new is needed, add it to `design.md` and `tokens.css` in the same change. Never use arbitrary Tailwind values.
2. **Shared components only.** Build from the component list in `design.md` Appendix A. Don't make one-off variants. A design change should be a one-line edit.
3. **Check before you call it done:**
   - no horizontal overflow at 320px, 390px, 768px, 1024px and 1440px
   - axe shows zero violations
   - the site works by keyboard alone
   - with reduced motion on, nothing moves
   - one h1 per page
4. **Branches:** each feedback round happens on its own branch, and `main` holds the last approved version.
5. **Documentation:** keep `README.md` (how to run, build and deploy, plus where things live) and `CLAUDE.md` (a short pointer to this file and `design.md`) current. The site will be maintained by a small team after the original builder leaves, so prefer simple, obvious code over clever code.
6. **Docs in the repo:** `context.md`, `design.md` and `references/` live in the repo (for example under `docs/`), so decisions outlive any chat history.

## Decisions log

Settled with the site owner while writing `design.md` (December 2026):

- Colour is grey-led (Emperador), with warm Sandstone for surfaces (option D) and as a signal accent.
- No photography and no team headshots. The only imagery is line illustrations (built as inline SVG), venture logos and product screenshots.
- Motion: pinned scroll sections are allowed (Home process, About Values), plus a scroll-linked hero drawing. True scroll hijacking is not allowed.
- Venture detail pages are separate routes, and Home introduces the ventures in a carousel.
- The logo must not look larger than the nav items.
- Uppercase is allowed only for factual labels. No decorative eyebrow text.
- The inquiry dropdown includes all nine options from `Copy.md`, with "Something else" last.

## Open items

- Lofi sketch references for the illustrations, to be added to `references/`. They will finalise `design.md` section 5.2.
- Venture logos and product screenshots.
- Team data: names, titles, backgrounds and LinkedIn URLs.
- Privacy Policy and Terms of Use pages.
