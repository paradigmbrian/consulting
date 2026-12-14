import { expect, test } from "@playwright/test";

// The case study is the one piece of proof on the site. Its numbers come from
// Brian's own report; these tests pin the wording so no claim drifts.
const PAGES = ["/startups", "/services/ai-strategy-sprint", "/services/fractional-ai-lead"];

for (const path of PAGES) {
  test(`the case study on ${path} gives the measured result`, async ({ page }) => {
    await page.goto(path);
    const study = page.locator("section", {
      has: page.getByText("Case study", { exact: true }),
    });
    await expect(study).toHaveCount(1);
    await expect(study.locator("h2")).toHaveText(
      "Cut AI cost per question by 76%, with every call tracked to the cent",
    );
    await expect(study.locator(".su-case > *")).toHaveCount(3);
    await expect(study).toContainText(
      "One caching change cut the cost per question by 76%.",
    );
    await expect(study).toContainText("failed questions dropped to zero after the first month");
    await expect(study).toContainText("The company isn’t named.");
    // The old claims are gone: no timing claim, no "no metrics" line.
    await expect(study).not.toContainText(/two weeks/i);
    await expect(study).not.toContainText(/no metrics/i);
  });
}
