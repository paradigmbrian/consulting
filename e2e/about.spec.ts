import { expect, test } from "@playwright/test";

// Brian, 3 Dec 2026: no personal photo, and never a link to a personal
// LinkedIn profile. The About section is first person but names no person.
const LINKEDIN = "https://www.linkedin.com/company/paradigm-shift-software-development";
const X = "https://x.com/paradigmbrian";
const YOUTUBE = "https://www.youtube.com/@paradigmbrian";
const PROFILES = [
  ["LinkedIn", LINKEDIN],
  ["X", X],
  ["YouTube", YOUTUBE],
] as const;

test("about shows the logo mark, not a photo or initials", async ({ page }) => {
  await page.goto("/startups");
  const about = page.locator("#about");
  await expect(about.getByRole("img", { name: "Paradigm Shift", exact: true })).toHaveCount(1);
  await expect(about.locator("img, .su-about-photo")).toHaveCount(0);
  await expect(about).not.toContainText("BF");
  const box = await about.locator(".su-about-mark").boundingBox();
  expect(Math.round(box!.width)).toBe(96);
  expect(Math.round(box!.height)).toBe(96);
});

test("about speaks in first person and names no person", async ({ page }) => {
  await page.goto("/startups");
  const about = page.locator("#about");
  await expect(about.locator("h2")).toHaveText("Who you’ll work with");
  await expect(about).toContainText("10 years at startups. Shipping AI in production today.");
  await expect(about).toContainText(
    "Paradigm Shift is a one-person AI practice. You work with me directly, not with an account manager or a junior team.",
  );
  await expect(about).toContainText(
    "I've spent 10 years building at venture-backed startups, from pre-seed through Series B, with a stretch inside an enterprise along the way.",
  );
  await expect(about).toContainText(
    "Today I build and run AI systems in production, which is why I know the parts founders skip.",
  );
  await expect(about).toContainText(
    "My last build cut AI cost per question by 76%, with every call tracked to the cent.",
  );
  await expect(about).not.toContainText(/fractional technical lead|the job I sell/);
  await expect(about).toContainText(
    "I consult about 10 hours a week, which is why the client list stays short: at most 3 retainer clients and 1 Sprint at a time.",
  );
  // No name, no job title, and no company, product or vendor from the resume.
  await expect(about).not.toContainText(/Brian|Flannery/);
  await expect(about).not.toContainText(
    /staff|lead engineer|principal|CTO|Capital One|Sync|Loudcrowd|UNION|RallySource|Databricks|Snowflake|Anthropic|Teams/i,
  );
  await expect(about.locator(".su-roles")).toHaveCount(0);
});

test("about has the three 'how we'd work together' items", async ({ page }) => {
  await page.goto("/startups");
  const about = page.locator("#about");
  await expect(about.getByRole("heading", { name: "How we’d work together" })).toBeVisible();
  await expect(about.locator(".su-work > li")).toHaveText([
    "You talk to me. Every call, review and message.",
    "Fixed scope and price. You know the cost before we start.",
    "A plan you keep. The roadmap is yours, whether or not I stay on.",
  ]);
});

test("profile links are under the About text", async ({ page }) => {
  await page.goto("/startups");
  const about = page.locator("#about");
  for (const [name, href] of PROFILES) {
    const link = about.getByRole("link", { name, exact: true });
    await expect(link).toHaveAttribute("href", href);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
  }
});

for (const path of ["/", "/startups", "/lead-leak-check", "/scorecard", "/services/ai-strategy-sprint", "/small-business", "/privacy"]) {
  test(`the footer on ${path} has the profile links and no personal profile`, async ({ page }) => {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    for (const [name, href] of PROFILES) {
      const link = footer.getByRole("link", { name, exact: true });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
    await expect(page.locator("a[href*='linkedin.com/in/']")).toHaveCount(0);
  });
}

test("the home page has no sideways scroll at 375px", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/startups");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("on a desktop the About text and the work items use the full content width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/startups");
  const inner = (await page.locator("#about .su-about").boundingBox())!;
  const right = inner.x + inner.width;
  // The paragraphs run in two columns that reach the right edge.
  const paragraphs = await page.locator("#about .su-about-text p").evaluateAll((els) =>
    els.map((el) => el.getBoundingClientRect()).map((r) => ({ x: r.x, right: r.right })),
  );
  expect(new Set(paragraphs.map((r) => Math.round(r.x))).size).toBe(2);
  expect(Math.abs(Math.max(...paragraphs.map((r) => r.right)) - right)).toBeLessThan(2);
  // The left column is never the short one.
  const bottoms = await page.locator("#about .su-about-text p").evaluateAll((els) => {
    const rects = els.flatMap((el) => Array.from(el.getClientRects()));
    const leftX = Math.min(...rects.map((r) => r.x));
    const bottom = (left: boolean) =>
      Math.max(...rects.filter((r) => (Math.abs(r.x - leftX) < 2) === left).map((r) => r.bottom));
    return { left: bottom(true), right: bottom(false) };
  });
  expect(bottoms.left).toBeGreaterThanOrEqual(bottoms.right - 1);
  // The three cards sit in one row under the text, edge to edge.
  const cards = await page.locator("#about .su-work > li").evaluateAll((els) =>
    els.map((el) => el.getBoundingClientRect()).map((r) => ({ x: r.x, y: r.y, right: r.right })),
  );
  expect(new Set(cards.map((r) => Math.round(r.y))).size).toBe(1);
  expect(Math.abs(cards[0].x - inner.x)).toBeLessThan(2);
  expect(Math.abs(cards[2].right - right)).toBeLessThan(2);
});
