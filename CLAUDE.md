# Paradigm Shift Software Development — Consulting Website

## Overview
Consulting website for Paradigm Shift Software Development (PDS). The site holds **two campaigns** and one setting chooses which one owns the home page: `activeCampaign` in `src/data/campaign.ts` (`"smb"` or `"startup"`; today `"smb"`). The comment at the top of that file lists everything a flip changes. Nothing of either campaign is ever deleted for a flip.

**Small business ("smb", active since 14 Dec 2026):** Texas trades contractors (HVAC, plumbing, electrical). One path: a free 20-minute call → the **Lead Leak Check** ($500) → the **Lead Catch Setup** ($1,500 fixed) → the **Watch Plan** ($300/month), plus a Team AI Session ($1,200, on request, by invoice). Pages: the home (`/small-business`, and `/` while active), `/lead-leak-check`, `/lead-catch-setup`, `/watch-plan`, and nine use-case pages under `/small-business/<slug>`, each with an interactive demo; the home page links two of them. Company voice ("we"); "I" only in the About section, which names Brian (his decision for this page, 14 Dec 2026) with no photo.

**Startup:** non-technical founders and stretched-thin CTOs at pre-seed to Series B startups. One path: a free 20-minute AI strategy call → the **AI Cost and Observability Check** ($2,000) → the **14-Day AI Strategy Sprint** ($4,500) → the **Fractional AI Lead** retainer in two tiers (Lead $3,000/month, Lead Plus $5,000/month), with AI Build Projects (from $10,000) for Sprint and retainer clients and a 90-minute session ($750) as the small option. There is no founding offer (removed 5 Dec 2026). Pages: the home (`/startups`, and `/` when active), the two service pages, `/scorecard`, `/blog`. Written in first person ("I"); no startup page names Brian except the blog byline.

The startup audience is approved in the vault doc `Consulting/marketing/ideal-customer-and-offers.md`; offers and prices in `Consulting/marketing/offers-and-pricing.md`. The small business campaign comes from `Consulting/marketing/site-smb-campaign-handoff-prompt.md` (14 Dec 2026); design: `docs/superpowers/specs/2026-12-14-smb-campaign-switch-design.md`. Never invent a testimonial, a client name, a metric or a scarcity claim.

**Live site:** https://paradigmshiftdev.io/
**Hosting:** Netlify (auto-deploys from build)

## Tech Stack
- **Framework:** Next.js 16 (App Router), static export (`output: 'export'`) — React 19 + TypeScript
- **CSS:** Vanilla CSS with custom properties (no Tailwind, no CSS-in-JS)
- **Icons:** react-icons
- **Blog:** MDX posts in `content/blog/`, compiled at build time with `next-mdx-remote/rsc`
- **Tests:** Vitest (unit), Playwright (e2e + visual), a post-build SEO gate
- **Deployment:** Netlify serves `out/` as static files — no server runtime, no functions

