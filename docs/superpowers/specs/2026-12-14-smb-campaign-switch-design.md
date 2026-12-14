# Small business campaign and the campaign switch: design

*14 Dec 2026 · branch `feat/smb-campaign-switch`*
Source: vault `Consulting/marketing/site-smb-campaign-handoff-prompt.md` (the handoff). This doc records how the handoff gets built and the decisions made on top of it. Where this doc is silent, the handoff's wording is the spec, word for word.

## Intent

The site must run two complete campaigns and move between them with one setting. Small business (Texas trades contractors) becomes the active campaign. The startup site stays whole and working, out of the main navigation. A switch takes one edit, a PR and a merge.

## Goals

- `src/data/campaign.ts` exports `activeCampaign: "smb" | "startup"` (now `"smb"`) and one config object per campaign.
- `/` renders the active campaign's home. `/small-business` and `/startups` exist at all times.
- A new small business home, three offer pages (`/lead-leak-check`, `/lead-catch-setup`, `/watch-plan`), new sections in `/terms` and `/privacy`.
- Every URL that exists today still returns 200.
- With `activeCampaign = "startup"`, `/` is today's home with today's header, button and footer.

## Non-goals

- The new small business scorecard (config slot `scorecardPath: null` only).
- New use-case cards, pages or demos. No "lead reply" or "after-hours answering" card.
- Any change to Stripe, Calendly, MailerLite or startup copy.
- Merge or production deploy.

## Anti-goals

- Anything startup-related deleted or changed in wording, buttons or links.
- A job title, an employer, a photo, a personal LinkedIn link, an emoji, an em dash, "10+ years", an invented client, quote or number on any small business page.
- "AI employee", "never miss a call", "24/7".
- A second place that decides the campaign (an env var, a client-side check).

## Approaches

1. **Page families through route groups, one config file (chosen).** Each page belongs to a family: `smb`, `startup`, or `active` (follows the setting). The family decides the header and footer. Server components only. `/startups` keeps its own nav and its strategy-call button while small business is active, which is what "unchanged" needs.
2. **One layout, header picks its nav from the URL in the browser.** Rejected: the header becomes a client component, which the project treats as a design smell, and the first paint can show the wrong nav.
3. **One layout, the whole site follows the active campaign.** Rejected: `/startups` and the service pages would carry the lead-call button and lose their links to the Sprint and the retainer.

## Design

### Campaign config (`src/data/campaign.ts`)

```ts
export type Campaign = "smb" | "startup";
export const activeCampaign: Campaign = "smb";
export const campaigns: Record<Campaign, CampaignConfig>;
```

`CampaignConfig` holds: `homePath` (its permanent route), `nav` (label + href list), `callUrl`, `callLabel`, `callShortLabel`, `footerTagline`, `scorecardPath` (`null` for smb), `homeTitle`, `homeDescription`, `otherCampaignLink` (label + href), `ogHomeTitle`. Startup values are today's values, moved, not retyped by hand where a constant exists (`CALENDLY_URL`, `CTA_LABEL`, `HOME_TITLE`, `HOME_DESCRIPTION` stay in `data/site.ts` and are referenced).

A comment at the top of the file lists exactly what a flip changes: the page at `/`, the header and footer of the pages in the `active` family, the home title and description, the Organization description, the home social card, which home is `noindex`, the sitemap, the order of `llms.txt`.

Helper functions take the campaign as an argument with `activeCampaign` as the default (the pattern of `tierCta`), so unit tests cover both values without editing the file.

### Page families

| Family | Pages | Header, footer, call button |
|---|---|---|
| `smb` | `/small-business`, the nine use-case pages, the three offer pages | always small business |
| `startup` | `/startups`, `/services/*`, `/scorecard`, `/blog`, posts | always startup |
| `active` | `/`, `/terms`, `/privacy`, 404 | the active campaign |

`Header` and `Footer` take a `campaign` prop. The logo links to `/` when the page's campaign is active, otherwise to that campaign's `homePath`. "About" links to the same home plus `#about`. The demos stay outside the site layout, as today.

