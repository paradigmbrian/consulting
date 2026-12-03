import { expect, test } from "@playwright/test";

const CALL = "https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min";
const STRIPE = "https://buy.stripe.com/4gMdR86bR6JQ3db0Lfbsc04";

test("founding spots are one line, not one line for each spot", async ({ page }) => {
  await page.goto("/");
  const ticket = page.locator(".su-ticket");
  await expect(ticket.locator(".su-ticket-label")).toHaveText("3 founding spots open.");
  await expect(ticket).not.toContainText(/Spot \d, (open|taken)/);
  // No numbered circles: the line is the only count.
  await expect(ticket.locator(".su-slots, .su-slot")).toHaveCount(0);
});

for (const path of ["/", "/services/ai-strategy-sprint"]) {
  test(`the 90-minute session on ${path} is paid first on Stripe`, async ({ page }) => {
    await page.goto(path);
    const session = page.locator(".su-extra", { hasText: "90-minute AI Strategy Session, $500" });
    await expect(session).toHaveCount(1);
    const button = session.getByRole("link", { name: "Pay & book a session ($500)" });
    await expect(button).toHaveAttribute("href", STRIPE);
    // Same tab: no target attribute.
    await expect(button).not.toHaveAttribute("target", /.*/);
    await expect(session).toContainText("Pay first, then pick your time on the next screen.");
    // The session is not the free call.
    await expect(session.locator("a[href*='calendly']")).toHaveCount(0);
  });

  test(`every other call link on ${path} still goes to the 20-minute call`, async ({ page }) => {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href*='calendly.com']")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThan(2);
    for (const href of hrefs) expect(href).toBe(CALL);
    await expect(page.locator("a[href*='buy.stripe.com']")).toHaveCount(1);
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