## Project Structure
```
src/
  app/              # Routes only — thin files that import components
    layout.tsx        # <html>, index.css, root metadata, Organization/WebSite JSON-LD
    not-found.tsx     # → out/404.html
    (site)/           # Three page families; each layout picks the Header + Footer
      (active)/         # Wears the ACTIVE campaign's header and footer
        page.tsx          # "/" — the active campaign's home (SmbHome or Home)
        terms/            # /terms — public Terms of Service (Stripe checkout links to it)
        privacy/          # /privacy — public Privacy Policy
      (smb)/            # Always the small business header and footer
        small-business/…  # the small business home + [slug] use-case pages
        lead-leak-check/, lead-catch-setup/, watch-plan/   # the three offer pages
      (active)/blog/page.tsx  # /blog, the LIST page: follows the switch (see below)
      (startup)/        # Always the startup header and footer
        startups/         # /startups — the startup home
        services/…        # ai-strategy-sprint, fractional-ai-lead
        scorecard/        # /scorecard — the free Startup AI Scorecard (an embedded Tally form)
        blog/             # /blog/[slug] (post), /blog/rss.xml
    small-business/[slug]/demo/page.tsx
                      # OUTSIDE (site) on purpose — demos are full-bleed
    og/[name]/route.tsx   # build-time Open Graph PNGs (out/og/<name>.png)
    sitemap.ts, robots.ts, llms.txt/route.ts
  index.css         # Global styles and CSS variables (the theme lives here)
  components/       # Each section is a component with paired .tsx + .css
    startup/        # Sections of the startup pages (home, Sprint, Fractional AI
                    # Lead) + one startup.css. PageHero is the hero for all three.
    smb/            # Sections of the small business home (SmbHome), OfferPage for
                    # the three offer pages, + smb.css. They reuse the su-* classes.
    BookCallButton.tsx  # THE call to action. Label and URL come from data/site.ts
    workflows/      # WorkflowPage template + its sections + one WorkflowPage.css.
                    # Its foot is smb/SmbSteps (the three offers) and AwFinalCta.
  data/
    campaign.ts     # THE SWITCH: activeCampaign + each campaign's nav, call link,
                    # footer tagline, home title/description. Helpers take an
                    # `active` argument so tests check both states.
    smbOffers.ts    # The three small business offers: prices, Stripe links, the
                    # buy flags (setupBuyEnabled, watchPlanBuyEnabled), page copy
    smbHome.ts      # Small business home copy: hero, pains, won't-do, About, FAQ
    voiceRules.ts   # FORBIDDEN_IN_SMB_COPY, used by the data tests
    offers.ts       # Prices, Stripe payment links, capacity, deliverables, the
                    # retainer tier table, `leadPlusAvailable` — SOURCE OF TRUTH
                    # for every figure on the startup pages and in llms.txt
    services.ts     # The two startup offer pages (header, metadata, JSON-LD)
    smallBusiness.ts  # Path, name and eyebrow of the small business home
    objections.ts   # The home-page objections; also FAQPage JSON-LD
    workflows.ts    # The 9 use cases, in card order — SOURCE OF TRUTH for cards and pages
    workflowPaths.ts  # workflowPath / workflowDemoPath. Demos import THIS, not
                      # workflows.ts, so page copy stays out of demo bundles
    terms.ts        # /terms path, title, last-updated date, legal name, contact email
    privacy.ts      # /privacy path, title, last-updated date, hosting provider
    scorecard.ts    # /scorecard path, title, description, the Tally form id and URLs
    site.ts         # SITE_URL, names, CALENDLY_URL + CTA_LABEL (startup call),
                    # LEAD_CALL_URL + SMB_CTA_LABEL (small business call)
    blog.ts         # /blog path, intro, the byline, the scorecard-box wording
  lib/
    routes.ts       # Every URL the build emits — one list for sitemap, OG, tests
    seo.ts          # pageMetadata() + JSON-LD builders, all derived from data/
    og.ts, llms.ts  # OG card list; llms.txt body
    imageLoader.ts  # next/image loader: Netlify Image CDN on Netlify, the plain file elsewhere
    blog/           # posts.ts (load + validate + draft rules), render.tsx (MDX pipeline),
                    # rehype.ts, assets.ts, diagrams.ts, rss.ts
  demos/            # One directory per automation demo (shared engine in demos/shared/)
    registry.ts     # slug → next/dynamic demo; each demo is its own client chunk
  showcases/        # Static product-shot snippets (server components, zero JS)
content/blog/       # One folder per post: index.mdx + its images. README.md = how to add a post
scripts/verify-seo/ # Post-build gate: runs after every `next build`
scripts/blog-prepare.ts  # Pre-build: copies post files to public/blog/, draws mermaid diagrams
scripts/blog-clean.ts    # Post-build: removes the no-posts placeholder page
e2e/                # Playwright: visual baselines, demo smoke, prerender, head metadata
public/
  favicon/
  activebalance/    # A DIFFERENT product's landing page. Do not edit; the SEO gate skips it
```

`workflows.ts` types `Workflow` as a discriminated union: `published: true` *requires*
the page-content fields, `published: false` forbids them — so a workflow cannot carry
half-written copy, and a published one cannot be missing it. `Stat.sourceUrl` is
non-optional for the same reason: no figure ships without a source, and stats are never
emitted in JSON-LD. Six of the nine pages carry `stats: []` because the research did not
survive vetting; the section omits itself. See `docs/superpowers/research/` before adding
any statistic.

