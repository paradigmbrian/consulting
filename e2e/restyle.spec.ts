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

const STARTUP = ["/", "/services/ai-strategy-sprint", "/services/fractional-ai-lead"];
const INK = "rgb(11, 18, 32)";
const AMBER = "rgb(245, 158, 11)";

test("the header is dark and its button is amber", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("header")).toHaveCSS("background-color", INK);
  await expect(page.locator("header a[href*='calendly']")).toHaveCSS("background-color", AMBER);
});

test("keyboard focus shows a ring on the dark header", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(
    () => getComputedStyle(document.activeElement!).outlineStyle,
  );
  expect(outline).not.toBe("none");
});

for (const route of STARTUP) {
  test(`hero: dark ground, one card, amber button, no sideways scroll at 375px: ${route}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(route);
    const hero = page.locator(".home-hero");
    await expect(hero).toHaveCSS("background-color", INK);
    await expect(hero.locator(".su-hero-card")).toHaveCount(1);
    await expect(hero.locator("a[href*='calendly']")).toHaveCSS("background-color", AMBER);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("the home hero card lists the six Sprint deliverables and the fact strip has four facts", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".su-hero-card li")).toHaveCount(6);
  await expect(page.locator(".su-facts > *")).toHaveCount(4);
  await expect(page.locator("h1")).toHaveText(
    "Get your startup's AI strategy in line, from an engineer who ships it.",
  );
});

test("the four pains are numbered icon cards", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator(".su-problems .su-icon-card");
  await expect(cards).toHaveCount(4);
  await expect(cards.first().locator("svg")).toHaveCount(1);
  await expect(cards.nth(3)).toContainText("04");
});

test("the path is a three-step timeline with the Sprint as the dark feature panel", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".su-path > li")).toHaveCount(3);
  const sprintPanel = page.locator(".su-step-feature");
  await expect(sprintPanel).toHaveCSS("background-color", INK);
  await expect(sprintPanel.locator(".su-price")).toContainText("$3,000");
  await expect(sprintPanel.locator(".su-pill")).toHaveCount(6);
});

test("founding spots: one circle for each spot, and the amber block names the open count", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".su-slots > *")).toHaveCount(3);
  await expect(page.locator(".su-founding-block").first()).toContainText("spots open");
});

test("dark bands: the case study and the final call", async ({ page }) => {
  await page.goto("/");
  for (const sel of [".su-case-band", ".su-cta"]) {
    await expect(page.locator(sel)).toHaveCSS("background-color", INK);
  }
  await expect(page.locator(".su-case-band .su-case > *")).toHaveCount(3);
  await expect(page.locator(".su-cta a[href*='calendly']")).toHaveCSS("background-color", AMBER);
});

test("about shows the role line without a job title", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#about .su-roles > li")).toHaveText([
    "Early engineer",
    "Tech lead",
    "AI in production",
  ]);
  await expect(page.locator("body")).not.toContainText(/staff/i);
});

// Browsers without scroll-driven animation, and visitors who ask for less
// motion, must still see every section.
for (const route of STARTUP) {
  test(`every section is visible without scroll animation: ${route}`, async ({ page }) => {
    await page.goto(route);
    for (const section of await page.locator("main section").all()) {
      expect(await section.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    }
  });
}
