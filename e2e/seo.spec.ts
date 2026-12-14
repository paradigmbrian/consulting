import { test, expect } from "@playwright/test";
import { homeRouteSeo } from "../src/lib/seo";
import { demoRoutes, pageRoutes } from "./routes";

test.skip(({ viewport }) => viewport?.width !== 1280, "desktop project only");

const ORIGIN = "https://paradigmshiftdev.io";

for (const route of [...pageRoutes, ...demoRoutes]) {
  test(`head metadata: ${route}`, async ({ page }) => {
    await page.goto(route);
    // The active campaign's own URL is a copy of "/"; the other home is noindex.
    const { canonical: canonicalPath, noindex } = homeRouteSeo(route);
    const canonical = canonicalPath === "/" ? ORIGIN : `${ORIGIN}${canonicalPath}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(noindex ? 1 : 0);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{70,}/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new RegExp(`^${ORIGIN}/og/.+\\.png$`),
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
  });
}

test("structured data by page type", async ({ page }) => {
  const typesOn = async (route: string): Promise<string[]> => {
    await page.goto(route);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    return blocks.map((b) => JSON.parse(b)["@type"] as string).sort();
  };

  const smbHome = ["FAQPage", "Organization", "Person", "Service", "WebSite"];
  expect(await typesOn("/")).toEqual(smbHome);
  expect(await typesOn("/startups")).toEqual(["FAQPage", "Organization", "Person", "WebSite"]);
  for (const offer of ["/lead-leak-check", "/lead-catch-setup", "/watch-plan"]) {
    expect(await typesOn(offer)).toEqual(["Organization", "Service", "WebSite"]);
  }
  expect(await typesOn("/services/ai-strategy-sprint")).toEqual([
    "Organization", "Service", "WebSite",
  ]);
  expect(await typesOn("/services/fractional-ai-lead")).toEqual([
    "Organization", "Service", "WebSite",
  ]);
  expect(await typesOn("/small-business")).toEqual(smbHome);
  expect(await typesOn("/small-business/missed-call-text-back")).toEqual([
    "BreadcrumbList", "FAQPage", "Organization", "Service", "WebSite",
  ]);
  expect(await typesOn("/small-business/missed-call-text-back/demo")).toEqual([
    "BreadcrumbList", "Organization", "WebSite",
  ]);
});
