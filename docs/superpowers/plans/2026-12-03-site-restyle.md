# Site Restyle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the startup pages (home, Sprint, Fractional AI Lead) to version A of the approved mockup, with no copy change.

**Architecture:** New dark-surface and type tokens go into `src/index.css`. Each section component in `src/components/startup/` gets new markup and rules in `startup.css`. The header and footer change for every page; the small-business, demo and legal page bodies do not change.

**Tech Stack:** Next.js 16 static export, React 19 server components, vanilla CSS, `next/font`, `react-icons`, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-03-site-restyle-design.md`

**Mockup source (exact colours, sizes, spacing and structure):** `docs/design/restyle-mockup-home.dc.html`. Port its inline styles into CSS classes. Live view: https://claude.ai/artifact/QjSmW2rZGCLjZvszV5LV6H#artboard-Main

## Global Constraints

- No copy change. No job title or employer anywhere on the site.
- All figures come from `src/data/offers.ts`. No number is typed into a component.
- No request from the browser to a third party. Fonts are self-hosted through `next/font`. Read `node_modules/next/dist/docs/01-app/01-getting-started/13-fonts.md` and do the Context7 lookup for `next/font` before the first edit.
- Marketing components stay server components: no `"use client"`, no hooks, no event handlers.
- No invented proof: no stock photo, logo, metric or quote.
- Tokens: ink `#0b1220`, raised `#131c2e`, dark line `#2b3a5c`, text on dark `#e6ebf5`, muted on dark `#a3b0c7`, label blue on dark `#8ab4ff`, amber `#f59e0b`, amber ink `#241a02`. Amber is never text on a light ground.
- Radius: cards 16px, feature panels 20px, buttons 10px.
- One `<h1>` for each page. The SEO gate must pass.
- Do not edit `public/activebalance/`, the demos, or the OG route.
- Ask Brian before a change to an existing test. New tests go in new files or new `it`/`test` blocks.
- Node 24: `source ~/.nvm/nvm.sh && nvm use 24`. Lint with `npx eslint . --ignore-pattern "dist/**" --max-warnings 0`. Run `rm -rf .next/dev` before a build.
- Commit messages carry no AI attribution. Never run `git push`.

## Review Focus

1. **`FOUNDING_SLOTS_OPEN` is 0:** the amber block, the spot circles and the ticket all leave the page and no empty panel stays. Pinned in Task 5.
2. **375px phone:** no horizontal page scroll on `/`, `/services/ai-strategy-sprint`, `/services/fractional-ai-lead` (hero card, timeline, pills). Pinned in Task 3.
3. **No scroll-animation support or reduced motion:** every section is visible; content never starts at `opacity: 0` outside `@supports`. Pinned in Task 8.
4. **Third-party requests:** the page makes none (no `fonts.googleapis.com`, no `fonts.gstatic.com`). Pinned in Task 1.
5. **Keyboard focus on dark grounds:** the focus ring is visible on the amber button and the dark header links. Pinned in Task 2.

---

### Task 1: Fonts and tokens

**Files:**
- Modify: `src/app/layout.tsx`, `src/index.css`
- Test: `e2e/restyle.spec.ts` (create)

**Interfaces:**
- Produces: CSS variables `--font-display`, `--font-sans` (now Inter first), `--ink`, `--ink-raised`, `--ink-line`, `--on-ink`, `--on-ink-muted`, `--on-ink-label`, `--radius-card: 16px`, `--radius-panel: 20px`, `--radius-btn: 10px`. Existing variables keep their names and values.

- [ ] **Step 1: Write the failing tests** in `e2e/restyle.spec.ts`

```ts
const STARTUP = ["/", "/services/ai-strategy-sprint", "/services/fractional-ai-lead"];

test("the home page asks no other host for anything", async ({ page }) => {
  const hosts = new Set<string>();
  page.on("request", (r) => hosts.add(new URL(r.url()).host));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect([...hosts]).toEqual([new URL(page.url()).host]);
});

test("headings use the display face and body text uses Inter", async ({ page }) => {
  await page.goto("/");
  const family = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).fontFamily);
  expect(await family("h1")).toMatch(/Space Grotesk/i);
  expect(await family("main p")).toMatch(/Inter/i);
});
```

