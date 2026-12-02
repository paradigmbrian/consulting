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
