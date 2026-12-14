import { test, expect } from "@playwright/test";

// The main e2e run is a production build: no drafts. Today that means no post
// at all. These tests pin what a visitor must NOT see until a post is live.
// The style-guide draft itself is tested in e2e/blog-drafts/ (its own build).

test("the blog list shows the coming-soon note and a link to the scorecard", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.locator("h1")).toHaveText("Blog");
  await expect(
    page.getByText("Plain-English notes on AI strategy, AI costs, and seeing inside your AI, for startup founders and CTOs."),
  ).toBeVisible();
  await expect(page.getByText("First post coming soon")).toBeVisible();
  await expect(page.locator(".blog-empty a")).toHaveAttribute("href", "/scorecard");
  await expect(page.locator(".blog-card")).toHaveCount(0);
});

test("a draft leaves nothing in a production build", async ({ page, request }) => {
  expect((await request.get("/blog/style-guide")).status()).toBe(404);
  expect((await request.get("/og/blog-style-guide.png")).status()).toBe(404);
  expect((await request.get("/blog/style-guide/hero.svg")).status()).toBe(404);
  expect((await request.get("/blog/_no-posts")).status()).toBe(404);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("https://paradigmshiftdev.io/blog</loc>");
  expect(sitemap).not.toContain("style-guide");

  const feed = await request.get("/blog/rss.xml");
  expect(feed.status()).toBe(200);
  expect(await feed.text()).not.toContain("<item>");

  expect(await (await request.get("/llms.txt")).text()).not.toContain("/blog");

  // No "Blog" in the header or footer until a post is live.
  await page.goto("/startups");
  await expect(page.locator('header a[href="/blog"], footer a[href="/blog"]')).toHaveCount(0);
});

test("the blog pages link the RSS feed in the head", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute(
    "href",
    "https://paradigmshiftdev.io/blog/rss.xml",
  );
});