- [ ] **Step 2: Run** `npx playwright test e2e/restyle.spec.ts --project=desktop`. Expected: the font test FAILS.
- [ ] **Step 3: Load the fonts** in `layout.tsx` with `next/font/google`: `Inter` (variable `--font-inter`) and `Space_Grotesk` (variable `--font-space-grotesk`), `subsets: ["latin"]`, `display: "swap"`; put both `.variable` classes on `<html>`. If the build cannot self-host them in a static export, use `next/font/local` with `.woff2` files under `src/app/fonts/` and their licence file.
- [ ] **Step 4: Add the tokens** to `:root` in `index.css`; set `--font-sans` to `var(--font-inter), <old stack>` and `--font-display` to `var(--font-space-grotesk), var(--font-sans)`; give `h1`–`h3` `font-family: var(--font-display)`, `letter-spacing: -0.025em`, `text-wrap: balance`; `h1` `clamp(2.4rem, 5.2vw, 4.1rem)`, `h2` `clamp(2rem, 4.2vw, 3.2rem)`.
- [ ] **Step 5: Run** the spec again, then `npm run build`. Expected: both tests PASS; `grep -rl "fonts.googleapis\|fonts.gstatic" out` prints nothing.
- [ ] **Step 6: Commit** `feat(restyle): self-hosted fonts and dark-surface tokens`

### Task 2: Header and footer

**Files:**
- Modify: `src/components/Header.css`, `src/components/Footer.tsx`, `src/components/Footer.css`, `src/components/BookCallButton.tsx`, `src/components/startup/startup.css`
- Test: `e2e/restyle.spec.ts`

**Interfaces:**
- Produces: `BookCallButton` prop `tone?: "blue" | "amber"` (default `"blue"`), which adds class `su-btn-amber` (amber fill, `--warm-ink` text, amber hover shadow). The header button uses amber.

- [ ] **Step 1: Write the failing tests**

```ts
test("the header is dark and its button is amber", async ({ page }) => {
  await page.goto("/");
  const bg = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await bg("header")).toBe("rgb(11, 18, 32)");
  expect(await bg("header a[href*='calendly']")).toBe("rgb(245, 158, 11)");
});

test("keyboard focus shows a ring on the dark header", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  expect(outline).not.toBe("none");
});
```

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Restyle the header** per the mockup's `<!-- Header -->` block: ink ground, `1px` bottom line `#1c2740`, links `#c9d3e6` (white on hover), amber button. Add `:focus-visible { outline: 2px solid var(--on-ink-label); outline-offset: 3px }` for header and dark-band links and buttons.
- [ ] **Step 4: Restyle the footer** per the `<!-- Footer -->` block: ground `#060a14`, two columns (name, tagline, copyright left; links right), one column below 768px. Keep the `<nav>` and the link order; `e2e/legal.spec.ts` reads `footer nav a`.
- [ ] **Step 5: Run** `npx playwright test e2e/restyle.spec.ts e2e/legal.spec.ts e2e/navigation.spec.ts`. Expected: PASS.
- [ ] **Step 6: Commit** `feat(restyle): dark header, two-column footer, amber button tone`

### Task 3: Hero, hero card and fact strip

**Files:**
- Modify: `src/components/startup/PageHero.tsx`, `src/components/Home.css`, `src/components/Home.tsx`, `src/components/AiStrategySprint.tsx`, `src/components/FractionalAiLead.tsx`, `src/data/site.ts`
- Create: `src/components/startup/HeroCard.tsx`, `src/components/startup/FactStrip.tsx`
- Test: `e2e/restyle.spec.ts`

**Interfaces:**
- `PageHero` gains `aside: ReactNode` (required) and `highlight?: string` (a substring of `title` rendered in `<span class="su-hl">`, amber). The `<h1>` text content stays equal to `title`.
- `HeroCard({ label, title, items, figure, figureUnit, note }: { label: string; title: string; items: string[]; figure: string; figureUnit: string; note?: string })`: numbered rows `01`…, then the figure.
- `FactStrip()` renders four facts from data: `${YEARS_AT_STARTUPS} years` / "at startups, pre-seed through Series B"; `${sprint.days} days` / "from kickoff call to a board-ready plan"; `${CAPACITY.retainers} clients` / "on retainer at most"; `${CAPACITY.sprints} sprint` / "at a time".
- `site.ts` exports `YEARS_AT_STARTUPS = 10`.

