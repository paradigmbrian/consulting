import { expect, test, type Page } from "@playwright/test";

// The offer ladder of 5 Dec 2026: prices, Stripe links, the Check, the two
// retainer tiers. Source of truth: src/data/offers.ts.
const CALL = "https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min";
const BUY = {
  sprint: "https://buy.stripe.com/9B6cN41VB4BI3db3Xrbsc05",
  session: "https://buy.stripe.com/fZu3cugQv6JQ4hf9hLbsc06",
  lead: "https://buy.stripe.com/00wbJ02ZFfgm153dy1bsc02",
  leadPlus: "https://buy.stripe.com/cNi5kCas7c4a3db79Dbsc07",
  check: "https://buy.stripe.com/7sY4gyas70ls9Bz9hLbsc08",
};
const LABEL: Record<string, string> = {
  [BUY.sprint]: "Pay & start the Sprint ($4,500)",
  [BUY.session]: "Pay & book a session ($750)",
  [BUY.lead]: "Pay & start Lead ($3,000/month)",
  [BUY.leadPlus]: "Pay & start Lead Plus ($5,000/month)",
  [BUY.check]: "Pay & start the Check ($2,000)",
};
const STARTUP = ["/startups", "/services/ai-strategy-sprint", "/services/fractional-ai-lead"];
const ALL = [...STARTUP, "/terms"];

const stripeLinks = (page: Page) =>
  page
    .locator("a[href*='buy.stripe.com']")
    .evaluateAll((els) =>
      els.map((el) => ({
        href: el.getAttribute("href") ?? "",
        text: (el.textContent ?? "").trim(),
        target: el.getAttribute("target"),
      })),
    );

test("each page has its buy buttons, and each one names its own price", async ({ page }) => {
  const expected: Record<string, string[]> = {
    "/startups": [BUY.check, BUY.sprint, BUY.lead, BUY.leadPlus, BUY.session],
    "/services/ai-strategy-sprint": [BUY.sprint, BUY.check, BUY.session],
    "/services/fractional-ai-lead": [BUY.lead, BUY.leadPlus],
  };
  for (const [path, hrefs] of Object.entries(expected)) {
    await page.goto(path);
    const links = await stripeLinks(page);
    expect(links.map((l) => l.href), path).toEqual(hrefs);
    for (const link of links) {
      expect(link.text, `${path} ${link.href}`).toBe(LABEL[link.href]);
      // Same tab: no target attribute.
      expect(link.target).toBeNull();
    }
  }
});

for (const path of ALL) {
  test(`no founding offer and no old price on ${path}`, async ({ page }) => {
    await page.goto(path);
    const body = page.locator("body");
    await expect(body).not.toContainText(/founding/i);
    await expect(body).not.toContainText(/testimonial/i);
    // The Lead Catch Setup costs $1,500 (14 Dec 2026), and the terms say so.
    if (path !== "/terms") await expect(body).not.toContainText("$1,500");
    await expect(body).not.toContainText("$8,000");
    // The Lead Leak Check costs $500 (14 Dec 2026), and the terms say so.
    if (path !== "/terms") await expect(body).not.toContainText("$500");
    await expect(body).not.toContainText(/normally/i);
  });
}

test("the home path has the Check between the free call and the Sprint", async ({ page }) => {
  await page.goto("/startups");
  const steps = page.locator(".su-path > li");
  await expect(steps.nth(0)).toContainText("Free 20-minute AI strategy call");
  const check = steps.nth(1);
  await expect(check.locator("h3")).toHaveText("AI Cost and Observability Check");
  await expect(check.locator(".su-price")).toContainText("$2,000");
  await expect(check).toContainText(
    "One week. Find out what your AI costs per feature and per customer, and whether you can see what it's doing in production.",
  );
  await expect(check.locator(".su-checklist li")).toHaveText([
    "Read-only look at your AI bills and logs",
    "Cost per feature and per customer",
    "Gaps in production visibility (failures, slow answers, quality)",
    "One-page summary with the 3 fixes that matter most",
    "45-minute walkthrough",
  ]);
  await expect(check).toContainText("Credited toward the Sprint if you start within 30 days.");
  await expect(steps.nth(2).locator("h3")).toHaveText("14-Day AI Strategy Sprint");
  await expect(steps.nth(3).locator("h3")).toHaveText("Fractional AI Lead");
});

test("the home stats row has the four figures of 7 Dec 2026", async ({ page }) => {
  await page.goto("/startups");
  const facts = page.locator(".su-facts > li");
  await expect(facts).toHaveText([
    "76%lower AI cost per question on a shipped agent",
    "14 daysfrom kickoff call to a board-ready plan",
    "100% refundif the roadmap isn't worth what you paid",
    "1 business dayreply time on every retainer",
  ]);
  await expect(facts.locator("strong")).toHaveText([
    "76%",
    "14 days",
    "100% refund",
    "1 business day",
  ]);
});

test("the home Sprint step has its buy button above the link to the Sprint page", async ({
  page,
}) => {
  await page.goto("/startups");
  const panel = page.locator(".su-step-feature");
  const button = panel.getByRole("link", { name: "Pay & start the Sprint ($4,500)" });
  await expect(button).toHaveAttribute("href", BUY.sprint);
  await expect(button).not.toHaveAttribute("target", /.*/);
  const link = panel.getByRole("link", { name: "See what the Sprint covers →" });
  const [b, l] = [await button.boundingBox(), await link.boundingBox()];
  expect(l!.y).toBeGreaterThan(b!.y + b!.height);
});

