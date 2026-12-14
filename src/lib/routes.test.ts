import { describe, expect, it } from "vitest";
import { publishedPosts } from "./blog/posts";
import { allRoutes, demoRoutes, pageRoutes, sitemapRoutes } from "./routes";

describe("routes", () => {
  // Vitest runs like a production build: no drafts, so the blog adds only its
  // list page. A published post adds one route here and one in allRoutes.
  it("lists home, two services, the small-business index, nine workflow pages, the terms, the privacy policy and the blog", () => {
    const routes = pageRoutes();
    expect(routes).toHaveLength(21 + publishedPosts().length);
    expect(routes).toContain("/startups");
    expect(routes).toContain("/lead-leak-check");
    expect(routes).toContain("/lead-catch-setup");
    expect(routes).toContain("/watch-plan");
    expect(routes).toContain("/blog");
    expect(routes).not.toContain("/blog/style-guide");
    expect(routes[0]).toBe("/");
    expect(routes).toContain("/services/ai-strategy-sprint");
    expect(routes).toContain("/services/fractional-ai-lead");
    expect(routes).toContain("/small-business");
    expect(routes).toContain("/small-business/missed-call-text-back");
    expect(routes).toContain("/terms");
    expect(routes).toContain("/privacy");
    expect(routes.some((r) => r.startsWith("/services/automated-workflows"))).toBe(false);
  });

  it("lists nine demo routes", () => {
    expect(demoRoutes()).toHaveLength(9);
    expect(demoRoutes()).toContain("/small-business/tool-sync/demo");
  });

  it("has no duplicates, no trailing slashes", () => {
    const routes = allRoutes();
    expect(routes).toHaveLength(30 + publishedPosts().length);
    expect(new Set(routes).size).toBe(routes.length);
    for (const r of routes) expect(r === "/" || !r.endsWith("/")).toBe(true);
  });

  it.each(["smb", "startup"] as const)(
    "leaves both campaign home routes out of the sitemap while %s is active",
    (active) => {
      const routes = sitemapRoutes(active);
      expect(routes).toContain("/");
      expect(routes).not.toContain("/small-business");
      expect(routes).not.toContain("/startups");
      // The sitemap lists the active campaign's pages only (Brian, 14 Dec 2026).
      const smbPages = ["/small-business/missed-call-text-back", "/lead-leak-check"];
      const startupPages = ["/services/ai-strategy-sprint", "/scorecard"];
      for (const path of active === "smb" ? smbPages : startupPages) expect(routes).toContain(path);
      for (const path of active === "smb" ? startupPages : smbPages) expect(routes).not.toContain(path);
      // Shared pages are always listed.
      expect(routes).toContain("/terms");
      expect(routes).toContain("/privacy");
    },
  );
});
