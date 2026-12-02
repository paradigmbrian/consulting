# Startup Positioning Rewrite — Design and Plan

**Date:** 2026-12-02
**Status:** Approved by Brian in session (plan, homepage copy, open questions 1–6)
**Branch:** `feat/startup-positioning`
**Source of truth for audience, offers and prices:** `Consulting/marketing/ideal-customer-and-offers.md` (vault)
**Supersedes:** `2026-09-20-ia-refactor-design.md` (built on the three-service sorter this rewrite removes). `2026-09-20-blog-design.md` still stands; its `services` front-matter key must list the two new service slugs when it is built.

## Intent

The site speaks to three audiences with three menus. Brian has no paid clients, a startup network, and about 10 hours a week. The site must speak to one buyer: non-technical founders and stretched-thin CTOs at pre-seed to Series B startups (about 5 to 50 people) who need their AI strategy in line. It must sell one path and say who Brian is.

## Goals

- The homepage addresses startups only and shows one path: free call → 14-Day AI Strategy Sprint → Fractional AI Lead. Build Projects are the next step for retainer clients. The 90-minute session is the small "not ready yet?" option.
- One CTA label on every startup page and in the header: **Book a 20-minute AI strategy call**.
- The site names Brian, his role, and his 10 years at startups.
- Small-business automations stay complete, at `/small-business`, off the homepage and header.
- Every old URL still resolves.

## Non-goals

- No change to small-business page copy, the nine demos, or the demo engine.
- No blog, no `/demos` index, no header dropdown (all from the superseded IA spec).
- No form provider integration. No new Calendly event.

## Anti-goals

- No invented testimonials, client names, metrics, or results.
- No scarcity claim that is not true. Capacity is 3 retainers and 1 sprint at a time.
- No hype words. Plain, direct copy in first person.
- No dead form on the live site.

## Decisions

| # | Decision | Source |
|---|---|---|
| 1 | Retire MVP Tech Blueprint. No secondary link. | Brian |
| 2 | Case study does not use the word "client". Wording fits both employee and consultant work. | My call; Brian can change one word |
| 3 | About does not name Brian's employer. | Brian |
| 4 | Scorecard signup block is built but hidden behind `SCORECARD_SIGNUP_ENABLED = false` until a form provider is chosen. | Brian |
| 5 | Founding retainer price ($2,000) applies to the same first 3 clients, for their first 3 months. | Brian |
| 6 | Small-business pages move to `/small-business` with 301s. | Brian |
| 7 | Startup pages use "I". Small-business pages keep "we". | My call |
| 8 | Small-business pages keep their own in-page button ("Book a free automation consult"). The header button is the single startup CTA on every page. The startup label would be wrong for a trades owner. | My call |
| 9 | Copy says "10 years" and "$200K+" (the offer doc uses both "$200K+" and "$250K"). | My call |
| 10 | Founding-client testimonials: an honest "Founding clients" block states the offer and says their words will go there. No empty quote cards. | My call |
| 11 | Design doc and plan are one file. The work is one branch and the steps are short. | My call |

## Approaches considered

1. **Single long homepage only.** Least work. Rejected: outreach needs a URL for the Sprint alone, and each offer needs its own title and description for search.
2. **Homepage plus two offer pages; move small business to `/small-business`.** Chosen. One audience per URL space, clean `/services`, and a page to send per offer.
3. **Keep small-business URLs, only remove them from home and header.** Less work, no redirects. Rejected by Brian: `/services` would mix both audiences.

## Site map

| URL | Content |
|---|---|
| `/` | Startup homepage (sections below) |
| `/services/ai-strategy-sprint` | Sprint detail |
| `/services/fractional-ai-lead` | Retainer detail + AI Build Project |
| `/small-business` | Was `/services/automated-workflows` |
| `/small-business/[slug]` | Nine workflow pages |
| `/small-business/[slug]/demo` | Nine demos (still outside `(site)`, full-bleed) |

Route counts stay at 13 pages and 9 demos.

### Redirects (`netlify.toml`, all 301)

- `/demos/<legacy>` × 9 → `/small-business/<slug>/demo` (repointed; no redirect chains)
- `/services/automated-workflows` → `/small-business`
- `/services/automated-workflows/*` → `/small-business/:splat`
- `/services/ai-integration` → `/services/ai-strategy-sprint`
- `/services/technical-consulting` → `/`

Thirteen rules. Still no SPA catch-all.

### Navigation

- **Header:** brand · Sprint · Fractional AI Lead · About (`/#about`) · [Book a 20-minute AI strategy call]. On narrow screens the button label shortens to "Book a call" with the full label as `aria-label`.
- **Footer:** AI Strategy Sprint · Fractional AI Lead · About · Small business automations · Book a 20-minute AI strategy call. Tagline: "AI strategy for startups, from a staff AI engineer who ships it."

## Homepage sections

Copy is as approved in session on 2026-12-02. Order:

1. **Hero.** Eyebrow "AI strategy for pre-seed to Series B startups". H1 "Get your startup's AI strategy in line, from a staff AI engineer who ships it." Sub "For founders and CTOs who are spending on AI and can't yet say what it's returning." CTA. Capacity line: "Free. I take at most 3 retainer clients and 1 sprint at a time."
2. **Sound familiar?** Four problems: no plan; no time to keep up; a bill with no return attached; flying blind in production.
3. **One path.** Three numbered steps (the order is real): free call; Sprint at $3,000 fixed with inclusions, guarantee, founding price; Fractional AI Lead at $3,000/month with the Sprint credit. Below: AI Build Project (from $8,000, retainer clients, one at a time) and the $500 session. Each of steps 2 and 3 links to its page.
4. **About** (`id="about"`). Photo placeholder (initials block, `TODO` for the real photo), "I'm Brian Flannery", staff AI engineer, 10 years at startups, about 10 hours a week.
5. **Case study.** "An AI agent in a live product in about two weeks." Unfamiliar codebase and data model, context-aware agent, embedded in the live product. No name, no metrics.
6. **Founding clients.** States the founding offer. Placeholder for their words.
7. **Questions founders ask.** Four objections. Also emitted as FAQPage JSON-LD.
8. **Startup AI Scorecard.** Hidden while the flag is false.
9. **Final CTA.**

