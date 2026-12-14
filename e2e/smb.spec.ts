import { test, expect, type Page } from "@playwright/test";
import { pains, smbFaq, wontDo } from "../src/data/smbHome";
import { demoRoutes } from "./routes";

// The small business campaign (handoff of 14 Dec 2026). Prices, Stripe links,
// the call link and the copy rules are Brian's; the tests pin them.
const LEAD_CALL = "https://calendly.com/brian-paradigmshiftdev/free-20-minute-lead-call";
const CHECK_PAY = "https://buy.stripe.com/28EcN46bRb0615365zbsc09";
const HOMES = ["/", "/small-business"];
const OFFER_PAGES = ["/lead-leak-check", "/lead-catch-setup", "/watch-plan"];
const DEMOS = ["Missed-Call Text-Back", "Review Generation"];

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
      await expect(main.locator("a[href='/small-business/automated-quoting']")).toHaveCount(0);

      const about = main.locator("#about");
      await expect(about).toContainText("I'm Brian");
      await expect(about.locator("img")).toHaveCount(0);
      await expect(about.getByRole("link", { name: "Read the case study" })).toHaveAttribute(
        "href",
        "/startups#case-study",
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