Hero card content:
- Home and Sprint page: label `sprint.name`, title "What you finish with", items = the six `sprint.deliverables` titles with the " (…)" suffix removed, figure `usd(sprint.price)`, unit "fixed", note "Full refund guarantee".
- Fractional AI Lead page: label `retainer.name`, title "What you get each month", items = `retainer.includes` titles, figure `usd(retainer.monthlyPrice)`, unit "/ month", no note.

- [ ] **Step 1: Write the failing tests**

```ts
for (const route of STARTUP) {
  test(`hero: dark ground, one card, amber button, no sideways scroll at 375px: ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(route);
    const hero = page.locator(".home-hero");
    expect(await hero.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(11, 18, 32)");
    await expect(hero.locator(".su-hero-card")).toHaveCount(1);
    await expect(hero.locator("a[href*='calendly']")).toHaveCSS("background-color", "rgb(245, 158, 11)");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("the home hero card lists the six Sprint deliverables and the fact strip has four facts", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".su-hero-card li")).toHaveCount(6);
  await expect(page.locator(".su-facts > *")).toHaveCount(4);
  await expect(page.locator("h1")).toHaveText("Get your startup's AI strategy in line, from an engineer who ships it.");
});
```

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Build `HeroCard` and `FactStrip`,** and change `PageHero` to the two-column layout of the mockup's `<!-- Hero -->` and `<!-- Fact strip -->` blocks (flex wrap; text `flex: 1 1 520px`, card `flex: 1 1 380px`; faint 56px grid on the ink ground). `FactStrip` renders inside `PageHero` only when a new prop `facts?: boolean` is true; the home page sets it.
- [ ] **Step 4: Pass `aside`** from `Home.tsx` (with `highlight="in line"` and `facts`), `AiStrategySprint.tsx` and `FractionalAiLead.tsx`.
- [ ] **Step 5: Run** the spec and `npm test`. Expected: PASS.
- [ ] **Step 6: Commit** `feat(restyle): dark hero with offer card and fact strip`

### Task 4: Problems and deliverable cards

**Files:**
- Modify: `src/components/startup/Problems.tsx`, `src/components/AiStrategySprint.tsx`, `src/components/FractionalAiLead.tsx`, `src/components/startup/startup.css`
- Create: `src/components/startup/IconCard.tsx`

**Interfaces:**
- `IconCard({ icon, index, title, children, as }: { icon: ReactNode; index: number; title: string; children: ReactNode; as?: "li" | "div" })`: ink icon tile with amber icon, the number `01`… at top right, `<h3>` title, body. Class `su-icon-card`.
- Section headings in these sections become left-aligned (`su-title-left`).

- [ ] **Step 1: Write the failing test**

```ts
test("the four pains are numbered icon cards", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator(".su-problems .su-icon-card");
  await expect(cards).toHaveCount(4);
  await expect(cards.first().locator("svg")).toHaveCount(1);
  await expect(cards.nth(3)).toContainText("04");
});
```

- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Build `IconCard`** per the mockup's `<!-- Problems -->` block and use it in `Problems.tsx` with one `react-icons` icon for each pain (map, clock, receipt, eye-slash; `aria-hidden`). Four across on desktop, wrap at `flex: 1 1 230px`.
- [ ] **Step 4: Use `IconCard`** for "What you get in 14 days" on the Sprint page and for the inclusions list on the Fractional AI Lead page (three across on desktop).
- [ ] **Step 5: Run** the spec. Expected: PASS.
- [ ] **Step 6: Commit** `feat(restyle): numbered icon cards for pains and deliverables`

### Task 5: The path, the price panels and the founding offer

**Files:**
- Modify: `src/components/startup/OfferPath.tsx`, `src/components/startup/FoundingTerm.tsx`, `src/components/startup/FoundingClients.tsx`, `src/components/AiStrategySprint.tsx`, `src/components/FractionalAiLead.tsx`, `src/data/offers.ts`, `src/components/startup/startup.css`
- Test: `src/data/data.test.ts` (new `it` blocks only), `e2e/restyle.spec.ts`

**Interfaces:**
- `offers.ts` exports `foundingSlotStates(open: number = FOUNDING_SLOTS_OPEN, total: number = FOUNDING_SLOTS): ("taken" | "open")[]`: taken spots first; `open` is clamped to `0…total`.
- `FoundingTerm` gains `variant?: "line" | "block"` (default `"line"`). `"block"` renders the amber block (`su-founding-block`: heading "Founding clients: {label}", then the terms) as a `<div>`, and still returns `null` when no spot is open.

- [ ] **Step 1: Write the failing unit tests**

```ts
it("draws taken founding spots first and clamps the count", () => {
  expect(foundingSlotStates(3, 3)).toEqual(["open", "open", "open"]);
  expect(foundingSlotStates(1, 3)).toEqual(["taken", "taken", "open"]);
  expect(foundingSlotStates(0, 3)).toEqual(["taken", "taken", "taken"]);
  expect(foundingSlotStates(5, 3)).toEqual(["open", "open", "open"]);
  expect(foundingSlotStates(-1, 3)).toEqual(["taken", "taken", "taken"]);
});
```

- [ ] **Step 2: Write the failing e2e tests**

```ts
test("the path is a three-step timeline with the Sprint as the dark feature panel", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".su-path > li")).toHaveCount(3);
  const sprintPanel = page.locator(".su-step-feature");
  await expect(sprintPanel).toHaveCSS("background-color", "rgb(11, 18, 32)");
  await expect(sprintPanel.locator(".su-price")).toContainText("$3,000");
  await expect(sprintPanel.locator(".su-pill")).toHaveCount(6);
});

