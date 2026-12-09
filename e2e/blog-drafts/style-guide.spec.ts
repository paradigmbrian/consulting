import { test, expect } from "@playwright/test";

// Runs against a build made with BLOG_DRAFTS=1 (playwright.blog.config.ts),
// which is what a Netlify deploy preview builds. /blog/style-guide is the
// draft post that uses every element a post can have.

const POST = "/blog/style-guide";
const ORIGIN = "https://paradigmshiftdev.io";

test.beforeEach(async ({ page }) => {
  // The page itself asks YouTube for nothing; a click would. Never reach it.
  await page.route(/youtube/, (r) => r.abort());
});

test("the list page shows the post with its DRAFT label", async ({ page }) => {
  await page.goto("/blog");
  const card = page.locator(".blog-card").filter({ hasText: "Style guide" });
  await expect(card).toHaveCount(1);
  await expect(card.locator(".post-status")).toHaveText("Draft");
  await expect(card.locator("h2 a")).toHaveAttribute("href", POST);
  await expect(card.locator("img")).toBeVisible();
  // Still no "Blog" in the nav: a draft is not a published post.
  await expect(page.locator('header a[href="/blog"], footer a[href="/blog"]')).toHaveCount(0);
});

test("the post shows the banner, the byline and every element", async ({ page }) => {
  await page.goto(POST);
  await expect(page.locator(".post-banner")).toContainText("DRAFT");
  await expect(page.locator("h1")).toHaveText("Style guide: every blog element on one page");
  await expect(page.locator(".post-author")).toHaveText("Brian, Paradigm Shift");
  await expect(page.locator(".post-head img")).toHaveCount(0); // the logo mark, never a photo
  await expect(page.locator(".post-meta")).toContainText("Updated");
  await expect(page.locator(".post-meta")).toContainText("min read");

  const body = page.locator(".post-body");
  for (const selector of [
    "h2", "h3", "blockquote", "ul ul", "ol ol", "hr", ".post-code pre", ".post-table table",
    ".footnotes", ".post-figure.is-wide figcaption", ".post-image-link img", ".post-video",
    ".post-callout-note", ".post-callout-tip", ".post-callout-warning", ".post-callout-example",
    ".post-takeaways", ".post-checklist ol", ".post-checklist ul", ".post-download a[download]",
    ".post-cta",
  ]) {
    await expect(body.locator(selector).first(), selector).toBeAttached();
  }
  await expect(body.locator(".post-callout-example .post-callout-label")).toHaveText("Example");
  await expect(body.locator("img:not([alt]), img[alt='']")).toHaveCount(0);
  await expect(body.locator('a[href="https://example.com"]').first()).toHaveAttribute("target", "_blank");
  await expect(body.locator('a[href="https://example.com"]').first()).toHaveAttribute("rel", /noopener/);
  await expect(body.locator("h2 .post-anchor").first()).toHaveAttribute("href", "#text-elements");
});

test("the scorecard box is mid-post and at the end, with the right links", async ({ page }) => {
  await page.goto(POST);
  const boxes = page.locator(".post-cta");
  await expect(boxes).toHaveCount(2);
  const last = boxes.last();
  await expect(last.locator("h2")).toHaveText("Where does your startup stand?");
  await expect(last.getByRole("link", { name: "Take the free scorecard" })).toHaveAttribute("href", "/scorecard");
  await expect(
    last.getByRole("link", { name: "Rather talk it through? Book a free 20-minute call" }),
  ).toHaveAttribute("href", "https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min");
});

