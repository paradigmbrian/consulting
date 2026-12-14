import { test, expect, type Page } from "@playwright/test";

// One viewport is enough: this checks the client router, not the layout.
test.skip(({ viewport }) => viewport?.width !== 1280, "desktop project only");

/** The client bundle sets `window.next` when the app boots, so Links are live. */
async function waitForHydration(page: Page): Promise<void> {
  await page.waitForFunction(() => Boolean((window as unknown as { next?: unknown }).next));
}

test("next/link navigates in the browser, without reloading the document", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("/startups");
  await waitForHydration(page);

  // Survives a client-side navigation; a full document load would wipe it.
  await page.evaluate(() => {
    (window as unknown as { __clientNavMarker?: string }).__clientNavMarker = "alive";
  });

  await page.getByRole("banner").getByRole("link", { name: "Sprint", exact: true }).click();
  await expect(page).toHaveURL("/services/ai-strategy-sprint");
  await expect(page.locator("h1")).toHaveText(
    "Know what your AI costs per customer, whether it's working, and what to build next.",
  );
  expect(
    await page.evaluate(() => (window as unknown as { __clientNavMarker?: string }).__clientNavMarker),
  ).toBe("alive");

  // The other campaign is off the header; the footer still reaches it.
  await waitForHydration(page);
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "For small businesses" })
    .click();
  await expect(page).toHaveURL("/small-business");
  await expect(page.locator("h1")).toHaveText(
    "Catch the calls and leads you miss while you're on a job",
  );
  expect(
    await page.evaluate(() => (window as unknown as { __clientNavMarker?: string }).__clientNavMarker),
  ).toBe("alive");

  await waitForHydration(page);
  await page.getByRole("main").getByRole("link", { name: /Missed-Call Text-Back/ }).click();
  await expect(page).toHaveURL("/small-business/missed-call-text-back");
  await expect(page.locator("h1")).toHaveText("A missed call doesn't wait for you to call back");

  expect(errors).toEqual([]);
});

test("the header and every startup page carry the one call to action", async ({ page }) => {
  const label = "Book a 20-minute AI strategy call";
  for (const route of ["/startups", "/services/ai-strategy-sprint", "/services/fractional-ai-lead"]) {
    await page.goto(route);
    const header = page.getByRole("banner").getByRole("link", { name: label });
    await expect(header).toHaveAttribute("href", /^https:\/\/calendly\.com\//);
    // The hero and the final CTA.
    await expect(page.getByRole("main").getByRole("link", { name: label })).toHaveCount(2);
  }
});

test("the home page has an About section and no form", async ({
  page,
}) => {
  await page.goto("/startups");
  await expect(page.locator("#about")).toContainText("Who you’ll work with");
  await expect(page.locator("#about")).toContainText("10 years at startups");
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.getByRole("banner").getByRole("link", { name: "About" })).toHaveAttribute(
    "href",
    "/startups#about",
  );
});