## Offer pages

**`/services/ai-strategy-sprint`:** who it is for; the six deliverables with the two 60-minute calls; what you have on day 14; price, founding price, guarantee, retainer credit; "what happens after" (retainer); "not ready yet?" ($500 session); case study; CTA.

**`/services/fractional-ai-lead`:** what the retainer includes; price and founding price (first 3 clients, first 3 months); the "works for the CTO" position; capacity (3 clients); AI Build Project for retainer clients (from $8,000, one at a time, one AI feature or the observability setup); the full-time-hire comparison; CTA.

## Data and code

- **`src/data/offers.ts` (new).** Prices, founding prices, founding slots, capacity, deliverable lists. Every page and `llms.txt` reads prices from here, so a price changes in one place.
- **`src/data/services.ts`.** Two services: `ai-strategy-sprint`, `fractional-ai-lead`. `automated-workflows` leaves this list.
- **`src/data/smallBusiness.ts` (new).** Name, path, meta title and description for the small-business index (the values the old service entry held).
- **`src/data/objections.ts` (new).** The four question/answer pairs.
- **`src/data/site.ts`.** `CTA_LABEL`, `OWNER_NAME`, `SCORECARD_SIGNUP_ENABLED`, new `HOME_TITLE` / `HOME_DESCRIPTION`, and a `TODO` on `CALENDLY_URL` for the 20-minute event.
- **`src/data/workflowPaths.ts`.** Prefix becomes `/small-business`.
- **`src/lib/routes.ts`, `seo.ts`, `og.ts`, `llms.ts`.** Read the new data. `seo.ts` gains a Person JSON-LD (Brian as founder of the Organization) and Offer data on the two services. Breadcrumbs use the small-business entry.
- **Components.** New: `BookCallButton`, `home/*` sections (problems, path, about, case study, founding clients, objections, scorecard, final CTA), `AiStrategySprint`, `FractionalAiLead`. Rewritten: `Home`, `Header`, `Footer`. Deleted with their CSS once nothing imports them: `AiIntegration`, `TechnicalConsulting`, `Hero`, `WhoIsFor`, `Problem`, `Solution`, `Offer`, `HowItWorks`, `WhyWorkWithMe`, `CTA`. All new components are server components.
- **Routes.** `git mv` the two `automated-workflows` route trees to `small-business`. Delete the `ai-integration` and `technical-consulting` routes. Add the two offer routes.

## Tests that must change

This rewrite cannot pass without these changes; they are part of the task.

- `src/lib/netlify.test.ts`: the "nine legacy redirects" rule becomes an exact list of the thirteen rules; every non-splat target must be a built page.
- `src/lib/routes.test.ts`, `src/data/data.test.ts`, `src/lib/seo.test.ts`, `og.test.ts`, `llms.test.ts`: new slugs and paths. Assertions keep their strength (unique titles, 70–160 descriptions, 60-character titles).
- `e2e/*.spec.ts`: new paths and CTA label.
- Visual baselines: every page changes because the header and footer change. Regenerate all, after a look at the diff.

## Build order

1. Data: `offers.ts`, `services.ts`, `smallBusiness.ts`, `objections.ts`, `site.ts`, `workflowPaths.ts`. Update unit tests first, then make them pass.
2. Move the small-business routes; update `routes.ts`, `seo.ts`, `og.ts`, `llms.ts`; update `netlify.toml` and its test.
3. Header, Footer, `BookCallButton`.
4. Homepage sections and `Home`.
5. The two offer pages and routes. Delete the retired components and routes.
6. Update `CLAUDE.md` (overview, structure, redirect rule).
7. `npm test` → `npm run lint` → `npm run typecheck` → `npm run build` (SEO gate) → `npm run e2e`; review and regenerate baselines.
8. Commit. Brian pushes. Open the PR. No deploy.

## TODOs left in the code for Brian

- 20-minute Calendly event URL.
- Real photo.
- Scorecard form provider; then set the flag to true.
- Founding-client testimonials as they arrive; lower the founding slot count as slots fill.

## Changes after the site review (2026-12-02)

Source: `Consulting/marketing/site-review-2026-12-02.md` in the vault.

- **Placeholder removed.** "Their words will go here." is gone. The Founding clients section now states how many founding spots are open.
- **One founding package.** Every page words the deal the same way, from `foundingOffer` in `src/data/offers.ts`: the Sprint for $1,500, then Fractional AI Lead at $2,000 a month for the first 3 months, in exchange for a testimonial.
- **Sprint credit made exact.** The credit is the fee the client paid (`sprintCredit`). A founding client who paid $1,500 gets $1,500 off month one.
- **`FOUNDING_SLOTS_OPEN`.** Brian lowers it as founding clients sign. At 0 the founding copy leaves the site.
- **"AI Build Sprint" is now "AI Build Project".** "Sprint" means the 14-day offer only.
- **Redirects.** The review reported the old URLs as 200. They return 301 on the live site; no change was needed.
- **Not done, needs Brian:** the 20-minute Calendly event, the photo and personal profile links, one concrete case-study detail. The small-business page polish is deferred.
