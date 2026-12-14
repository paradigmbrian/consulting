# Small Business Campaign and Campaign Switch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One setting in `src/data/campaign.ts` decides which of two complete campaigns (small business, startup) owns `/`, with small business active, a new small business home, three offer pages and the legal additions.

**Architecture:** A campaign config file plus page families built with nested route groups under `src/app/(site)/`. `Header`, `Footer` and `BookCallButton` take a `campaign` prop; each family's layout passes it. Canonical, noindex and sitemap rules derive from one function, `homeRouteSeo()`, which the pages, the sitemap and the SEO gate all read.

**Tech Stack:** Next.js 16 App Router static export, React 19, TypeScript, vanilla CSS, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-14-smb-campaign-switch-design.md`. All page copy is in the handoff: vault `Consulting/marketing/site-smb-campaign-handoff-prompt.md` (same file at `/Users/brian/Downloads/site-smb-campaign-handoff-prompt.md`). Copy the handoff's wording exactly; this plan does not repeat it.

## Global Constraints

- Before the first edit that touches a Next.js API (route groups, layouts, metadata `robots`, `alternates`), read the matching guide in `node_modules/next/dist/docs/01-app/`. Look up other dependencies in Context7 before using an API not already used in the file.
- Nothing startup-related is deleted or reworded. `/startups` has today's home copy, buttons and Stripe links.
- Small business pages (home, three offer pages, nine use-case pages, their demos): no em dash, no emoji, "10 years" never "10+ years", no "founder", "CTO", "board", "startup", "Series", "staff" on the home and offer pages, no "AI employee", "never miss a call", "24/7". Company voice ("we"), "I" only in About.
- No job title, no employer, no photo, no personal LinkedIn link. Social links come from `PROFILE_LINKS` only.
- No invented client, testimonial or number. Legal text only from the handoff and the vault agreements in `Consulting/contracts/`.
- Server components only. No new `"use client"` file.
- Every new route: `pageMetadata()`, an entry in `lib/routes.ts`, an OG card, a 70 to 160 character unique description, exactly one `<h1>`.
- URLs have no trailing slash. No redirect is added or changed.
- Git: commit on `feat/smb-campaign-switch` only, check the branch before each commit, no AI attribution line, never push.
- Stripe: Check `https://buy.stripe.com/28EcN46bRb0615365zbsc09`, Setup `https://buy.stripe.com/fZueVcdEj8RY9Bz3Xrbsc0a`, Watch Plan `https://buy.stripe.com/8x26oG7fV3xE7tr65zbsc0b`. Lead call: `https://calendly.com/brian-paradigmshiftdev/free-20-minute-lead-call`.
- Tests never submit the Tally form and never load a Stripe or Calendly page; they assert `href` values.

## Review Focus

1. A flag turned on (`setupBuyEnabled` or `watchPlanBuyEnabled` = `true`): the card and the offer page must show the Stripe button with the priced label, same tab, and the "What happens after you pay" title. Test in Task 4 (`smbCta`) and Task 6 (component rendered with the flag argument).
2. `activeCampaign = "startup"`: `/startups` must be canonical to `/`, `/small-business` must be `noindex`, both out of the sitemap, and the `active` family must show the startup header. Test in Task 2 (`homeRouteSeo("startup")`, `sitemapRoutes("startup")`) and the manual flip in Task 12.
3. A visitor on an offer page while small business is inactive: logo and "About" must go to `/small-business`, not `/`. Test in Task 1 (`campaignHome("smb", "startup")`).
4. The small business header at 375px has five links and a button: no sideways scroll, button still reachable. Test in Task 12 (375px spec on every small business route).
5. Client-side navigation between families (footer "For startups" from `/`): the header must change to the startup nav without a full reload error. Test in Task 12 (navigation spec).

---

## File Structure

```
src/data/campaign.ts            NEW  the switch + per-campaign config + helpers
src/data/smbOffers.ts           NEW  three offers, Team AI Session line, two buy flags, smbCta()
src/data/smbHome.ts             NEW  home copy: hero, pains, steps, won't-do list, about, FAQ
src/data/smallBusiness.ts       MOD  meta for /small-business from campaign config; use-case order helper
src/data/workflows.ts           MOD  order, two card lines, voice pass, reviews copy
src/data/faq.ts                 MOD  becomes the one kept question (em dash removed); used by smbHome FAQ
src/lib/routes.ts               MOD  new routes, sitemapRoutes()
src/lib/seo.ts                  MOD  pageMetadata() gains canonical + noindex options; smbOfferJsonLd()
src/lib/og.ts, llms.ts          MOD  campaign-aware
scripts/verify-seo/checks.ts    MOD  alternate-canonical / noindex exception
src/app/(site)/layout.tsx       MOD  renders children only
src/app/(site)/(active)/        NEW  layout (active campaign) + page.tsx ("/"), terms/, privacy/
src/app/(site)/(smb)/           NEW  layout + small-business/, lead-leak-check/, lead-catch-setup/, watch-plan/
src/app/(site)/(startup)/       NEW  layout + startups/, services/, scorecard/, blog/
src/components/Header.tsx, Footer.tsx, BookCallButton.tsx   MOD  `campaign` prop
src/components/smb/             NEW  SmbHome, SmbHero, SmbPains, SmbSteps, SmbOffers, SmbOfferCard,
                                     SmbWontDo, UseCaseGrid, SmbAbout, SmbFaq, OfferPage, smb.css
src/components/AutomatedWorkflows.tsx (+css)   DELETE after SmbHome replaces it (its grid moves to UseCaseGrid)
src/components/Terms.tsx, Privacy.tsx, data/terms.ts, data/privacy.ts   MOD
src/demos/**, src/showcases/**  MOD  voice pass; reviewGeneration no gating
e2e/*.spec.ts                   MOD/NEW  see Task 12
CLAUDE.md                       MOD  Task 12
```

