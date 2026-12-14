import { expect, test } from "@playwright/test";

const CALL = "https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min";
const SESSION = "https://buy.stripe.com/fZu3cugQv6JQ4hf9hLbsc06";

for (const path of ["/startups", "/services/ai-strategy-sprint"]) {
  test(`the 90-minute session on ${path} is paid first on Stripe`, async ({ page }) => {
    await page.goto(path);
    const session = page.locator(".su-extra", { hasText: "90-minute AI Strategy Session, $750" });
    await expect(session).toHaveCount(1);
    const button = session.getByRole("link", { name: "Pay & book a session ($750)" });
    await expect(button).toHaveAttribute("href", SESSION);
    // Same tab: no target attribute.
    await expect(button).not.toHaveAttribute("target", /.*/);
    await expect(session).toContainText("Pay first, then pick your time on the next screen.");
    // The session is not the free call.
    await expect(session.locator("a[href*='calendly']")).toHaveCount(0);
  });
}

for (const path of ["/startups", "/services/ai-strategy-sprint", "/services/fractional-ai-lead"]) {
  test(`every call link on ${path} goes to the 20-minute call`, async ({ page }) => {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href*='calendly.com']")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href")));
    expect(hrefs.length).toBeGreaterThan(2);
    for (const href of hrefs) expect(href).toBe(CALL);
  });
}