Small business nav: Lead Leak Check, Setup, Watch Plan, Use cases (`/small-business#use-cases`), About, then the button "Book a free 20-minute call" (short label "Book a call") to the lead-call Calendly event.

Footer: tagline from config; the `otherCampaignLink` as a small text link. In the startup footer this link replaces today's "Small business automations" link (same target, new label "For small businesses"), so there is one link, not two. The startup footer keeps the scorecard link; the small business footer has none. The small business footer lists the three offer pages, Use cases, About, the call, Terms, Privacy.

### Home routes, canonical, noindex, sitemap

| Route | smb active | startup active |
|---|---|---|
| `/` | small business home, self-canonical, indexed | startup home, self-canonical, indexed |
| `/small-business` | same page, canonical `/`, not in sitemap | self-canonical, `noindex`, not in sitemap |
| `/startups` | self-canonical, `noindex`, not in sitemap | same page as `/`, canonical `/`, not in sitemap |

All other pages stay indexed and in the sitemap under both values (the startup service pages and `/scorecard` stay live per the handoff). The three offer pages are always in the sitemap.

`lib/routes.ts` gains the new routes and a `sitemapRoutes()` that leaves out the two rows above. The SEO gate gets one exception, driven by the same data: a page whose canonical is another built page, or that is `noindex`, is excused from the unique-title, unique-description and in-sitemap checks. All other checks still apply to it.

### Offers data

- `src/data/offers.ts` stays the startup source of truth, untouched except a header comment. `leadPlusAvailable` stays there.
- New `src/data/smbOffers.ts`: the three offers (name, price, line, bullets, note, Stripe URL, labels), the Team AI Session line, and the two flags `setupBuyEnabled = false` and `watchPlanBuyEnabled = false`. A function `smbCta(offer, enabled)` returns pay or call, tested for both states. All copy is the handoff's.

### Small business home (`components/smb/SmbHome.tsx`)

Sections in the handoff's order, built from the startup design system (`PageHero`, the hero card, dark ink bands alternating with light sections, the offer-card style, `FinalCta`) with small business content. New components live in `components/smb/` with one `smb.css` for anything `startup.css` does not cover. Startup components are reused only where they take all their text as props; a component with startup wording inside it (`About`, `Problems`, `OfferPath`, `Objections`, the fact strip) is not reused, a small business version is written beside it.

1. Hero with the Lead Leak Check card. Secondary button anchors to `#offers`. No fact strip, no scorecard link.
2. "Sound familiar?" four cards.
3. How it works, three steps.
4. Offers, `id="offers"`, three cards with the flag logic, then the Team AI Session line.
5. What we won't do.
6. Use cases, `id="use-cases"`: the existing nine-card grid, extracted from `AutomatedWorkflows.tsx` into its own component, each card linking to its page.
7. About, `id="about"`, first person, the handoff's paragraph, logo mark, profile links (company LinkedIn, X, YouTube). Under it "Engineering proof": the one line and a link to the case study.
8. FAQ: "Is this just ChatGPT with extra steps?" (em dash removed) plus the six new questions. Emitted as FAQPage JSON-LD.
9. Final CTA band.

The sections of the old `/small-business` page that the handoff does not list (trust strip, "Where it fits", the proof band, the old How it works, Why work with me) are removed from the page. `AwHowItWorks`, `AwWhyWorkWithMe` and `AwFinalCta` stay in the repo only if a use-case page still uses them.

**The case study has no page today.** It is a section of the startup home. The "Engineering proof" link goes to `/startups#case-study` (an `id` is added to the section if it has none). Flagged in the final report.

### Offer pages

One template, `components/smb/OfferPage.tsx`, three routes. Each: hero (name, price, line, the button), what you get (the bullets, each with one plain sentence of expansion that restates the handoff and adds no new claim), the note, "What happens after you pay", the other two offers as a short path, FAQ subset, final CTA. Service JSON-LD with an Offer (monthly unit for the Watch Plan).