test("the Sprint page leads with cost against value", async ({ page }) => {
  await page.goto("/services/ai-strategy-sprint");
  await expect(page.locator("h1")).toHaveText(
    "Know what your AI costs per customer, whether it's working, and what to build next.",
  );
  await expect(page.locator(".su-price-figure")).toContainText("$4,500");
  // The hero has no price-and-capacity line under the button (Brian, 7 Dec 2026).
  await expect(page.locator(".su-hero-note")).toHaveCount(0);
  await expect(page.locator(".home-hero")).not.toContainText("sprint at a time");
  const proof = page.locator("p.su-proof");
  await expect(proof).toContainText(
    "On a recent build, tracking every AI call found a caching change that cut cost per question by 76%.",
  );
  await proof.getByRole("link").click();
  await expect(page.locator("#case-study")).toBeInViewport();
  const panel = page.locator(".su-price-panel");
  await expect(panel).toContainText(
    "Already did the Cost and Observability Check? Its $2,000 is credited toward the Sprint within 30 days.",
  );
  await expect(panel).toContainText("you get a full refund");
  // The deliverables list is kept whole.
  await expect(page.locator(".su-cards-3 > *")).toHaveCount(6);
  await expect(page.locator(".su-check h2")).toHaveText("AI Cost and Observability Check");
});

for (const path of ["/startups", "/services/fractional-ai-lead"]) {
  test(`the two retainer tiers on ${path}`, async ({ page }) => {
    await page.goto(path);
    const tiers = page.locator(".su-tier");
    await expect(tiers).toHaveCount(2);
    const rows = async (i: number) =>
      tiers
        .nth(i)
        .locator(".su-tier-rows > div")
        .evaluateAll((els) =>
          els.map((el) => [
            el.querySelector("dt")?.textContent ?? "",
            (el.querySelector("dd")?.textContent ?? "").trim(),
          ]),
        );
    await expect(tiers.nth(0).locator(".su-tier-head")).toHaveText(/^Lead\s*\$3,000\s*\/ month$/);
    expect(await rows(0)).toEqual([
      ["Strategy calls", "2 a month, 60 min"],
      ["Async on Slack or email", "Reply within 1 business day"],
      ["Monthly AI cost and quality summary", "Included"],
      ["Architecture, vendor or design reviews", "1 a month"],
      ["Hiring help", "–Not included"],
      ["Board and investor AI prep", "–Not included"],
      ["Hours included", "Up to 6"],
    ]);
    await expect(tiers.nth(1).locator(".su-tier-head")).toHaveText(
      /^Lead Plus\s*\$5,000\s*\/ month$/,
    );
    expect(await rows(1)).toEqual([
      ["Strategy calls", "Weekly, 45 to 60 min"],
      ["Async on Slack or email", "Same business day"],
      ["Monthly AI cost and quality summary", "Included"],
      ["Architecture, vendor or design reviews", "Up to 3 a month"],
      ["Hiring help", "Included"],
      ["Board and investor AI prep", "Included"],
      ["Hours included", "Up to 12"],
    ]);
    await expect(page.locator(".su-tier-note")).toHaveText(
      "Not included: production code, on-call, or managing your team. Builds are quoted separately.",
    );
    // Lead Plus is open (leadPlusAvailable in src/data/offers.ts): no booked label.
    await expect(page.locator(".su-tier-flag")).toHaveCount(0);
  });

  test(`the tiers sit side by side on a desktop and stack on a phone: ${path}`, async ({
    page,
  }) => {
    const tops = async () => {
      const boxes = await page.locator(".su-tier").evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect().top),
      );
      return boxes;
    };
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(path);
    const [a, b] = await tops();
    expect(a).toBe(b);
    await page.setViewportSize({ width: 375, height: 812 });
    const [c, d] = await tops();
    expect(d).toBeGreaterThan(c);
  });

  test(`the Build Project on ${path}: from $10,000, and it starts with a call`, async ({
    page,
  }) => {
    await page.goto(path);
    const build = page
      .locator(".su-extra, .su-prose")
      .filter({ hasText: "AI Build Project, from $10,000" });
    await expect(build).toHaveCount(1);
    await expect(build).toContainText("For Sprint and retainer clients.");
    await expect(build.getByRole("link", { name: "Talk to me first" })).toHaveAttribute(
      "href",
      CALL,
    );
    await expect(build.locator("a[href*='stripe']")).toHaveCount(0);
  });
}

for (const path of ALL) {
  test(`no sideways scroll at 375px: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("the terms state the new prices and tiers", async ({ page }) => {
  await page.goto("/terms");
  const services = page.locator("#services");
  await expect(services.locator("h3")).toHaveText([
    "14-Day AI Strategy Sprint: $4,500 fixed",
    "AI Cost and Observability Check: $2,000 fixed",
    "Fractional AI Lead, Lead: $3,000 a month",
    "Fractional AI Lead, Lead Plus: $5,000 a month",
    "90-minute AI Strategy Session: $750",
    "AI Build Project: from $10,000",
    "Out of scope",
  ]);
  await expect(services).toContainText("replies within 1 business day");
  await expect(services).toContainText("up to 6 hours a month");
  await expect(services).toContainText("up to 12 hours a month");
  await expect(page.locator("#refunds")).toContainText(
    "the $2,000 Check fee is credited toward the Sprint",
  );
  await expect(page.locator("#refunds")).toContainText(
    "Full refund if you ask in writing within 7 days after the walkthrough.",
  );
  for (const path of ["/terms", "/startups", "/services/ai-strategy-sprint", "/services/fractional-ai-lead"]) {
    await page.goto(path);
    await expect(page.locator("main")).toContainText(
      "Your Sprint fee takes $3,000 off your first retainer month if you start within 30 days.",
    );
    await expect(page.locator("body")).not.toContainText(/job description|Ask for it on the free call/);
  }
  await page.goto("/terms");
  await expect(page.locator(".tm-updated")).toHaveText("Last updated: December 14, 2026");
});
