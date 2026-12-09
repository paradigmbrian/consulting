import { test, expect } from "@playwright/test";

// The first real post. A draft until Brian publishes it (January 2027), so it
// is tested here, in the BLOG_DRAFTS=1 build, like the style guide.

const POST = "/blog/2027-ai-checklist";
const ORIGIN = "https://paradigmshiftdev.io";

test("the draft shows its banner, hero, graphics, diagram and callout in order", async ({ page }) => {
  await page.goto(POST);
  await expect(page.locator(".post-banner")).toContainText("DRAFT");
  await expect(page.locator("h1")).toHaveText(
    "The 2027 AI checklist for founders: 12 things to get clear before you spend more on AI",
  );

  const body = page.locator(".post-body");
  const hero = body.locator("> figure.post-figure").first();
  await expect(hero.locator("img")).toHaveAttribute("alt", /^The 2027 AI checklist for founders: 12 items in four groups/);
  await expect(hero.locator("a")).toHaveAttribute("href", `${POST}/checklist.png`);

  // The napkin math sits between item 7 and item 8; the diagram between 9 and 10.
  const order = await body.evaluate((el) =>
    [...el.children].flatMap((child) => {
      if (child.matches("h3")) return [child.id.split("-")[0]];
      if (child.matches("figure.post-figure") && child.querySelector('img[alt^="Example napkin math"]')) return ["napkin"];
      if (child.matches("figure.post-diagram")) return ["diagram"];
      if (child.matches(".post-callout")) return ["callout"];
      if (child.matches(".post-cta")) return ["cta"];
      return [];
    }),
  );
  expect(order).toEqual(["1", "2", "3", "4", "5", "6", "7", "napkin", "8", "9", "diagram", "10", "11", "12", "callout"]);

  await expect(body.locator("figure.post-figure figcaption")).toHaveText(
    "Made-up numbers. The math is easy. Doing it is the part most teams skip.",
  );
  await expect(body.locator("figure.post-diagram figcaption")).toHaveText(
    "Every call, logged once, feeds the cost breakdown, the quality checks and the alerts.",
  );
  await expect(body.locator(".post-callout-tip .post-callout-title")).toHaveText("Where to start");
  // One scorecard box, at the end.
  await expect(page.locator(".post-cta")).toHaveCount(1);
  await expect(page.locator(".post-foot .post-cta")).toHaveCount(1);
});

test("the diagram is inline SVG: left to right on a wide screen, top to bottom on a phone", async ({ page, viewport }) => {
  await page.goto(POST);
  await expect(page.locator(".post-diagram svg")).toHaveCount(2);
  const phone = viewport?.width === 375;
  await expect(page.locator(".post-diagram-stacked")).toBeVisible({ visible: phone });
  await expect(page.locator(".post-diagram-across")).toBeVisible({ visible: !phone });
  if (phone) {
    const fits = await page.locator(".post-diagram-scroll").evaluate((el) => el.scrollWidth <= el.clientWidth);
    expect(fits, "the stacked diagram needs no sideways scroll").toBe(true);
  }
});

test("no sideways page scroll, and the images open at full size", async ({ page }) => {
  await page.goto(POST);
  await page.waitForLoadState("networkidle");
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBe(clientWidth);
  for (const file of ["checklist.png", "napkin-math.png", "checklist-wide.png", "checklist-portrait.png"]) {
    expect((await page.request.get(`${POST}/${file}`)).status(), file).toBe(200);
  }
  // The graphics' source templates are never published.
  expect((await page.request.get(`${POST}/_source/render.ts`)).status()).toBe(404);
});

test("the social image is the checklist, and the head is complete", async ({ page }) => {
  await page.goto(POST);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", `${ORIGIN}${POST}/checklist-wide.png`);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", `${ORIGIN}${POST}/checklist-wide.png`);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", ORIGIN + POST);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const html = (await page.content()).toLowerCase();
  expect(html).not.toContain("staff");
  expect(html).not.toContain("—");
});
