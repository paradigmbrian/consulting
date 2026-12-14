import { test, expect, type Page } from "@playwright/test";
import { pains, smbFaq, wontDo } from "../src/data/smbHome";
import { demoRoutes } from "./routes";

// The small business campaign (handoff of 14 Dec 2026). Prices, Stripe links,
// the call link and the copy rules are Brian's; the tests pin them.
const LEAD_CALL = "https://calendly.com/brian-paradigmshiftdev/free-20-minute-lead-call";
const CHECK_PAY = "https://buy.stripe.com/3cI5kCbwb1pwcNLdy1bsc0c";
const HOMES = ["/", "/small-business"];
const OFFER_PAGES = ["/lead-leak-check", "/lead-catch-setup", "/watch-plan"];
const DEMOS = ["Text back the calls you miss", "Ask every customer for a review"];

// Words that belong to the startup campaign, and wording Brian has ruled out.
const FORBIDDEN =
  /founder|\bCTO\b|\bboard\b|Series [AB]|\bstaff\b|—|10\+|24\/7|AI employee|never miss a call/i;

const desktopOnly = ({ viewport }: { viewport: { width: number } | null }) => viewport?.width !== 1280;

test.describe("content", () => {
  test.skip(desktopOnly, "desktop project only");

  for (const path of HOMES) {
    test(`the small business home at ${path}`, async ({ page }) => {
      await page.goto(path);
      const main = page.getByRole("main");
      await expect(page.locator("h1")).toHaveText(
        "Catch the calls and leads you miss while you're on a job",
      );
      await expect(main.locator(".smb-pain")).toHaveCount(4);
      for (const pain of pains) await expect(main).toContainText(pain);

      const cards = main.locator(".smb-offer");
      await expect(cards).toHaveCount(3);
      await expect(cards.nth(0)).toContainText("$500");
      await expect(cards.nth(1)).toContainText("$1,500");
      await expect(cards.nth(2)).toContainText("$300");

      // Buy buttons: only the Check sells online while the two flags are off.
      const stripe = await main
        .locator("a[href^='https://buy.stripe.com/']")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
      expect(stripe).toEqual([CHECK_PAY, CHECK_PAY]);
      await expect(main.getByRole("link", { name: "Start the Check ($500)" })).toHaveCount(2);
      await expect(main.getByRole("link", { name: "Book a call to start" })).toHaveAttribute("href", LEAD_CALL);
      await expect(main.getByRole("link", { name: "Ask about the Watch Plan" })).toHaveAttribute(
        "href",
        LEAD_CALL,
      );
      await expect(main.locator(".smb-team-line")).toContainText("Team AI Session");
      await expect(main.locator(".smb-team-line")).toContainText("$1,200");

      for (const line of wontDo) await expect(main.locator(".smb-wont")).toContainText(line);

      // Two demos in rows, not nine cards (Brian, 14 Dec 2026).
      await expect(main.locator("#demos .smb-demo-title")).toHaveText(DEMOS);
      await expect(main.locator("#demos").getByRole("link", { name: "Try the demo" })).toHaveCount(2);
      await expect(main.locator("#demos")).toContainText("Asks every customer how the job went");
      // The row title is the link to the use-case page, and every repeated
      // link names its use case for a screen reader.
      const titles = main.locator("#demos .smb-demo-title a");
      await expect(titles).toHaveText(DEMOS);
      await expect(titles.first()).toHaveAttribute("href", "/small-business/missed-call-text-back");
      for (const name of DEMOS) {
        await expect(main.locator(`#demos a[aria-label="Try the demo: ${name}"]`)).toHaveCount(1);
        await expect(main.locator(`#demos a[aria-label="How it works: ${name}"]`)).toHaveCount(1);
      }
      // The add-ons are quiet: body colour, no underline until hover.
      const laterLink = main.locator("#demos .smb-later-list a").first();
      const style = await laterLink.evaluate((a) => {
        const cs = getComputedStyle(a);
        return { color: cs.color, line: cs.textDecorationLine, body: getComputedStyle(document.body).color };
      });
      expect(style.line).toBe("none");
      expect(style.color).toBe(style.body);
      if ((page.viewportSize()?.width ?? 0) >= 1200) {
        const box = await main.locator("#demos .smb-demos").boundingBox();
        expect(box?.width).toBeLessThanOrEqual(800);
      }
      await expect(main.locator("#demos")).toContainText("Welcome, paperwork, and scheduling handled");
      // The other seven are a plain list of add-ons, not cards.
      const later = main.locator("#demos .smb-later");
      await expect(later.locator("h3")).toHaveText("Later, once the basics work");
      await expect(later).toContainText(
        "Add-ons we can scope after your Setup is running. You approve every step.",
      );
      await expect(later.locator("li a")).toHaveText([
        "Bring back past customers",
        "Get paid without chasing",
        "Welcome new customers",
        "Your numbers, every week",
        "Stop typing jobs in twice",
        "Quotes drafted for you to approve",
        "Help your office plan the day",
      ]);
      await expect(main.locator(".aw-example-card")).toHaveCount(0);

      const about = main.locator("#about");
      await expect(about).toContainText("I'm Brian");
      await expect(about.locator("img")).toHaveCount(0);
      // Contractors are not sent to the startup case study (Brian, 14 Dec 2026).
      await expect(about).toContainText(
        "I track every call an AI makes. On one build, that found a change that cut cost per question by 76%.",
      );
      await expect(main.locator("a[href*='case-study']")).toHaveCount(0);
      // The hero card leads with what the buyer gets; the price is on the button.
      const card = main.locator(".smb-hero-card");
      await expect(card.locator(".smb-hero-card-headline")).toHaveText("Your own numbers in two weeks");
      await expect(card.getByRole("link", { name: "Start the Check ($500)" })).toHaveCount(1);
      await expect(main.locator(".smb-wont")).toContainText(
        "On calls and texts, the AI never quotes a price or books a job. You or your office do.",
      );
      await expect(page.locator("a[href*='linkedin.com/in/']")).toHaveCount(0);

      await expect(main.locator(".su-faq-item")).toHaveCount(smbFaq.length);
      expect(smbFaq).toHaveLength(7);
      await expect(main.locator(".su-cta h2")).toHaveText("Find out how many leads you're missing.");
      await expect(main.locator(".su-cta").getByRole("link", { name: "Book a free 20-minute call" })).toHaveAttribute(
        "href",
        LEAD_CALL,
      );
    });
  }

  for (const path of [...HOMES, ...OFFER_PAGES]) {
    test(`no startup wording and no ruled-out wording: ${path}`, async ({ page }) => {
      await page.goto(path);
      // The About paragraph is Brian's text and says where he worked ("at startups").
      const text = await page.getByRole("main").evaluate((main) => {
        const copy = main.cloneNode(true) as HTMLElement;
        copy.querySelector("#about")?.remove();
        // Structured data is not copy (its Person @id ends in "#founder").
        copy.querySelectorAll("script").forEach((s) => s.remove());
        return copy.textContent ?? "";
      });
      expect(text).not.toMatch(FORBIDDEN);
      expect(text).not.toMatch(/startup/i);
      const header = await page.getByRole("banner").textContent();
      expect(header).not.toMatch(/startup|Sprint|Scorecard/i);
    });
  }

  test("use-case pages and demos have no em dash and no '10+'", async ({ page }) => {
    // All nine pages stay live, linked from the home page or not.
    const pages = demoRoutes.map((route) => route.replace(/\/demo$/, ""));
    expect(pages).toHaveLength(9);
    for (const path of [...pages, ...demoRoutes]) {
      await page.goto(path);
      const text = (await page.locator("body").innerText()) ?? "";
      expect(text, path).not.toMatch(/—|10\+/);
    }
  });

  test("the missed-call demo quotes no price and books nothing", async ({ page }) => {
    await page.goto("/small-business/missed-call-text-back/demo");
    const count = page.locator(".demo-stage-count");
    for (let step = 1; step <= 6; step++) {
      await expect(count).toHaveText(`Step ${step} of 6`);
      const stage = await page.locator(".demo-content").innerText();
      expect(stage, `step ${step}`).not.toMatch(/\$\d|\bbooked\b|dispatch/i);
      if (step < 6) await page.getByRole("button", { name: "Next →" }).click();
    }
    await page.goto("/small-business/missed-call-text-back");
    await expect(page.getByRole("main")).not.toContainText(/\$189|books the job|Booked:/);
  });

  test("every use-case page ends with the three offers, not the old pitch", async ({ page }) => {
    for (const route of demoRoutes) {
      const path = route.replace(/\/demo$/, "");
      await page.goto(path);
      const main = page.getByRole("main");
      const steps = main.locator(".smb-step");
      await expect(steps, path).toHaveCount(3);
      await expect(steps.nth(0)).toContainText("Lead Leak Check · $500");
      await expect(steps.nth(1)).toContainText("Lead Catch Setup · $1,500");
      await expect(steps.nth(2)).toContainText("Watch Plan · $300");
      await expect(main).not.toContainText(
        /Why work with us|Discovery call|Handoff or hands-off|brittle no-code|Fixed scope/,
      );
    }
  });

  test("the reviews page has no draft, no gating and no statistics", async ({ page }) => {
    await page.goto("/small-business/review-generation");
    const main = page.getByRole("main");
    await expect(main).not.toContainText(/draft|97%|74%/i);
    // The link is in the first text, so a customer who never replies has it too.
    await expect(main).toContainText(
      "asks every customer how the job went, with your Google review link in the same text",
    );
    await expect(main).toContainText("g.page/r/summit-air");
    await expect(main).toContainText("Unhappy reply → owner alert today.");
    await expect(main).not.toContainText(/who replies|Send a one-tap/i);
  });

  test("the missed-call page says the text line is automatic", async ({ page }) => {
    await page.goto("/small-business/missed-call-text-back");
    const main = page.getByRole("main");
    await expect(main).toContainText("Hi, this is Summit Air & Plumbing's automatic text line.");
    await expect(main).toContainText(
      "Yes. The first text says it's an automatic text line, and every reply says a person will call back.",
    );
  });

  test("the reviews demo sends the link first, then only a thank-you", async ({ page }) => {
    await page.goto("/small-business/review-generation/demo");
    await expect(page.locator(".flow-node-label")).toHaveText([
      "Appointment done",
      "Request the review",
      "Read & route",
      "Thanks sent",
      "Unhappy: owner alerted",
      "Results",
    ]);
  });

  // Brian, 14 Dec 2026: three edits after the re-skins.
  test("scripted demos say they are examples, not real AI", async ({ page }) => {
    for (const route of demoRoutes) {
      await page.goto(route);
      await expect(page.locator(".demo-ai-chip"), route).toHaveText("Example demo");
      await expect(page.locator("body"), route).not.toContainText("Powered by real AI");
    }
  });

  test("the welcome use case promises no outage hours or panel clearance", async ({ page }) => {
    await page.goto("/small-business/new-customer-onboarding");
    const main = page.getByRole("main");
    await expect(main).toContainText("We'll confirm the timing and prep with you");
    await expect(main).not.toContainText(/6 to 8 hours|3 feet/);
  });

  test("the weekly report ends by flagging it for the owner", async ({ page }) => {
    await page.goto("/small-business/weekly-owner-reports/demo");
    await expect(page.locator(".flow-node-label").nth(4)).toHaveText("Flag it for the owner");
    await page.goto("/small-business/weekly-owner-reports");
    await expect(page.getByRole("main")).not.toContainText(/next week's report|next Monday's report/);
  });

  test("no use-case page or demo still shows another industry", async ({ page }) => {
    for (const route of demoRoutes) {
      for (const path of [route.replace(/\/demo$/, ""), route]) {
        await page.goto(path);
        const text = await page.locator("body").innerText();
        expect(text, path).not.toMatch(
          /Riverbend|Dental|Clearwater|\bPool\b|Evergreen|\bLawn\b|Guardian|\bPest\b|Tool-to-Tool|who replies|Send a one-tap|for startup founders/i,
        );
      }
    }
  });

  test("no page shows an old price or the old Check link", async ({ page }) => {
    for (const path of ["/", ...OFFER_PAGES, "/terms", "/small-business/missed-call-text-back"]) {
      await page.goto(path);
      const html = await page.content();
      expect(html, path).not.toMatch(/\$495|\$297|28EcN46bRb0615365zbsc09|8x26oG7fV3xE7tr65zbsc0b/);
    }
  });

  test("a use-case page has a plain name on the page and a search title in the head", async ({ page }) => {
    await page.goto("/small-business/missed-call-text-back");
    await expect(page).toHaveTitle("Missed Call Text Back for HVAC, Plumbing and Electrical");
    await expect(page.getByRole("main")).toContainText("Text back the calls you miss");
    await page.goto("/small-business/tool-sync");
    await expect(page).toHaveTitle("Job Software and Accounting Sync for Contractors");
    await page.goto("/small-business/automated-quoting");
    await expect(page).toHaveTitle("Quote Drafting for Contractors | Paradigm Shift");
    await page.goto("/small-business/missed-call-text-back/demo");
    await expect(page).toHaveTitle("Demo: Text back the calls you miss | Paradigm Shift");
  });

  test("a use-case page books the lead call", async ({ page }) => {
    await page.goto("/small-business/missed-call-text-back");
    const calls = page.getByRole("main").getByRole("link", { name: /Book a free 20-minute call/ });
    expect(await calls.count()).toBeGreaterThan(0);
    for (const link of await calls.all()) await expect(link).toHaveAttribute("href", LEAD_CALL);
    await expect(page.locator("a[href*='ai-strategy-call']")).toHaveCount(0);
  });

  const expectStart = async (page: Page, title: string) =>
    expect(page.getByRole("main").getByRole("heading", { level: 2, name: title })).toHaveCount(1);

  test("the Lead Leak Check page sells online", async ({ page }) => {
    await page.goto("/lead-leak-check");
    await expect(page.locator("h1")).toContainText("Lead Leak Check");
    const pay = page.getByRole("main").getByRole("link", { name: "Start the Check ($500)" });
    expect(await pay.count()).toBeGreaterThan(0);
    for (const link of await pay.all()) await expect(link).toHaveAttribute("href", CHECK_PAY);
    await expectStart(page, "What happens after you pay");
    await expect(page.locator(".smb-start")).toContainText(
      "After you pay, you'll pick a time for a 30-minute kickoff.",
    );
  });

  for (const [path, name, label] of [
    ["/lead-catch-setup", "Lead Catch Setup", "Book a call to start"],
    ["/watch-plan", "Watch Plan", "Ask about the Watch Plan"],
  ] as const) {
    test(`${path} starts with a call while its buy flag is off`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator("h1")).toContainText(name);
      const main = page.getByRole("main");
      const call = main.getByRole("link", { name: label });
      expect(await call.count()).toBeGreaterThan(0);
      for (const link of await call.all()) await expect(link).toHaveAttribute("href", LEAD_CALL);
      // The only buy button on the page is the Check's, in "The other steps".
      const stripe = await main
        .locator("a[href^='https://buy.stripe.com/']")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
      expect(stripe).toEqual([CHECK_PAY]);
      await expectStart(page, "How to start");
    });
  }
});

test.describe("on a phone", () => {
  test.skip(({ viewport }) => viewport?.width !== 375, "mobile project only");

  for (const path of ["/", ...OFFER_PAGES, "/small-business/missed-call-text-back"]) {
    test(`no sideways scroll at 375px: ${path}`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  for (const path of ["/", "/lead-leak-check", "/small-business/missed-call-text-back"]) {
    test(`header and footer links are at least 44px tall: ${path}`, async ({ page }) => {
      await page.goto(path);
      const heights = await page
        .locator("header a, footer a, .smb-later-list a")
        .evaluateAll((links) =>
          links.map((a) => ({ text: a.textContent, h: Math.round(a.getBoundingClientRect().height) })),
        );
      expect(heights.length).toBeGreaterThan(8);
      for (const link of heights) expect(link.h, String(link.text)).toBeGreaterThanOrEqual(44);
    });
  }

  test("the offer cards and the pain cards stack", async ({ page }) => {
    await page.goto("/");
    for (const selector of [".smb-offer", ".smb-pain"]) {
      const xs = await page
        .locator(selector)
        .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().x)));
      expect(new Set(xs).size, selector).toBe(1);
    }
  });
});