test("founding spots: one circle for each spot, and the amber block names the open count", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".su-slots > *")).toHaveCount(3);
  await expect(page.locator(".su-founding-block").first()).toContainText("spots open");
});
```

- [ ] **Step 3: Run both.** Expected: FAIL.
- [ ] **Step 4: Implement `foundingSlotStates`.**
- [ ] **Step 5: Rebuild `OfferPath`** per the mockup's `<!-- One path -->` to `<!-- Extras -->` blocks: rail with 48px numbered nodes and a 2px line; step 1 a light card; step 2 `su-step-feature` (ink panel, large price, `su-pill` deliverables with amber checks, guarantee row with a shield icon, `<FoundingTerm variant="block" />`); step 3 a white card with a 2px ink border and the Sprint-credit row; extras with dashed borders. When `foundingOffer` is null the guarantee row takes the full width.
- [ ] **Step 6: Rebuild `FoundingClients`** per the `<!-- Founding clients -->` block: the amber side holds the heading, `.su-slots` (one circle for each `foundingSlotStates()` entry; open = dashed ring with `aria-label="Spot N, open"`, taken = solid ink disc with `aria-label="Spot N, taken"`) and the label; the white side holds the terms and the Sprint credit. The section still returns nothing when `foundingOffer` is null.
- [ ] **Step 7: Rebuild the price blocks** on both service pages as `su-price-panel`: ink panel, large figure, `<FoundingTerm variant="block" />`, then the guarantee and credit rows (Sprint page) or the credit row (Fractional AI Lead page).
- [ ] **Step 8: Run** `npm test` and the spec. Expected: PASS.
- [ ] **Step 9: Commit** `feat(restyle): timeline path, dark price panels, founding ticket`

### Task 6: About, case study, objections, final call

**Files:**
- Modify: `src/components/startup/About.tsx`, `CaseStudy.tsx`, `Objections.tsx`, `FinalCta.tsx`, `src/components/startup/startup.css`, `src/components/shared-sections.css` (only rules scoped under a new `.su-objections` wrapper, because the small-business FAQ shares `wf-faq-*`)
- Test: `e2e/restyle.spec.ts`

**Interfaces:**
- `FinalCta` gains `highlight?: string` (same behaviour as `PageHero`); the home page passes `"20 minutes"`. It renders `<BookCallButton size="large" tone="amber" />`.
- `CaseStudy` keeps its `alt` prop for compatibility but always renders the dark band.

- [ ] **Step 1: Write the failing tests**

```ts
test("dark bands: the case study and the final call", async ({ page }) => {
  await page.goto("/");
  for (const sel of [".su-case-band", ".su-cta"]) {
    await expect(page.locator(sel)).toHaveCSS("background-color", "rgb(11, 18, 32)");
  }
  await expect(page.locator(".su-case-band .su-case > *")).toHaveCount(3);
  await expect(page.locator(".su-cta a[href*='calendly']")).toHaveCSS("background-color", "rgb(245, 158, 11)");
});

