import { test, expect } from "@playwright/test";

// The /scorecard page embeds a Tally form. These tests never load Tally itself:
// a real load is slow, and a submission would start a real email flow.
const TALLY = "https://tally.so/**";

test.beforeEach(async ({ page }) => {
  await page.route(TALLY, (route) => route.abort());
});

test("the scorecard page loads directly, with its headline, the form frame and the privacy link", async ({
  page,
}) => {
  const response = await page.goto("/scorecard");
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText(
    "Is your startup's AI helping, or just costing money?",
  );
  await expect(page.locator(".su-hero")).toContainText("Free · 5 minutes");
  await expect(page.locator("main .su-icon-card")).toHaveCount(3);

  const frame = page.locator("iframe[title='The Startup AI Scorecard']");
  await expect(frame).toHaveCount(1);
  await expect(frame).toHaveAttribute(
    "data-tally-src",
    "https://tally.so/embed/Z96Ggy?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1",
  );
  await expect(page.locator("main a[href='/privacy']")).toHaveCount(1);
  await expect(page.locator("main a[href*='calendly.com']")).toHaveText(
    "Book a 20-minute AI strategy call",
  );
  await expect(page.locator("body")).not.toContainText(/staff/i);
});

test("the scorecard page asks Tally for the embed script", async ({ page }) => {
  const asked = page.waitForRequest("https://tally.so/widgets/embed.js");
  await page.goto("/scorecard");
  await asked;
});

test("the scorecard page has no sideways scroll on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/scorecard");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("the home hero, the Sprint page and the footer link to the scorecard", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.locator(".su-hero").getByRole("link", {
      name: "Not ready for a call? Score your startup's AI in 5 minutes →",
    }),
  ).toHaveAttribute("href", "/scorecard");
  await expect(
    page.locator("footer nav").getByRole("link", { name: "Free AI Scorecard" }),
  ).toHaveAttribute("href", "/scorecard");

  await page.goto("/services/ai-strategy-sprint");
  const sprintLink = page.locator("main").getByRole("link", {
    name: "Not sure you need a Sprint? Take the free scorecard first →",
  });
  await expect(sprintLink).toHaveAttribute("href", "/scorecard");
  await sprintLink.click();
  await expect(page).toHaveURL(/\/scorecard$/);
  // The form frame is also there after a client-side navigation.
  await expect(page.locator("iframe[title='The Startup AI Scorecard']")).toHaveCount(1);
});