---

### Task 1: Campaign config

**Files:**
- Create: `src/data/campaign.ts`, `src/data/campaign.test.ts`
- Modify: `src/data/site.ts` (add `LEAD_CALL_URL`, `SMB_CTA_LABEL = "Book a free 20-minute call"`; nothing removed)

**Interfaces:**
- Produces:
  ```ts
  export type Campaign = "smb" | "startup";
  export const activeCampaign: Campaign;            // "smb"
  export interface NavItem { label: string; href: string }
  export interface CampaignConfig {
    key: Campaign; homePath: string;                // "/small-business" | "/startups"
    nav: NavItem[];                                 // hrefs with "#about" etc. are built by navFor()
    callUrl: string; callLabel: string; callShortLabel: string;
    footerTagline: string; scorecardPath: string | null;
    homeTitle: string; homeDescription: string; ogHomeTitle: string;
    otherCampaignLink: NavItem;
  }
  export const campaigns: Record<Campaign, CampaignConfig>;
  export const otherCampaign = (c: Campaign): Campaign;
  /** "/" when `c` is the active campaign, else its homePath. */
  export const campaignHome = (c: Campaign, active?: Campaign): string;
  /** The header links of campaign `c`, with About and Use cases resolved against campaignHome. */
  export const navFor = (c: Campaign, active?: Campaign): NavItem[];
  ```
- Values: every smb value is the handoff's section 1 table. Startup: nav = the two `publishedServices` labels and paths, then About; call = `CALENDLY_URL` / `CTA_LABEL` / "Book a call"; tagline "AI strategy for startups, from an engineer who ships it."; `scorecardPath = SCORECARD_PATH`; title and description = `HOME_TITLE` / `HOME_DESCRIPTION`; `otherCampaignLink = { label: "For small businesses", href: "/small-business" }`. Smb `otherCampaignLink = { label: "For startups", href: "/startups" }`; `ogHomeTitle` "Catch the calls and leads you miss while you're on a job".
- The file's top comment lists what a flip changes (design doc, "Campaign config").

- [ ] **Step 1: Write failing tests** in `campaign.test.ts`:
  - `activeCampaign` is `"smb"`.
  - `navFor("smb", "smb")` labels equal `["Lead Leak Check", "Setup", "Watch Plan", "Use cases", "About"]`, hrefs `["/lead-leak-check", "/lead-catch-setup", "/watch-plan", "/small-business#use-cases", "/#about"]`.
  - `navFor("smb", "startup")` About href is `/small-business#about`.
  - `navFor("startup", "startup")` About href is `/#about`; `navFor("startup", "smb")` About href is `/startups#about`.
  - `campaignHome("smb", "startup")` is `/small-business`; `campaignHome("smb", "smb")` is `/`.
  - `campaigns.smb.callUrl` ends with `/free-20-minute-lead-call`; `campaigns.startup.callUrl` ends with `/ai-strategy-call-20-min`.
  - `campaigns.smb.scorecardPath` is `null`.
  - `campaigns.smb.homeDescription.length` is between 70 and 160.
  - No config string in `campaigns.smb` contains "—" or "10+".
- [ ] **Step 2:** `npx vitest run src/data/campaign.test.ts` fails (module missing).
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Test passes; `npm run typecheck` passes.
- [ ] **Step 5:** Commit `feat(campaign): campaign config and the active-campaign switch`.

### Task 2: Routes, canonical and noindex rules, SEO gate exception

**Files:**
- Modify: `src/lib/routes.ts`, `src/lib/routes.test.ts`, `src/lib/seo.ts`, `src/lib/seo.test.ts`, `src/app/sitemap.ts`, `scripts/verify-seo/checks.ts`, `scripts/verify-seo/checks.test.ts`, `scripts/verify-seo/run.ts`
- Create: `src/data/smbOffers.ts` with only the three path constants for now (`LEAD_LEAK_CHECK_PATH = "/lead-leak-check"`, `LEAD_CATCH_SETUP_PATH = "/lead-catch-setup"`, `WATCH_PLAN_PATH = "/watch-plan"`); Task 4 fills the rest.

