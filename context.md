# Context on Clause

## About Clause

Clause Technology is a venture studio startup developing technology that helps professionals navigate complex rules, information, and decisions with greater clarity, consistency, and confidence. The systems we build are grounded in domain expertise and collaborative research, developed through close partnerships with subject matter experts (SMEs), practitioners, and academic institutions.

## Audience

Who this website is aimed towards:

- SMEs and practitioners working in regulated environments where existing systems lack clarity or consistency
- Academic and research partners looking to move work into applied contexts
- Regulatory and governmental bodies interested in structured approaches to sector challenges
- Potential team members, advisors, and specialist collaborators

## What the site is for

- The site positions Clause as a strong leader in the venture studio space, skilled at bringing clarity to complex problems.
- We are not trying to sell or market anything. There are no pricing pages, product pitches, or hype-driven calls to action.
- The primary action is getting in touch. For now, the contact method is a `mailto:` button using a role address (not a personal inbox). A real contact form may replace it later.
- Pages: Home, About, Ventures, Opportunities
- There is no user login, no payments, and no other dynamic functionality.
- The site may eventually be hosted on Webflow (Webflow Cloud, or rebuilt in Webflow with its CMS). Design decisions should be portable: the palette, type, and spacing rules should not depend on Next.js-specific tooling.

## Style guide

- Minimalist, clean, simple (e.g. minimal variation in font styles).
- Each asset, placement of text, layout, etc. should have purpose.
- Follow the Clause Branding guide: colour palette (Sandstone and Emperador) and typography (Urbanist for main headings and titles, Helvetica for body type and paragraphs).
- Additional design references (screenshots) are in the `references/` folder.

## Colour palette

Keep the guide's 100-1000 numbering in code (e.g. `sandstone-100` ... `sandstone-1000`, `emperador-100` ... `emperador-1000`) so the code matches the brand guide. Roles still need to be defined and checked against contrast requirements. Several adjacent steps are very close in tone, so not every pairing will be readable for body text.

Source:

```
SANDSTONE
100:  #FEFCF0
200:  #F6F1E5
300:  #EEE9DD
400:  #E3DFCA
500:  #D4CEB4
600:  #BDB495
700:  #9C9272
800:  #776E53
900:  #4E4733
1000: #282418

EMPERADOR
100:  #F3F2EC
200:  #E3E1D9
300:  #CDCBC1
400:  #ABA89B
500:  #858070
600:  #686351
700:  #4F4B3E
800:  #403E33
900:  #2B2A22
1000: #161511
```

## Typography

- **Headings and titles:** Urbanist (available on Google Fonts).
- **Body and paragraphs:** Helvetica Neue via system fallback stack, no font files in the repo.
- Keep variation in font styles minimal: a small number of sizes and weights.

## Reference material

- `references/`: screenshots of designs we admire, named descriptively, plus `references/README.md` with one line per item on what we like or dislike about it.
- `Clause Branding.pdf`: the brand guide (palette and typography).
- The existing prototype (`index.html` and other `.html` files, `style.css`) is lofi and inconsistent. Use it only as a source of copy and page structure, not styling.

## Build context

- Target stack: Next.js (App Router, TypeScript) with Tailwind CSS, built with Claude Code from `design.md`.
- Design decisions should live in Tailwind theme tokens and shared components, not one-off styles, so changes (for example after feedback from our manager) are one-line edits.
- Feedback rounds happen on separate git branches; `main` holds the last approved version.
- The site will be maintained by a small team after the original builder leaves. It should be simple, consistent, well-documented (README, `CLAUDE.md`), and free of unnecessary tooling. No CMS or database for now.
- The final `context.md`, `design.md`, and reference files are stored in the repo (e.g. `docs/`) so they outlive any individual's chat history.