## Key Details
- **The campaign switch.** `/` renders the active campaign's home. Both homes always
  exist at `/small-business` and `/startups`. `routeSeo()` in `lib/seo.ts` is the one
  rule: the active campaign's own URL is a copy (canonical `/`, not in the sitemap); the
  other campaign's home is `noindex` and not in the sitemap. The switch also controls
  indexing of the rest (Brian, 14 Dec 2026): every page of the inactive campaign
  (startup: `/services/*`, `/scorecard`; small business: the offer pages, use cases and
  demos) is `noindex` and out of the sitemap but stays live. `pageMetadata()` applies
  this from the path, so a page does not ask. The blog, `/terms` and `/privacy` are
  always indexed. Links into a campaign's home (`#demos`, `#about`) go to `/` while it is
  active (`navFor`, `footerLinksFor`). `showOtherCampaignLink` in `data/campaign.ts`
  hides the small footer link to the other campaign when `false`. The SEO gate knows "copies".
  `/terms`, `/privacy` and the 404 wear the active campaign's header; every other page
  wears its own campaign's, whichever is active. `Header`, `Footer` and `BookCallButton`
  take a `campaign` prop. `llms.txt` lists both campaigns, the active one first.
  `e2e/campaign.spec.ts` pins all of this for `"smb"`; unit tests cover both states.
  A flip needs new visual baselines for `/` only.
- **Small business buy buttons.** The Lead Leak Check always sells through its Stripe
  link. The Setup and the Watch Plan show a call button until `setupBuyEnabled` /
  `watchPlanBuyEnabled` in `data/smbOffers.ts` are `true`; `smbCta()` and `smbStart()`
  hold the logic ("How to start" vs "What happens after you pay"). Every small business
  call button goes to `LEAD_CALL_URL`
  (https://calendly.com/brian-paradigmshiftdev/free-20-minute-lead-call).
- **Small business copy rules** (Brian, 14 Dec 2026): no em dashes, no emoji, "10 years"
  never "10+ years", never "AI employee", "never miss a call" or "24/7", and none of the
  startup words (founder, CTO, board, Series, staff). Unit tests (`data/smbHome.test.ts`,
  `data/data.test.ts`, `demos/voice.test.ts`) and `e2e/smb.spec.ts` enforce them on the
  pages, the nine use cases, the demos and the showcases. The wording of the offers, the
  pains, "What we won't do", the About paragraph and the FAQ is Brian's.
- **Two featured demos, capture only** (Brian, 14 Dec 2026, after an audit against the
  vault research `Consulting/marketing/smb-research/smb-ai-automation-research.md`). The
  home page links two use cases in `smb/DemoList.tsx` (rows, not cards):
  `FEATURED_SLUGS` in `data/workflows.ts`. The other seven are add-ons: a plain text list
  under "Later, once the basics work" (`laterWorkflows()`), never cards and never part of
  the Setup; `llms.txt` omits them. All nine use cases carry two names
  (Brian, 14 Dec 2026): `label`, a plain name in the owner's words for lists, eyebrows,
  breadcrumbs and social cards, and `seoTitle` for the `<title>` and the JSON-LD name.
  Both are his wording; `data/data.test.ts` pins all nine. The missed-call demo
  only captures the lead and hands it to a person: it never quotes a price, books a time
  or claims revenue (`demos/missedCallTextBack/script.test.ts`), which matches "What we
  won't do". Demo results must stay near the research figures (about 15 to 26 reviews
  per 100 requests).
- **Every automatic message says it is automatic** (Brian, 14 Dec 2026): the missed-call
  first text names "Summit Air & Plumbing's automatic text line", in the demo and on
  the page, to match the home FAQ. `demos/missedCallTextBack/script.test.ts` pins it.
- **Reviews are never gated** (Brian, 14 Dec 2026): the Google review link is in the
  FIRST text, so a customer who never replies has it too. A reply gets a thank-you with
  no second link; an unhappy reply ALSO alerts the owner the same day.
  Nothing is written for the customer: no draft review, on the page or in the demo. The
  review page carries no statistics.
  `demos/reviewGeneration/script.test.ts` pins this. Never write copy that steers an
  unhappy customer away from a public review.
- **Add-on use cases never show AI booking or quoting** (Brian, 14 Dec 2026). Every demo
  is a made-up trade business (Summit Air & Plumbing, Voltline Electric, Rapid Flow
  Plumbing). A message to a customer is one the owner or office approved or set up in
  advance; a reply goes to the office and a person books. The weekly report goes to
  the owner only. `e2e/smb.spec.ts` fails on any other industry's words.
  The demo shell's chip reads "Example demo" (never "Powered by real AI": the demos are
  scripted). The welcome demo promises no outage hours or panel clearance, and the
  weekly report's last step is "Flag it for the owner".
- **The home hero card shows no big price** (Brian, 14 Dec 2026): its large line is
  `heroCard.headline`; the price is on the button.