**Interfaces:**
- Consumes: Task 1.
- Produces:
  ```ts
  // lib/seo.ts
  export interface HomeRouteSeo { canonical: string; noindex: boolean; inSitemap: boolean }
  /** The rule table of the design doc for "/", "/small-business", "/startups". */
  export const homeRouteSeo = (path: string, active?: Campaign): HomeRouteSeo;
  // PageMeta gains: canonicalPath?: string; noindex?: boolean
  // lib/routes.ts
  export const STARTUPS_PATH = "/startups";
  export const pageRoutes = (): string[];      // adds /startups and the three offer paths
  export const sitemapRoutes = (active?: Campaign): string[]; // allRoutes minus homes with inSitemap false
  ```
  `pageMetadata` with `noindex: true` emits `robots: { index: false, follow: true }`.
- Gate: `VerifyInput` gains nothing new. Inside `verify`, a page is "secondary" when its `<meta name="robots">` contains `noindex`, or its canonical is the URL of another page in `pages`. A secondary page skips: the canonical-equals-self check, the title and description uniqueness maps, and the "not in sitemap.xml" check. A secondary page that IS in the sitemap is a problem: `"<path>: secondary page listed in sitemap.xml"`. A canonical that points at a URL not in `pages` and not in `canonicalOverrides` is still a problem.

- [ ] **Step 1: Failing tests.**
  - `routes.test.ts`: `pageRoutes()` length `21 + publishedPosts().length` and contains `/startups`, `/lead-leak-check`, `/lead-catch-setup`, `/watch-plan`; `allRoutes()` length `30 + …`; `sitemapRoutes("smb")` contains `/` and none of `/small-business`, `/startups`, and contains `/small-business/missed-call-text-back`, `/services/ai-strategy-sprint`, `/scorecard`; `sitemapRoutes("startup")` likewise contains none of the two home routes.
  - `seo.test.ts`: the six cells of the design table through `homeRouteSeo(path, active)`; `pageMetadata({ …, canonicalPath: "/", path: "/small-business" }).alternates.canonical` is `/`; `noindex: true` gives `robots.index === false`.
  - `checks.test.ts`: (a) two pages with the same title, the second canonical to the first: no problem; (b) a noindex page missing from the sitemap: no problem; (c) a noindex page in the sitemap: one problem; (d) canonical to an unbuilt URL: one problem; (e) the existing duplicate-title case still fails for two primary pages.
- [ ] **Step 2:** Run the three test files; they fail.
- [ ] **Step 3:** Implement. `sitemap.ts` uses `sitemapRoutes()`.
- [ ] **Step 4:** `npm test` passes.
- [ ] **Step 5:** Commit `feat(seo): home route canonical and noindex rules, sitemap and gate exception`.

### Task 3: Page families, campaign-aware header and footer, `/startups`

