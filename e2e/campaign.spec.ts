import { test, expect, type Page } from "@playwright/test";
import { activeCampaign } from "../src/data/campaign";
import { demoRoutes, pageRoutes } from "./routes";

// The campaign switch (src/data/campaign.ts). The site holds two campaigns; the
// active one owns "/", the shared pages and the 404. Pages of a campaign keep
// that campaign's header and footer whichever one is active.
test.skip(({ viewport }) => viewport?.width !== 1280, "desktop project only");

const ORIGIN = "https://paradigmshiftdev.io";
const LEAD_CALL = "https://calendly.com/brian-paradigmshiftdev/free-20-minute-lead-call";
const STRATEGY_CALL = "https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min";

const SMB_NAV = ["Lead Leak Check", "Setup", "Watch Plan", "Demos", "About"];
const STARTUP_NAV = ["Sprint", "Fractional AI Lead", "About"];

const headerLinks = (page: Page) => page.locator(".site-header-link").allTextContents();
const headerCall = (page: Page) => page.locator(".site-header-cta");

test("the committed switch is the small business campaign", () => {
  expect(activeCampaign).toBe("smb");
});

for (const path of ["/", "/small-business", "/lead-leak-check", "/small-business/tool-sync", "/terms", "/privacy", "/blog"]) {
  test(`small business header and footer: ${path}`, async ({ page }) => {
    await page.goto(path);
    expect(await headerLinks(page)).toEqual(SMB_NAV);
    await expect(headerCall(page)).toHaveAttribute("href", LEAD_CALL);
    await expect(headerCall(page)).toContainText("Book a free 20-minute call");
    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("Lead capture for Texas contractors, from an engineer who ships it.");
    await expect(footer.getByRole("link", { name: "For startups" })).toHaveAttribute("href", "/startups");
    await expect(footer.getByRole("link", { name: /Scorecard/ })).toHaveCount(0);
  });
}

for (const path of ["/startups", "/services/ai-strategy-sprint", "/services/fractional-ai-lead", "/scorecard"]) {
  test(`startup header and footer: ${path}`, async ({ page }) => {
    await page.route("https://tally.so/**", (r) => r.abort());
    await page.goto(path);
    expect(await headerLinks(page)).toEqual(STARTUP_NAV);
    await expect(headerCall(page)).toHaveAttribute("href", STRATEGY_CALL);
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("link", { name: "For small businesses" })).toHaveAttribute(
      "href",
      "/small-business",
    );
    await expect(footer.getByRole("link", { name: "Free AI Scorecard" })).toHaveAttribute("href", "/scorecard");
  });
}

test("the two homes: one is indexed at '/', the copies are not in the way", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Catch the calls and leads you miss · Paradigm Shift");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", ORIGIN);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);

  // The active campaign's own URL is a copy of "/": it points there.
  await page.goto("/small-business");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", ORIGIN);

  // The other campaign's home stays live and out of search.
  const response = await page.goto("/startups");
  expect(response?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${ORIGIN}/startups`);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(`<loc>${ORIGIN}</loc>`);
  expect(sitemap).not.toContain(`<loc>${ORIGIN}/startups</loc>`);
  expect(sitemap).not.toContain(`<loc>${ORIGIN}/small-business</loc>`);
  for (const path of ["/lead-leak-check", "/lead-catch-setup", "/watch-plan", "/small-business/tool-sync", "/terms"]) {
    expect(sitemap).toContain(`<loc>${ORIGIN}${path}</loc>`);
  }
  // The switch controls indexing: the startup pages stay live, out of search.
  for (const path of ["/services/ai-strategy-sprint", "/services/fractional-ai-lead", "/scorecard"]) {
    expect(sitemap).not.toContain(`<loc>${ORIGIN}${path}</loc>`);
    await page.route("https://tally.so/**", (r) => r.abort());
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  for (const path of ["/lead-leak-check", "/small-business/tool-sync", "/terms", "/privacy"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  }
  await page.goto("/");
  await expect(page.getByRole("banner").getByRole("link", { name: "Demos" })).toHaveAttribute("href", "/#demos");
});

test("the footer crosses to the other campaign without a reload", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => Boolean((window as unknown as { next?: unknown }).next));
  await page.evaluate(() => {
    (window as unknown as { __marker?: string }).__marker = "alive";
  });
  await page.getByRole("contentinfo").getByRole("link", { name: "For startups" }).click();
  await expect(page).toHaveURL("/startups");
  expect(await headerLinks(page)).toEqual(STARTUP_NAV);
  expect(await page.evaluate(() => (window as unknown as { __marker?: string }).__marker)).toBe("alive");
});

test("every page and demo answers 200", async ({ request }) => {
  for (const route of [...pageRoutes, ...demoRoutes]) {
    expect((await request.get(route)).status(), route).toBe(200);
  }
});

test("the 404 page wears the active campaign's header", async ({ page }) => {
  await page.goto("/no-such-page");
  expect(await headerLinks(page)).toEqual(SMB_NAV);
});