- **The blog list page follows the switch** (Brian, 14 Dec 2026): `/blog` wears the
  active campaign's header and footer, and `blogFor()` in `data/campaign.ts` gives its
  intro (also the meta description, RSS description and `llms.txt` line) and its
  no-posts line. Post pages stay with the startup campaign.
- **Server components by default.** Only the nine demo entry components,
  `startup/TallyEmbed.tsx` (the scorecard form) and four small blog pieces
  (`blog/CopyButton`, `YouTube`, `ChartLazy`, `ChartPlot`) carry `"use client"`. A marketing component that needs a hook or an event handler is a design
  smell — prefer an anchor link or CSS.
- **Every page needs metadata.** A new route exports `metadata` (or `generateMetadata`)
  built with `pageMetadata()` from `lib/seo.ts`, and must be added to `lib/routes.ts`.
  A use-case title is its `seoTitle`, with ` | Paradigm Shift` after it unless that
  would pass 60 characters (then the suffix goes, never the wording); a demo is
  `Demo: <label>`;
  a published workflow must carry hand-written `metaDescription` and `demoDescription`
  (70–160 chars). The build fails otherwise: the gate requires a unique title and a unique
  70–160-character description, a self-canonical, a built `og:image`, exactly one `<h1>`,
  valid JSON-LD, agreement between `sitemap.xml` and the built pages, and the presence of
  `llms.txt`, `robots.txt`, `sitemap.xml` and `favicon.ico`.
- **URLs have no trailing slash.** Netlify serves `out/services/x.html` at `/services/x`.
- **Redirects.** `netlify.toml` holds thirteen 301s: the nine legacy `/demos/*` rules, the
  old `/services/automated-workflows` index plus one splat for everything under it, and the
  two retired service pages. Every rule points at the final URL (no chains). There is no
  SPA catch-all; unknown URLs get `out/404.html`. `src/lib/netlify.test.ts` enforces this.
- **One CTA for the free call, per campaign.** Startup pages and the startup header use
  `BookCallButton` / `CTA_LABEL` only; small business pages use `campaigns.smb.callLabel`. The button is amber on dark grounds (`tone="amber"`) and blue on light ones.
  Two exceptions carry their own label on the same Calendly link (Brian, 5 Dec 2026): the
  Build Project's "Talk to me first" and a booked Lead Plus's "Join the waitlist".
- **Buy buttons are Stripe payment links** (Brian, 5 Dec 2026). `startup/PayButton.tsx`
  opens the link in the same tab; every URL and label lives in `data/offers.ts` and every
  label states its price. Five offers have one: the Check, the Sprint, the Session, Lead and
  Lead Plus. The Build Project has none (it starts with the free call). The 90-minute session
  is pay-first (Brian, 3 Dec 2026): `startup/SessionButton.tsx` keeps the note "Pay first,
  then pick your time on the next screen." and is never a Calendly link. `e2e/offers.spec.ts`
  pins which buttons each page has.
- **Lead Plus takes one client at a time.** `leadPlusAvailable` in `data/offers.ts` is the
  one switch: at `false` the Lead Plus card shows "Currently booked" and its button becomes
  "Join the waitlist" (the free call). `tierCta()` holds the logic and is unit-tested for
  both states.
- **The retainer tier table** (`startup/RetainerTiers.tsx`, rows in `retainer.rows`) is on
  the home path and the Fractional AI Lead page. Its wording is Brian's (5 Dec 2026); change
  a cell only when he gives it, and keep `/terms` in step.
- **The look of the startup pages (2026-12 restyle).** Dark "ink" bands (hero, the Sprint
  panel, price panels, the home case study, the final call) alternate with light sections;
  no two dark bands touch (service pages use `<CaseStudy tone="light" />` for that reason).
  Amber is the highlight: a fill on dark grounds, never text on a light ground (`.su-hl`
  becomes a marker stroke there). Dark-surface tokens (`--ink*`, `--on-ink-*`) and radii
  live in `index.css`; section rules in `startup/startup.css`. Design:
  `docs/superpowers/specs/2026-12-03-site-restyle-design.md`; mockup source:
  `docs/design/restyle-mockup-home.dc.html`. The small business home and its three offer
  pages use the same look and classes. Use-case pages, demos and legal pages share only
  the fonts, the dark header and the footer.
- **Fonts are self-hosted.** `app/layout.tsx` loads Inter and Space Grotesk through
  `next/font/google`, which downloads them at build time and serves them from our domain.
  Never add a `<link>` to a font host: `e2e/restyle.spec.ts` fails if the home page asks
  any other host for anything.