**Files:**
- Modify: `src/components/Header.tsx`, `Footer.tsx`, `Footer.css`, `BookCallButton.tsx`, `src/app/(site)/layout.tsx`, `src/app/not-found.tsx`, `src/app/layout.tsx`, `src/lib/seo.ts` (`organizationJsonLd` description = active campaign's `homeDescription`)
- Move (git mv): `(site)/page.tsx`, `terms/`, `privacy/` → `(site)/(active)/`; `small-business/` → `(site)/(smb)/`; `services/`, `scorecard/`, `blog/` → `(site)/(startup)/`
- Create: `(site)/(active)/layout.tsx`, `(site)/(smb)/layout.tsx`, `(site)/(startup)/layout.tsx`, `(site)/(startup)/startups/page.tsx`
- Modify: startup components that render `BookCallButton` or read `CALENDLY_URL` need no change (the default campaign prop is `"startup"`).

**Interfaces:**
- Consumes: Tasks 1, 2.
- Produces:
  - `Header({ campaign }: { campaign: Campaign })`, `Footer({ campaign })`. Logo href `campaignHome(campaign)`. Nav from `navFor(campaign)`. The startup header keeps the Blog link rule. Button from `campaigns[campaign]`.
  - `BookCallButton` gains `campaign?: Campaign` (default `"startup"`): the URL and default label come from `campaigns[campaign]`.
  - Footer links, startup: today's list with the small-business link replaced by `otherCampaignLink` in a new class `footer-other` (smaller, muted). Smb: three offer pages (labels = offer names), Use cases, About, the call, `otherCampaignLink`, Terms, Privacy; no scorecard link.
  - Each family layout: `<Header campaign={…}/><main>{children}</main><Footer campaign={…}/>`; `(active)` passes `activeCampaign`. `not-found.tsx` passes `activeCampaign`.
  - `(active)/page.tsx`: `activeCampaign === "smb"` renders the small business page body, else `<Home />`, each with its JSON-LD; `generateMetadata`-free: `metadata` built from `campaigns[activeCampaign]` with `absoluteTitle: true`. Until Task 5 the small business body is the existing `<AutomatedWorkflows />`.
  - `(startup)/startups/page.tsx`: `<Home />` + Person and FAQ JSON-LD, metadata from `campaigns.startup` + `homeRouteSeo("/startups")`. `(smb)/small-business/page.tsx`: metadata from `campaigns.smb` + `homeRouteSeo("/small-business")`.
  - Startup `Home` and its sections: any hard-coded `/#about`, `/#path` or `/#case-study` link becomes `${campaignHome("startup")}#…` so it works at `/startups`. Find them with `grep -rn '"/#' src`.

- [ ] **Step 1:** Read `node_modules/next/dist/docs/01-app/` on route groups and nested layouts (search `grep -rl "Route Groups" node_modules/next/dist/docs/01-app | head`). Confirm nested groups under one root layout are supported in this version and that two groups may not resolve to the same URL.
- [ ] **Step 2: Failing unit test** `src/components/chrome.test.tsx` is NOT added (the project has no component unit tests). Instead extend `campaign.test.ts`: `footerLinksFor("smb")` and `footerLinksFor("startup")` (new pure function in `campaign.ts` returning `NavItem[]` without the call, legal and other-campaign links) return the lists above; startup list contains the scorecard label, smb list does not.
- [ ] **Step 3:** Run; fails. Implement the function, then the components, the moves and the layouts.
- [ ] **Step 4:** `npm test`, `npm run lint`, `npm run typecheck`, `npm run build` pass (the gate must pass with `/small-business` and `/startups` as secondary pages).
- [ ] **Step 5:** Check in the built output: `grep -c 'free-20-minute-lead-call' out/index.html` > 0; `grep -c 'ai-strategy-call-20-min' out/startups.html` > 0 and `grep -c 'free-20-minute-lead-call' out/startups.html` = 0; `grep -o '<link rel="canonical"[^>]*>' out/small-business.html` shows `https://paradigmshiftdev.io`; `out/startups.html` contains `noindex`.
- [ ] **Step 6:** Commit `feat(site): page families, campaign-aware header and footer, /startups`.

### Task 4: Small business offers data

**Files:**
- Modify: `src/data/smbOffers.ts`; Create: `src/data/smbOffers.test.ts`
- Modify: `src/data/offers.ts` header comment only ("the STARTUP offer ladder; small business offers are in smbOffers.ts").

**Interfaces:**
- Produces:
  ```ts
  export const setupBuyEnabled: boolean = false;
  export const watchPlanBuyEnabled: boolean = false;
  export interface SmbOffer {
    key: "check" | "setup" | "watch"; path: string;
    name: string; navLabel: string;          // "Lead Leak Check" | "Setup" | "Watch Plan"
    price: number; priceUnit: string;        // "" | "fixed" | "/month"
    line: string; bullets: string[]; note: string;
    checkoutUrl: string; payLabel: string;   // "Start the Check ($495)" …
    callLabel: string | null;                // null for check; "Book a call to start"; "Ask about the Watch Plan"
    afterPay: string[];                      // "What happens after you pay" paragraphs (Task 6 fills)
    metaDescription: string;                 // 70–160 chars, unique
  }
  export const leakCheck: SmbOffer; export const catchSetup: SmbOffer; export const watchPlan: SmbOffer;
  export const smbOffers: SmbOffer[];        // in that order
  export interface SmbCta { kind: "pay" | "call"; label: string; href: string }
  export const smbCta = (offer: SmbOffer, enabled?: boolean): SmbCta;  // default: the offer's own flag; check is always pay
  export const teamSessionLine: string;      // the handoff's line, verbatim
  ```

- [ ] **Step 1: Failing tests:** prices 495, 1500, 297; the three Stripe URLs; `smbCta(catchSetup)` is `{ kind: "call", label: "Book a call to start", href: LEAD_CALL_URL }`; `smbCta(catchSetup, true)` is pay with label `"Start the Setup ($1,500)"`; `smbCta(watchPlan)` call `"Ask about the Watch Plan"`; `smbCta(watchPlan, true)` pay `"Start the Watch Plan ($297/mo)"`; `smbCta(leakCheck)` pay `"Start the Check ($495)"`; bullets counts 5, 6, 6; every `metaDescription` 70 to 160 chars and distinct; no string in any offer matches `/—|10\+|24\/7|never miss a call|AI employee/`.
- [ ] **Step 2:** Fails. **Step 3:** Implement with the handoff's copy. **Step 4:** Passes.
- [ ] **Step 5:** Commit `feat(smb): offers data, buy flags and the offer button rule`.

### Task 5: Small business home

**Files:**
- Create: `src/data/smbHome.ts`, `src/components/smb/{SmbHome,SmbHero,SmbPains,SmbSteps,SmbOffers,SmbOfferCard,SmbWontDo,UseCaseGrid,SmbAbout,SmbFaq}.tsx`, `src/components/smb/smb.css`
- Modify: `(active)/page.tsx`, `(smb)/small-business/page.tsx`, `src/data/faq.ts`, `src/lib/seo.ts` (`smallBusinessJsonLd` stays, description from `campaigns.smb.homeDescription`)
- Delete: `src/components/AutomatedWorkflows.tsx`, `AutomatedWorkflows.css` (move the grid's CSS rules to `smb.css` or keep the file if `WorkflowPage` imports it: check with grep first), and `AwHowItWorks`, `AwWhyWorkWithMe`, `AwFinalCta` only if grep shows no other importer.

**Interfaces:**
- Consumes: Tasks 1, 4; `HeroCard`-like markup classes from `startup.css` (`su-hero`, `su-band`, `su-icon-card`, `su-step-card`, `su-checklist`, `su-faq`, `su-cta`), `IconCard`, `PayButton`, `BookCallButton campaign="smb"`, `Highlight`, `CASE_STUDY_ID`.
- Produces: `SmbHome` (default export, no props); `SmbOfferCard({ offer, heading?: "h2" | "h3", enabled?: boolean })` renders name, price, line, bullets, note and the `smbCta` button (PayButton or BookCallButton with the label); `UseCaseGrid` (no props); `smbFaq: { q: string; a: string }[]` in `smbHome.ts` (kept question first, then the handoff's six, answers verbatim).
- Decisions:
  - `PageHero` hard-codes `BookCallButton` with the startup default, so `SmbHero` is its own component with the same classes: primary `BookCallButton campaign="smb" size="large" tone="amber"`, secondary link `#offers` "See the $495 Lead Leak Check", aside card with the handoff's text and `PayButton tone="amber"`.
  - Section ids: `offers`, `use-cases`, `about`. Band order: hero dark, pains light-alt, steps light, offers light-alt, won't-do dark band, use cases light, about light-alt, FAQ light, final CTA dark. No two dark bands touch.
  - "How it works" step titles "Count it", "Catch it", "Watch it", each with the offer name and its `line`, linking to the offer page.
  - About: heading "Who you'll work with", the handoff's paragraph, logo mark (`HiLightBulb`, `aria-label` = site short name), `PROFILE_LINKS`. "Engineering proof" sub-block: the handoff's line, link "Read the case study" → `${campaignHome("startup")}#case-study`.
  - Final CTA: the startup `FinalCta` hard-codes the startup button; write the band inline in `SmbHome` with the same classes: title "Find out how many leads you're missing.", `BookCallButton campaign="smb"`.
  - Page JSON-LD on both `/` (smb active) and `/small-business`: Person, Service (`smallBusinessJsonLd`), FAQPage (`smbFaq`).

- [ ] **Step 1: Failing unit test** in `src/data/smbHome.test.ts`: `smbFaq` has 7 items; pains has 4; steps 3; the won't-do list has 4; every string in the module passes the forbidden pattern `/—|10\+|founder|CTO|\bboard\b|startup|Series|staff|24\/7|never miss a call|AI employee/i` EXCEPT the About paragraph, which may contain "startups" (the handoff's own wording: "building software at startups"). Record that one exception in the test with a comment.
- [ ] **Step 2:** Fails. **Step 3:** Implement data, components, pages.
- [ ] **Step 4:** `npm test`, lint, typecheck, build pass. In `out/index.html`: one `<h1>` "Catch the calls and leads you miss while you're on a job"; hrefs include the Check Stripe URL twice (hero card, offer card) and no Setup or Watch Plan Stripe URL.
- [ ] **Step 5:** Start `npm run preview`, look at `/` at 1280px and 375px in a browser (Playwright screenshot to the scratchpad), fix layout faults.
- [ ] **Step 6:** Commit `feat(smb): small business home`.

Note for the final report: the About paragraph contains "startups" (handoff text), which the handoff's own search list ("startup") will match. Report it; do not reword.

### Task 6: Offer pages

**Files:**
- Create: `src/components/smb/OfferPage.tsx`, `(site)/(smb)/lead-leak-check/page.tsx`, `lead-catch-setup/page.tsx`, `watch-plan/page.tsx`
- Modify: `src/data/smbOffers.ts` (`afterPay`), `src/lib/seo.ts` (`smbOfferJsonLd(offer)`: Service + Offer, `UnitPriceSpecification` `MON` for the Watch Plan), `smb.css`

**Interfaces:**
- Consumes: Task 4, `SmbOfferCard`, `smbFaq`.
- Produces: `OfferPage({ offer, enabled?: boolean })`.
- Content: h1 = offer name; hero line = `offer.line`; price; the `smbCta` button; "What you get" = bullets; the note; section titled "What happens after you pay" when the CTA is pay, "How to start" when it is call; "The other steps" = the two other `SmbOfferCard`s (`heading="h3"`); FAQ = the subset of `smbFaq` (Check: "What if it gets something wrong?", "You're not local…", "Is my data safe?"; Setup: "Will my customers know it's AI?", "What if it gets something wrong?", "Do I have to switch software?", "What does it cost each month?"; Watch Plan: "What does it cost each month?", "What if it gets something wrong?", "Is my data safe?"), no FAQPage JSON-LD on offer pages; final CTA band.
- `afterPay`: Check = ["After you pay, you'll pick a time for a 30-minute kickoff."] plus sentences that restate the offer card (two weeks, one-page report, video walkthrough). Setup and Watch Plan: read `Consulting/contracts/lead-catch-setup-and-watch-plan-agreement.md` and `Consulting/marketing/offers-and-pricing.md` first; write only what they state (signed agreement before work starts, software billed to the client, 30 days, month-to-month). If a needed fact is not in those documents, leave the sentence out and list it in the final report.

- [ ] **Step 1: Failing tests:** `seo.test.ts`: `smbOfferJsonLd(watchPlan).offers.priceSpecification.unitCode === "MON"`, `smbOfferJsonLd(leakCheck).offers.price === 495`. `smbOffers.test.ts`: `leakCheck.afterPay[0]` equals the handoff's sentence; every `afterPay` string passes the forbidden pattern.
- [ ] **Step 2:** Fails. **Step 3:** Implement. **Step 4:** tests, lint, typecheck, build pass; each `out/<slug>.html` has one `<h1>` and a self-canonical.
- [ ] **Step 5:** Commit `feat(smb): Lead Leak Check, Lead Catch Setup and Watch Plan pages`.

### Task 7: Use cases: order, card lines, voice pass, call button

**Files:**
- Modify: `src/data/workflows.ts`, `src/data/data.test.ts`, `src/components/workflows/*.tsx`, `src/lib/llms.ts` if it prints card lines
- Possibly modify: `src/data/site.ts` consumers inside `components/workflows/` (the call link)

**Interfaces:**
- Produces: `workflows` array order: `missed-call-text-back`, `review-generation`, `win-back-campaigns`, `invoice-reminders`, `new-customer-onboarding`, `weekly-owner-reports`, `tool-sync`, `automated-quoting`, `job-dispatch`. `cardSummary` of quoting = "Drafts the quote, you approve it"; of reviews = "Asks every customer how the job went".
- Every call link in `components/workflows/` uses `campaigns.smb.callUrl` and the label "Book a free 20-minute call".

- [ ] **Step 1: Failing tests** in `data.test.ts`: the slug order above; the two card lines; `JSON.stringify(workflows)` (icons excluded by a replacer) contains no "—", no "10+", no emoji (`/\p{Extended_Pictographic}/u`); every published `metaDescription` and `demoDescription` still 70 to 160 chars.
- [ ] **Step 2:** Fails (111 em dashes today).
- [ ] **Step 3:** Rewrite each sentence that has an em dash using a comma, a colon or two sentences. Read each sentence; do not run a blind replace. Leave the reviews entry's meaning for Task 8, but remove its em dashes here.
- [ ] **Step 4:** `npm test` passes; `grep -rn '—\|10+' src/components/workflows src/data/faq.ts` prints nothing.
- [ ] **Step 5:** Commit `feat(smb): use-case order, card lines and voice pass`.

### Task 8: Reviews without gating

**Files:**
- Modify: `src/demos/reviewGeneration/{script.ts,types.ts,ReviewGenerationDemo.tsx}`, `steps/{RouteStep,CaughtStep,GoogleStep,ResultsStep,AppointmentStep}.tsx`, `src/showcases/reviewGeneration.tsx`, the `review-generation` entry in `src/data/workflows.ts`
- Test: `src/demos/reviewGeneration/script.test.ts` (new)

**Rule (Brian, 14 Dec 2026):** every customer who replies gets the Google review link. An unhappy reply also alerts the owner. Nobody is steered away from a public review.

- Demo changes: `routing.happy.decision` "Reply received. Send the Google review link." ; `routing.unhappy.decision` "Reply received. Send the Google review link, and alert the owner today."; `destination` for unhappy "Google review link + owner alert". `privateCatch.alertLines`: replace "She was NOT asked for a public review" with "She got the same review link as everyone". `aiReasoning.route.lines`: remove the "only genuinely delighted clients" rule; say every reply gets the link and a negative tone adds an owner alert. `results.takeaway`: "27 new reviews in a month, and the owner heard from 5 unhappy clients the same day." Rename the field `intercepted` to `ownerAlerts` (types, script, ResultsStep). Step headings: CaughtStep title "The owner hears the same day" (no "Kept off Google", no "handled privately"). Demo lede: "A click-through of how every client gets asked for a review, and how the owner hears about an unhappy one the same day."
- Page copy: rewrite the hero subhead, `metaDescription`, `demoDescription`, the two feature rows ("Happy customers get a shortcut…", "Unhappy customers get you…"), the two FAQ answers on Google's rule and on "blasting a link", and the how-it-works step so they state the rule above. Keep each description 70 to 160 chars. Keep the sourced `stats` untouched.

- [ ] **Step 1: Failing test** `script.test.ts`: `routing.happy.destination` and `routing.unhappy.destination` both contain "Google review"; `JSON.stringify` of every export matches none of `/NOT asked|Kept off Google|don't ask for a public review|only genuinely delighted|1-star|5-star/i`; `results.ownerAlerts === 5`. And in `data.test.ts`: the `review-generation` entry serialised matches none of `/doesn't get handed a review link|unhappy ones to you while|routes the unhappy/i` and contains "every customer".
- [ ] **Step 2:** Fails. **Step 3:** Implement. **Step 4:** `npm test`, typecheck pass.
- [ ] **Step 5:** `npm run preview`, click through `/small-business/review-generation/demo` to the last step; read each screen against the rule.
- [ ] **Step 6:** Commit `feat(reviews): every customer gets the review link, unhappy replies also alert the owner`.

### Task 9: Demo and showcase voice pass

**Files:**
- Modify: files under `src/demos/` (not `commercialCleaning/`, which has no route) and `src/showcases/` that contain "—", "10+" or an emoji.
- Test: `src/demos/voice.test.ts` (new)

- [ ] **Step 1: Failing test:** read every `.ts`/`.tsx` file under `src/demos` (excluding `commercialCleaning`) and `src/showcases` with `node:fs`; strip comments (`//…` and `/*…*/`); expect no "—", no "10+", no `\p{Extended_Pictographic}`. On failure print file and line.
- [ ] **Step 2:** Fails with the list. **Step 3:** Rewrite each line by hand (comma, colon or full stop; a range like "9—5" becomes "9 to 5"). Star characters "★" in ratings stay (not an emoji under the test's class: confirm, and if the class matches it, exempt "★" explicitly in the test with a comment).
- [ ] **Step 4:** `npm test` passes.
- [ ] **Step 5:** Commit `style(demos): voice pass, no em dashes or emoji`.

### Task 10: Terms and Privacy

**Files:**
- Modify: `src/components/Terms.tsx`, `src/components/Privacy.tsx`, `src/data/terms.ts`, `src/data/privacy.ts`, `e2e/legal.spec.ts`, `e2e/offers.spec.ts`

- [ ] **Step 1:** Read `Consulting/contracts/lead-leak-check-agreement.md`, `lead-catch-setup-and-watch-plan-agreement.md` and `privacy-policy.md`. Compare each term in handoff section 5 with them. Write any difference into the final report list; use the handoff's wording on the page.
- [ ] **Step 2:** Terms: opening line "AI and automation services for startups and small businesses."; new section "Small business services" with the four offers exactly as section 5 states; every startup section kept. `TERMS_LAST_UPDATED = "December 14, 2026"`. `TERMS_DESCRIPTION` stays 70 to 160 chars (extend to mention small business services only if it stays in range).
- [ ] **Step 3:** Privacy: audience line "startups and small businesses"; new section "Client systems" with the handoff's paragraph verbatim. `PRIVACY_LAST_UPDATED = "December 14, 2026"`.
- [ ] **Step 4:** e2e: in `offers.spec.ts` the "no old price" loop asserts `/terms` has no "$1,500"; the Setup now costs $1,500, so remove `/terms` from that one assertion only (keep the others for `/terms`) with a comment. Add to `legal.spec.ts`: `/terms` contains "$495", "$1,500", "$297", "$1,200", "within 60 days", "within 30 days of payment"; `/privacy` contains "never use them to train AI".
- [ ] **Step 5:** `npm run build` passes. Commit `feat(legal): small business services in the terms, client systems in the privacy policy`.

### Task 11: Social cards and llms.txt

**Files:**
- Modify: `src/lib/og.ts`, `og.test.ts`, `src/lib/llms.ts`, `llms.test.ts`

**Interfaces:**
- `ogCards()`: home card title = `campaigns[activeCampaign].ogHomeTitle`; add cards for `/startups` (startup `ogHomeTitle`: today's home card text), `/small-business` (smb `ogHomeTitle`, eyebrow "For Texas contractors"), and the three offer pages (eyebrow = price, e.g. "$495", title = offer name).
- `buildLlmsTxt(active = activeCampaign)`: intro quote = active `homeDescription`; sections for both campaigns, active first. New section "## Small business services" with the three offer links and a "## Small business pricing" list from `smbOffers` (`$495`, `$1,500 fixed`, `$297 per month`, each with its note). The existing use-case and demo sections stay.

- [ ] **Step 1: Failing tests:** `ogCards()` has a card for every `allRoutes()` path (existing test pattern) including the five new names; `buildLlmsTxt("smb")` has "Lead Leak Check" before "14-Day AI Strategy Sprint" and `buildLlmsTxt("startup")` the reverse; both contain all three small business prices and all startup prices; no "—" in the smb sections.
- [ ] **Step 2:** Fails. **Step 3:** Implement. **Step 4:** `npm test`, `npm run build` pass.
- [ ] **Step 5:** Commit `feat(seo): social cards and llms.txt for both campaigns`.

### Task 12: End-to-end tests, baselines, the startup flip, docs

**Files:**
- Modify: `e2e/navigation.spec.ts`, `offers.spec.ts`, `seo.spec.ts`, `about.spec.ts`, `case-study.spec.ts`, `copy-fixes.spec.ts`, `restyle.spec.ts`, `scorecard.spec.ts`, `visual.spec.ts`, `demos.spec.ts` as needed
- Create: `e2e/smb.spec.ts`, `e2e/campaign.spec.ts`
- Modify: `CLAUDE.md`

- [ ] **Step 1:** In every existing spec, a `goto("/")` that tests startup home content becomes `goto("/startups")`, and `"/"` in startup route lists becomes `"/startups"` (approved by Brian). The About link assertion becomes `/startups#about`. The footer link name becomes "For small businesses". `seo.spec.ts`: canonical expectation uses `homeRouteSeo`; JSON-LD types for `/` and `/small-business` are `["FAQPage","Organization","Person","Service","WebSite"]`, for `/startups` `["FAQPage","Organization","Person","WebSite"]`, for offer pages `["Organization","Service","WebSite"]`.
- [ ] **Step 2:** `e2e/smb.spec.ts`:
  - `/` and `/small-business`: h1 text; the four pains; three offer cards with prices "$495", "$1,500", "$297"; Stripe hrefs on the page equal `[check, check]` (hero card, offer card); "Book a call to start" and "Ask about the Watch Plan" link to the lead call; the Team AI Session line; the four won't-do sentences; nine use-case cards in the Task 7 order; About contains "I'm Brian" and no `img`; no link to `linkedin.com/in/`; 7 FAQ items; final CTA.
  - Forbidden words: for `/`, `/small-business`, the three offer pages, `main` text matches none of `founder`, `CTO`, `\bboard\b`, `Series`, `staff`, `—`, `10+`, `24/7`, `AI employee`, `never miss a call`; "startup" is allowed only inside `#about` (handoff text) and nowhere else in `main`.
  - Use-case pages and demos: body text has no "—" and no "10+".
  - Each offer page: h1, the button per flag state, the "How to start" or "What happens after you pay" title, the kickoff sentence on the Check page.
  - 375px project: `document.documentElement.scrollWidth <= clientWidth` on `/`, the three offer pages and one use-case page; the three offer cards have the same `x`.
- [ ] **Step 3:** `e2e/campaign.spec.ts`: header nav labels and button href on `/`, `/lead-leak-check`, `/small-business/tool-sync` (smb) and on `/startups`, `/services/ai-strategy-sprint`, `/scorecard`, `/blog` (startup); `/terms` follows the active campaign; `/startups` has `meta[name=robots]` with `noindex` and `/small-business` has canonical `https://paradigmshiftdev.io`; `sitemap.xml` lists neither; footer "For startups" from `/` navigates client-side to `/startups` and the banner then holds "Sprint"; every route in `pageRoutes` and `demoRoutes` answers 200.
- [ ] **Step 4:** Run `npm run e2e`. Fix failures that are real faults. Visual failures are expected for changed and new pages.
- [ ] **Step 5: The startup flip, before baselines change.** Set `activeCampaign = "startup"`, `npm run build`, serve, run `npx playwright test e2e/visual.spec.ts -g "visual: /$"` against the existing `home.png` baselines. Expected diff: the footer link label only. Open the diff image and confirm. Also check `/` header nav and button by eye. Set `"smb"` again and confirm `git diff src/data/campaign.ts` is empty.
- [ ] **Step 6:** Look at each failing visual diff, then `npm run e2e:update`. New baseline names follow `snapshotName`. Confirm the PNGs are LFS pointers in `git diff --cached --stat`.
- [ ] **Step 7:** Click through all nine demos to the last step with a Playwright script (scratchpad): for each demo route, press the demo's next control until the final step, collecting console errors. Record any broken demo for the final report.
- [ ] **Step 8:** Update `CLAUDE.md`: Overview (two campaigns, the switch file and value), project structure (families, `components/smb/`, new data files), Key Details (the home route table, the two buy flags, the reviews no-gating rule, the lead-call URL, About names Brian on the small business home by his decision of 14 Dec 2026), and correct the statements that are no longer true (the header, "startups first", `(site)/page.tsx`). Copy the changed file's facts only; no progress notes.
- [ ] **Step 9:** Definition of done, in order: `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run e2e`. All pass.
- [ ] **Step 10:** Commit `test(e2e): campaign switch and small business pages; docs`.

### Task 13: Handoff

- [ ] **Step 1:** HTTP check of the three Stripe links and the Calendly event with `curl -sI` (status only; no personal data sent). Report any that is not 200 or a redirect to a live page. Price confirmation on the Stripe page itself is reported as a manual check for Brian if the page content is not readable without a browser session.
- [ ] **Step 2:** Print the push command for Brian: `git push -u origin feat/smb-campaign-switch`. After he confirms, `gh pr create` with a body that lists the switch file and value, the two flags, the open items, and no merge instruction. Then read the Netlify preview URL from the PR checks (`gh pr checks`), click through the demos on the preview, and give Brian the link.
- [ ] **Step 3:** Final message: the file and value that switch campaigns, the two buy flags, anything not done, the preview link.
