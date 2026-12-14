import { test, expect } from "@playwright/test";

// The privacy table must stack on a phone, never push the page wider.
for (const route of ["/terms", "/privacy"]) {
  test(`no horizontal page scroll: ${route}`, async ({ page }) => {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("the footer links the two legal pages side by side", async ({ page }) => {
  await page.goto("/");
  const links = page.locator("footer nav a");
  const labels = await links.allTextContents();
  const terms = labels.indexOf("Terms of Service");
  expect(terms).toBeGreaterThan(-1);
  expect(labels[terms + 1]).toBe("Privacy Policy");
  await links.nth(terms + 1).click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.locator("h1")).toHaveText("Privacy Policy");
});

test("the terms page links to the privacy policy", async ({ page }) => {
  await page.goto("/terms");
  await expect(page.locator("main a[href='/privacy']")).toHaveCount(1);
});

test("the terms carry the small business services (14 Dec 2026)", async ({ page }) => {
  await page.goto("/terms");
  await expect(page.locator(".tm-intro")).toContainText(
    "AI and automation services for startups and small businesses",
  );
  const section = page.locator("#small-business");
  await expect(section.locator("h3")).toHaveText([
    "Lead Leak Check: $500",
    "Lead Catch Setup: $1,500 fixed",
    "Watch Plan: $300 a month",
    "Team AI Session: $1,200",
  ]);
  await expect(section).toContainText("credited in full toward a Lead Catch Setup signed within 60 days");
  await expect(section).toContainText("Full refund on written request within 30 days of payment");
  await expect(section).toContainText("live within 30 days, or work continues at no charge");
  await expect(section).toContainText("We do not guarantee business results");
  await expect(section).toContainText("A signed agreement is required before work starts");
  await expect(section).toContainText("Cancel before the next billing date");
  await expect(section).toContainText("does not include on-call or emergency support");
  // Every startup section is still there.
  await expect(page.locator("#services h3").first()).toHaveText("14-Day AI Strategy Sprint: $4,500 fixed");
});

test("the privacy policy covers client systems (14 Dec 2026)", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page.locator(".tm-intro")).toContainText("startups and small businesses");
  await expect(page.locator("#client-systems")).toContainText(
    "never use them to train AI or contact the client's customers",
  );
  await expect(page.locator(".tm-updated")).toHaveText("Last updated: December 14, 2026");
});
