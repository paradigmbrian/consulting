import { expect, test } from "@playwright/test";

const CALL = "https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min";

test("founding spots are one line, not one line for each spot", async ({ page }) => {
  await page.goto("/");
  const ticket = page.locator(".su-ticket");
  await expect(ticket.locator(".su-ticket-label")).toHaveText("3 founding spots open.");
  await expect(ticket).not.toContainText(/Spot \d, (open|taken)/);
  // The circles stay as decoration, hidden from screen readers.
  await expect(ticket.locator(".su-slots")).toHaveAttribute("aria-hidden", "true");
});

for (const path of ["/", "/services/ai-strategy-sprint"]) {
  test(`the 90-minute session on ${path} has a "Book a session" button to the call`, async ({
    page,
  }) => {
    await page.goto(path);
    const session = page.locator(".su-extra", { hasText: "90-minute AI Strategy Session, $500" });
    await expect(session).toHaveCount(1);
    const button = session.getByRole("link", { name: "Book a session" });
    await expect(button).toHaveAttribute("href", CALL);
    await expect(button).toHaveAttribute("target", "_blank");
  });
}

test("the session button does not push the page sideways at 375px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const path of ["/", "/services/ai-strategy-sprint"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  }
});