- **No job title, no employer** anywhere on the site (Brian, 3 Dec 2026). The SEO gate
  fails a build whose HTML contains "staff engineer".
- **The blog (`/blog`, built 9 Dec 2026 from `docs/superpowers/specs/2026-12-09-blog-handoff.md`).**
  `content/blog/README.md` is the author's guide; read it before touching a post.
  - *Byline:* "Brian, Paradigm Shift" with the header's logo mark. The blog is the ONE
    place that names him (Brian, 9 Dec 2026: fine as the blog writer, not as the identity
    of the company on the main site). First name only; no title, employer, photo or
    personal profile link, in text, alt text, meta tags or JSON-LD.
  - *Drafts:* a post is a draft unless `draft: false`. Drafts and future-dated posts build
    only under `next dev`, Netlify `CONTEXT=deploy-preview|branch-deploy`, or
    `BLOG_DRAFTS=1`; a plain `npm run build` is production-like. "Blog" enters the header,
    footer and `llms.txt` only when a post is live. `content/blog/style-guide` is a
    permanent draft that uses every element.
  - *No posts:* a static export refuses a dynamic route with zero pages, so
    `blog/[slug]` builds one `_no-posts` placeholder and `scripts/blog-clean.ts` deletes it.
  - *Diagrams:* ```` ```mermaid ```` blocks are drawn by `npm run blog:prepare` (Playwright
    Chromium, mermaid 12) into `content/blog/<slug>/.diagrams/<hash>.svg` and COMMITTED;
    the page build inlines them and never runs a browser, so Netlify needs none. A unit
    test fails when a diagram has no file. Mermaid 13 (beta on 9 Dec 2026) draws without a
    browser; when it is stable the script can drop Playwright.
  - *Graphics with text* are PNGs drawn from an HTML template by a script in the post's
    `_source/` folder (never published; see `2027-ai-checklist/_source/render.ts`). Their
    wording is Brian's: change it only when he gives it.
  - *`2027-ai-checklist`* is the first real post, a draft until Brian publishes it
    (he sets `draft: false` and merges on the day). Its text is his, word for word.
  - *Images:* `next/image` through `lib/imageLoader.ts`; `NEXT_PUBLIC_IMAGE_CDN=netlify`
    in `netlify.toml` sends raster images to `/.netlify/images`. Alt text is required
    (build error). Post files are copied to `public/blog/` (gitignored) before each build.
  - *Charts:* `<Chart>` renders title, caption and a data table on the server; Recharts
    loads in its own chunk only on a post that has a chart (an e2e test checks this).
  - *Video:* `<YouTube>` asks YouTube for nothing until the click, then loads
    `youtube-nocookie.com`. The Privacy Policy does not name YouTube yet: add it before
    the first LIVE post with a video.
  - *Every post page must pass the SEO gate:* `description` 70–160 characters, card-safe
    title. `posts.ts` checks both early with a clear message.
- **The startup About section names no person** (Brian, 3 Dec 2026): first person ("I") like the
  other startup sections, but no name, no photo, no personal career path, and never a link
  to a personal LinkedIn profile. The mark is the header's logo. The only profile links are
  the company LinkedIn page, X and YouTube (`PROFILE_LINKS` in `data/site.ts`), under the About text
  and in the footer. `e2e/about.spec.ts` pins the copy and these rules. Brian's name is on
  no visible startup page except the blog byline (first name; see the blog entry above).
  The small business About names him by first name (14 Dec 2026), still with no photo, job
  title, employer or personal profile link. His name is also in the home JSON-LD (founder).
- **Voice** (Brian, 3 Dec 2026): "I" where the site speaks personally, because a founder
  hires one person's judgment and "we" reads like an agency. Company voice ("Paradigm
  Shift …") is fine for headlines, services and pricing.
- **The case study (`startup/CaseStudy.tsx`) is anonymous and its numbers are Brian's.**
  They come from his own project report. Add or change a figure only when he gives it;
  never name the company, product, customers, cloud vendor or model. `e2e/case-study.spec.ts`
  pins the wording.
- **The Startup AI Scorecard (`/scorecard`, `components/Scorecard.tsx`)** embeds the Tally
  form `Z96Ggy` (`data/scorecard.ts`). Tally scores the answers, shows the result and feeds
  the email list; the site only embeds it. `startup/TallyEmbed.tsx` is the ONE marketing
  client component: `next/script` needs `onReady` so the form also loads after a
  client-side navigation. It is the only third-party script on the site, and only on that
  page; the Privacy Policy already names Tally and its cookies. Tests abort requests to
  `tally.so` (`e2e/scorecard.spec.ts`, `e2e/visual.spec.ts`): never submit the form in a
  test, because a submission starts a real email flow. The form sits in a white card in
  the hero so it is in the first screen (a test enforces that on desktop and phone);
  Tally draws dark text on a transparent ground, so it must stay on a light surface. The home hero, the Sprint page and
  the footer link to it.
- **The small business About proof line has no link** (Brian, 14 Dec 2026): contractors
  are never sent to `/startups#case-study`. Its 76% figure is the case study's.