test("share links are plain links, and none is a personal profile", async ({ page }) => {
  await page.goto(POST);
  const share = page.locator(".post-share");
  await expect(share.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(ORIGIN + POST)}`,
  );
  await expect(share.getByRole("link", { name: "X" })).toHaveAttribute("href", /^https:\/\/x\.com\/intent\/post\?url=/);
  await expect(share.getByRole("button", { name: "Copy link" })).toBeVisible();
  await expect(page.locator('a[href*="linkedin.com/in/"]')).toHaveCount(0);
});

test("diagrams are inline SVG and the page loads no diagram or video script", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (r) => requests.push(r.url()));
  await page.goto(POST);
  await page.waitForLoadState("networkidle");

  await expect(page.locator(".post-diagram svg")).toHaveCount(2);
  await expect(page.locator(".post-diagram [role='img']").first()).toHaveAttribute("aria-label", /Sample flowchart/);
  expect(requests.filter((u) => /mermaid/i.test(u))).toEqual([]);
  // Nothing leaves our own host before a click.
  expect(requests.filter((u) => !u.startsWith("http://localhost"))).toEqual([]);

  // The player appears only after the click.
  await expect(page.locator("iframe")).toHaveCount(0);
  await page.locator(".post-video-cover").click();
  await expect(page.locator(".post-video iframe")).toHaveAttribute("src", /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
});

test("charts draw here, and the chart code loads on no other page", async ({ page }) => {
  const scripts = async (route: string): Promise<Set<string>> => {
    const seen = new Set<string>();
    const listen = (r: { url(): string }) => r.url().endsWith(".js") && seen.add(r.url());
    page.on("request", listen);
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    page.off("request", listen);
    return seen;
  };

  const onPost = await scripts(POST);
  await expect(page.locator(".post-chart .recharts-surface").first()).toBeVisible();
  // Title, caption and the numbers are in the HTML, not drawn by the script.
  await expect(page.locator(".post-chart-title").first()).toContainText("Sample data");
  await expect(page.locator(".post-chart figcaption").first()).toContainText("Sample data");
  await expect(page.locator(".post-chart-data table").first()).toBeAttached();

  const elsewhere = new Set([...(await scripts("/blog")), ...(await scripts("/"))]);
  const onlyHere = [...onPost].filter((u) => !elsewhere.has(u));
  expect(onlyHere.length).toBeGreaterThan(0);
  const chartChunks: string[] = [];
  for (const url of onlyHere) {
    if ((await (await page.request.get(url)).text()).includes("recharts")) chartChunks.push(url);
  }
  expect(chartChunks.length).toBeGreaterThan(0);
  for (const url of chartChunks) expect(elsewhere.has(url)).toBe(false);
});

test("no sideways page scroll; wide blocks scroll inside their own box", async ({ page, viewport }) => {
  await page.goto(POST);
  await page.waitForLoadState("networkidle");
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBe(clientWidth);

  if (viewport?.width === 375) {
    for (const box of [".post-table", ".post-diagram.is-wide .post-diagram-scroll", ".post-code pre"]) {
      const scrolls = await page.locator(box).first().evaluate((el) => el.scrollWidth > el.clientWidth);
      expect(scrolls, `${box} should scroll inside itself`).toBe(true);
    }
    await expect(page.locator(".post-toc-box")).toBeVisible();
    await expect(page.locator(".post-toc-side")).toBeHidden();
  }
  if (viewport?.width === 1280) {
    await expect(page.locator(".post-toc-side")).toBeVisible();
    await expect(page.locator(".post-toc-box")).toBeHidden();
    const wide = await page.locator(".post-figure.is-wide").first().boundingBox();
    const text = await page.locator(".post-body > p").first().boundingBox();
    expect(Math.round(wide!.width)).toBeGreaterThan(900);
    expect(Math.round(text!.width)).toBeLessThanOrEqual(720);
  }
});

test.describe("page source", () => {
  test.skip(({ viewport }) => viewport?.width !== 1280, "desktop project only");
  test.use({ javaScriptEnabled: false });

  test("the article, its head tags and its JSON-LD are in the HTML without JavaScript", async ({ page, request }) => {
    await page.goto(POST);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByText("This is a sample closing paragraph.")).toBeVisible();
    await expect(page).toHaveTitle("Style guide: every blog element on one page | Paradigm Shift");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /^A test post/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", ORIGIN + POST);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveCount(1);

    const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(ogImage).toBe(`${ORIGIN}/og/blog-style-guide.png`);
    const card = await request.get("/og/blog-style-guide.png");
    expect(card.status()).toBe(200);
    expect(card.headers()["content-type"]).toContain("image/png");

    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const article = blocks.map((b) => JSON.parse(b)).find((b) => b["@type"] === "Article");
    expect(article).toMatchObject({
      headline: "Style guide: every blog element on one page",
      datePublished: "2026-12-09",
      dateModified: "2026-12-09",
      author: { "@type": "Person", name: "Brian" },
      publisher: { name: "Paradigm Shift Software Development LLC" },
    });

    expect((await page.content()).toLowerCase()).not.toContain("staff");
  });
});