"What happens after you pay": Lead Leak Check uses the handoff's line. For Setup and Watch Plan the text comes from the vault agreement `contracts/lead-catch-setup-and-watch-plan-agreement.md` and `offers-and-pricing.md`; nothing is added that those documents do not say. With a flag off, the section is titled "How to start" and describes the call.

### Use cases

- Order: missed-call text-back, review generation, win-back, invoice reminders, new-customer onboarding, weekly owner reports, tool sync, automated quoting, job dispatch.
- Card lines: quoting "Drafts the quote, you approve it"; reviews "Asks every customer how the job went".
- Voice pass on the nine pages and their demos: no em dash, "10+ years" becomes "10 years". Sentences are rewritten with commas or full stops, not find-and-replace.
- The use-case pages' call button becomes "Book a free 20-minute call" on the lead-call event.
- Breadcrumb JSON-LD keeps `/small-business` as the parent.

### Reviews: no gating (Brian, 14 Dec 2026)

Every customer who replies gets the Google review link. An unhappy reply also sends the owner an alert. Nobody is steered away from a public review.

- Demo (`src/demos/reviewGeneration/`): the routing step says every reply gets the link; the "caught" step becomes "the owner hears the same day": the unhappy customer still receives the link, and the alert goes out too. Remove "She was NOT asked for a public review", "Kept off Google", "only genuinely delighted clients get pushed". The results line drops "5-star" and "instead of becoming public 1-stars": the made-up figures stay, described as new reviews and same-day owner alerts.
- Page copy in `workflows.ts`, the showcase snippet, `metaDescription` and `demoDescription` (70 to 160 characters) say the same thing. The FAQ answer about Google's rule is rewritten to match: everyone is asked, everyone gets the link.

### Metadata, JSON-LD, social cards, llms.txt

- Home title and description from the active config. The small business title is absolute: "Catch the calls and leads you miss · Paradigm Shift".
- Organization description in the root layout follows the active campaign. The Person JSON-LD stays on both homes.
- OG cards: the home card follows the active campaign; new cards for `/startups` and the three offer pages; `/small-business` keeps a card.
- `llms.txt`: both campaigns always listed, the active one first, small business prices from `smbOffers.ts`.

### Terms and Privacy

The handoff's text, checked against the two vault agreements before it goes in. Any difference between the handoff and an agreement is reported, not resolved silently. `TERMS_LAST_UPDATED` and `PRIVACY_LAST_UPDATED` become "December 14, 2026". Both pages stay drafts pending lawyer review.

### Tests

- Unit: campaign config for both values (nav, call URL, noindex and canonical rules, sitemap), `smbCta` for both flag states, the SEO gate exception, llms.txt, OG card list, routes.
- e2e: tests that pin today's home move to `/startups` (approved). New specs: the small business home and offer pages (sections, buttons, Stripe and Calendly targets, flag-off labels), the forbidden-word search from the handoff's check list, header and footer per family, 375px no sideways scroll, head tags for the three home routes.
- Visual baselines: new ones for the new pages and the changed ones, after looking at the diffs.
- The startup flip: set `"startup"`, build, compare `/` against the current baseline of `/` from `main`, then set `"smb"` again. Expected difference: the one footer link label.
- Every demo clicked through locally with Playwright, and again on the deploy preview.

## Decisions on record

Brian, 14 Dec 2026: nine cards, no new ones, the order and two card lines above; reviews demo without gating; startup look for the new pages; headers by page family; the canonical and noindex table; existing home tests move to `/startups`; use-case call button to the lead call; legal dates of today; Brian pushes, the PR is opened after.

My calls, open to correction:

- One footer link, relabelled, in the startup footer (not two links to the same page).
- The blog belongs to the startup family.
- Startup service pages and `/scorecard` stay in the sitemap while small business is active.
- The flags live in `smbOffers.ts` beside the Stripe links.
- Sample customer messages inside demos keep their content; only our own copy gets the voice pass.
- Demo sample messages that contain an emoji lose it (the no-emoji rule covers every page).

## Left to the builder

File names inside `components/smb/`, CSS details, the exact route-group layout (read `node_modules/next/dist/docs/` first), the wording of the one-sentence expansions on offer pages within the limits above.