- **Phone tap targets.** Small business header and footer links are at least 44px tall
  on phones; `e2e/smb.spec.ts` measures them.
- **No testimonials yet.** Never add a quote, a name or a result that a client did not give.
- **Terms of Service (`/terms`, `components/Terms.tsx`) is a draft pending lawyer review.**
  It summarizes the agreement templates in the vault (`Consulting/contracts/`), which
  are the source of truth: never add a term that is not in them or given by Brian. Its
  "Small business services" section is Brian's wording of 14 Dec 2026. Change `TERMS_LAST_UPDATED` whenever the text changes.
- **Privacy Policy (`/privacy`, `components/Privacy.tsx`) is also a draft pending lawyer
  review.** Its text is the vault doc `Consulting/contracts/privacy-policy.md`; add no data
  use, tool or legal claim that is not in it. The policy says the site has **no analytics
  and no tracking cookies**, which is true today. Before adding analytics, a tracking
  script, a web font from a third party or an embed, update the policy first (the "Visit
  the site" row, the provider list, the Cookies section) and `PRIVACY_LAST_UPDATED`.
- **Static export limits.** No middleware, no ISR, no server actions, no built-in
  `next/image` optimizer (the custom loader above stands in). Route handlers must be `force-static`.
- **`e2e/package.json` is `{ "type": "commonjs" }` on purpose.** The root package is
  `"type": "module"`, so without it Playwright's loader treats `e2e/*.ts` as native ESM,
  whose resolver rejects the `react-icons/fa` directory import reached via
  `e2e/routes.ts → src/lib/routes.ts → src/data/workflows.ts`. Don't remove it.
- **Screenshot baselines are Git LFS.** `e2e/__screenshots__/**/*.png` is tracked in
  `.gitattributes`; a fresh clone needs `brew install git-lfs && git lfs install` (then
  `git lfs pull`) before `npm run e2e` can compare against real images.
- **OG cards render Inter** from `src/app/og/fonts/` (SIL OFL, Latin subset) because
  `next/og` bundles one regular weight; the hex colours in the route mirror `index.css`.
- **No CMS** — content is hardcoded in components or `data/`; blog posts are MDX files.
- **Calendly integration** — startup call links read `CALENDLY_URL` in `data/site.ts`
  (https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min); small business
  ones read `LEAD_CALL_URL` through `campaigns.smb.callUrl`.
- **Responsive** — mobile-first CSS with breakpoints at 768px and 968px
- `src/demos/commercialCleaning/` is retained but has no route.

## Commands
- `npm run dev` — Next dev server (localhost:3000)
- `npm test` — Vitest
- `npm run lint` — ESLint, zero warnings · `npm run typecheck` — `tsc --noEmit`
- `npm run build` — `next build` → `out/`, then the SEO gate (`postbuild`)
- `npm run preview` — serve `out/` on :4173 the way Netlify does
- `npm run blog:prepare` — copy post files and draw new mermaid diagrams (also runs
  before `dev` and `build`)
- `npm run e2e` — Playwright (builds first). It runs twice: the draft-post tests
  (`playwright.blog.config.ts`, a `BLOG_DRAFTS=1` build, `e2e/blog-drafts/`), then the
  main suite on a production build, so `out/` ends as the production build. `npm run e2e:update` rewrites only the
  snapshots that fail comparison (Playwright's `--update-snapshots=changed` default); a
  full regeneration needs `npx playwright test e2e/visual.spec.ts --update-snapshots=all`.
  Only after an intentional visual change, and look at the diff first.

**Definition of done:** `npm test` → `npm run lint` → `npm run build` → `npm run e2e`.

## Content Reference
Consulting offer details, pricing, and copy are documented in the Obsidian vault at:
`/Users/brian/Documents/dev-vault/projects/paradigm/Consulting/`

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