test("about shows the role line without a job title", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#about .su-roles > li")).toHaveText(["Early engineer", "Tech lead", "AI in production"]);
  await expect(page.locator("body")).not.toContainText(/staff/i);
});
```

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Restyle each section** per its mockup block: About (4:5 ink photo tile with an amber offset block, `<ol class="su-roles">` pills with arrows drawn in CSS), Case study (ink band, three numbered cards, amber border and number on the result card, "about two weeks" in `su-hl`), Objections (heading left, accordion right, round ink plus icon that rotates 45° when open; the first item is NOT open by default), Final call (ink band with the grid, heading `clamp(2.4rem, 6vw, 4.6rem)`, left-aligned).
- [ ] **Step 4: Run** the spec and `e2e/navigation.spec.ts`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(restyle): about, case study band, objections, final call`

### Task 7: Remaining service-page sections

**Files:**
- Modify: `src/components/AiStrategySprint.tsx`, `src/components/FractionalAiLead.tsx`, `src/components/startup/startup.css`

- [ ] **Step 1: Read both pages in the browser** (`npm run dev`) at 1280px and 375px.
- [ ] **Step 2: Bring every section not yet touched** ("Who it's for", extras, any retainer-only section) to the new rhythm: left-aligned `su-title-left` headings, the new card radius, dashed extras as on the home page. Light and grey grounds alternate between the dark hero, the dark price panel, the dark case study and the dark final call, so no two dark bands touch.
- [ ] **Step 3: Run** `npx playwright test e2e/restyle.spec.ts e2e/seo.spec.ts e2e/prerender.spec.ts`. Expected: PASS.
- [ ] **Step 4: Commit** `feat(restyle): service pages follow the new section rhythm`

### Task 8: Motion, baselines, docs, full checks

**Files:**
- Modify: `src/components/startup/startup.css`, `CLAUDE.md`, `docs/design/color-themes.md` (add the dark-surface tokens)
- Test: `e2e/restyle.spec.ts`, `e2e/__screenshots__/**`

- [ ] **Step 1: Write the test** (it must pass before and after the motion CSS; it guards the fallback)

```ts
for (const route of STARTUP) {
  test(`every section is visible without scroll animation: ${route}`, async ({ page }) => {
    await page.goto(route);
    for (const section of await page.locator("main section").all()) {
      expect(await section.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    }
  });
}
```

- [ ] **Step 2: Add motion.** Hover lift on `.su-icon-card` and `.su-btn`. Fade-up on `.su-section > .container` with `animation-timeline: view()`, inside `@supports (animation-timeline: view())` AND `@media (prefers-reduced-motion: no-preference)`. The base rule sets no opacity.
- [ ] **Step 3: Run** the spec. Expected: PASS (the Playwright context uses reduced motion).
- [ ] **Step 4: Update `CLAUDE.md`:** fonts are self-hosted through `next/font`; the dark-surface tokens; `BookCallButton` tone; `foundingSlotStates`; the mockup file.
- [ ] **Step 5: Run the definition of done:** `npm test` → typecheck → lint → `rm -rf .next/dev && npm run build` → `npx playwright test e2e/visual.spec.ts --update-snapshots=all` → `npm run e2e`. Look at the new `home.png`, `services--*.png`, one small-business page and `terms.png` for desktop and mobile before the commit.
- [ ] **Step 6: Commit** `feat(restyle): motion, new visual baselines, docs`
- [ ] **Step 7: Sync** the spec and this plan to the vault folder `…/dev-vault/projects/paradigm/consulting-website/docs/superpowers/`.
