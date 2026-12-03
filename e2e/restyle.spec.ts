import { test, expect } from "@playwright/test";

// The restyle (docs/superpowers/specs/2026-12-03-site-restyle-design.md).
// The privacy policy says the site loads nothing from a third party.
test("the home page asks no other host for anything", async ({ page }) => {
  const hosts = new Set<string>();
  page.on("request", (r) => hosts.add(new URL(r.url()).host));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect([...hosts]).toEqual([new URL(page.url()).host]);
});

test("headings use the display face and body text uses Inter", async ({ page }) => {
  await page.goto("/");
  const family = (sel: string) =>
    page.locator(sel).first().evaluate((el) => getComputedStyle(el).fontFamily);
  expect(await family("h1")).toMatch(/Space Grotesk/i);
  expect(await family("main p")).toMatch(/Inter/i);
});
