# Site restyle: make the startup pages hold attention

*3 Dec 2026 · status: approved by Brian on 3 Dec 2026 (version A of the mockup)*

Mockup of the home page: https://claude.ai/artifact/QjSmW2rZGCLjZvszV5LV6H

## Intent

The content of the site is correct, but the pages read as plain text on white. A
founder who lands on the page sees nothing that stands out. This change keeps
the copy and changes the look, so the offer, the prices and the call to action
get attention.

## Why the site looks flat today

- Each section uses the same pattern: a centered heading above white cards with a thin border.
- The grounds are white and a very light grey. Only the footer is dark.
- There are no icons, diagrams or images.
- Prices, the three steps and the "3 spots open" line have the weight of body text.
- The type is the system font at moderate sizes.

## Goals

- A visitor sees the headline, the offer and the button in the first screen, with clear contrast.
- Prices and scarcity are the largest items in their sections.
- Sections differ from each other, so a scroll down the page has rhythm.
- The same look on the home page, the Sprint page and the Fractional AI Lead page.

## Non-goals

- No copy rewrite. Section order stays.
- No new brand. Blue and amber stay.
- No layout change to the small-business pages, the nine demos, `/terms` or `/privacy`.
- No dark-mode toggle.

## Anti-goals

- No invented proof: no stock photo, no logo wall, no made-up metric or quote.
- No request from the browser to a third party. The privacy policy says the site loads none.
- No client-side JavaScript for decoration. Marketing components stay server components.

## Approaches

1. **Bolder version of the current brand (picked).** Dark hero and dark bands, larger type, a drawn path, icons, light CSS motion. It fixes the flatness and keeps the demos stable.
2. **New identity.** New palette and a dark-first look on every page. More effect, but every page and demo changes and the brand is discarded.
3. **Home page only.** Lower risk, but the service pages would then look like a different site.

Brian picked approach 1 on 3 Dec 2026. He then compared three colour versions of the mockup (A mixed, B darker, C lighter) and picked A, which this doc describes.

## Design

### Tokens (`src/index.css`)

- **Dark surface set:** ink ground `#0b1220`, raised surface `#131c2e`, line `#2b3a5c`, text `#e6ebf5`, muted text `#a3b0c7`, light blue for labels `#8ab4ff`. Every pair meets 4.5:1.
- **Amber is the highlight colour.** It fills the call-to-action button on dark grounds, the founding offer and key words in headings. On light grounds amber is a fill only, never text.
- **Type:** Space Grotesk for headings and figures, Inter for body text. Headings grow to `clamp(2rem, 4.2vw, 3.2rem)`; the hero to `clamp(2.4rem, 5.2vw, 4.1rem)` with tight tracking.
- **Fonts are self-hosted** through `next/font`, which downloads the files at build time and serves them from our domain. Read the Next 16 font guide in `node_modules/next/dist/docs/` first. If static export cannot self-host them, use local `.woff2` files (Inter is already in `src/app/og/fonts/`). Never link Google Fonts from the page.
- **Shape:** card radius 16px, feature panels 20px, buttons 10px.

### Header and footer (all pages)

- The header becomes dark with white links and a small amber button.
- The footer becomes two columns: name, tagline and copyright on the left, links on the right. Link order stays (Terms of Service, then Privacy Policy).

### Home page sections

| Section | Change |
|---|---|
| Hero | Dark ground with a faint grid. Left-aligned headline with "in line" in amber. On the right, a card "What you finish with": the six Sprint deliverables, numbered, with "$3,000 fixed". Data comes from `offers.ts`. |
| Fact strip (new) | Four figures under the hero: 10 years, 14 days, 3 clients, 1 sprint. Each comes from `offers.ts` or the About copy. |
| Sound familiar? | Four cards in one row, each with an icon tile and a number. Cards lift on hover. |
| One path | A vertical timeline with numbered nodes and a line between them. The Sprint is a dark feature panel with a large price; the founding offer is an amber block inside it; the guarantee has a shield icon. Deliverables become pills. |
| About | The photo tile is larger with an amber offset block behind it. A three-step role line (Early engineer → Tech lead → AI in production) sits above the text. No job title appears anywhere on the site. |
| Case study | A dark band. Three numbered cards; the result card has an amber border. "about two weeks" is amber in the heading. |
| Founding clients | A two-part ticket. The amber side shows one dashed circle for each spot. |
| Questions founders ask | Heading on the left, accordion on the right, with a round plus icon. |
| Final call | A dark band with a very large heading and the amber button. |

### Service pages

- `PageHero` is shared, so both pages get the dark hero. The right-hand card shows that page's own list (Sprint deliverables or retainer inclusions).
- "What you get" cards get a number and an icon, as on the home page.
- The price block becomes a dark panel with the large figure, the amber founding block and the guarantee row.
- The case study and the final call use the home-page components. On the service pages the case study uses its light tone, because the dark final call follows it directly and two dark bands must not touch.

### Other pages

Small-business pages, demos and legal pages get the new fonts, the dark header and the new footer. Nothing else changes there.

### Motion

- Buttons and cards lift on hover.
- Sections fade up as they enter the view, with CSS scroll-driven animation inside `@supports`, and only when `prefers-reduced-motion` is `no-preference`. Browsers without support show the content with no animation.
- The Playwright config already disables animations and sets reduced motion, so baselines stay stable.

## Constraints

- `FOUNDING_SLOTS_OPEN` drives the founding block, the spot circles and the ticket. A filled spot is drawn as a solid circle. At 0 all founding items leave the page, as today.
- All figures come from `src/data/offers.ts`. No number is typed into a component.
- One `<h1>` for each page; the SEO gate must pass.
- OG cards are not part of this change.

## Decisions made by Claude (Brian can change them)

- The call-to-action button is amber on dark grounds and blue on light grounds. The label does not change.
- The header is dark on every page, including the small-business and legal pages.
- The fact strip and the hero card use short new labels ("from kickoff call to a board-ready plan", "What you finish with"). They state existing facts only.
- Space Grotesk and Inter are the two typefaces.
- Icons are `react-icons` (already a dependency).

## Left to the builder

- Exact spacing, the icon for each card, and the breakpoints inside each section.
- Whether the timeline line is a border or a pseudo-element.

## Checks

- `npm test` → `npm run lint` → `npm run build` → `npm run e2e`.
- All visual baselines for the startup pages change. Regenerate them with `--update-snapshots=all` after a look at the diff.
- `e2e/legal.spec.ts` must still pass (no horizontal scroll, footer link order).
- Existing tests are not weakened. A test that asserts old markup is changed only with Brian's approval.

## Open question

- **The About photo.** Recommended: ship with the "BF" tile now and replace it when the photo is ready. The frame is built for a 4:5 portrait.
