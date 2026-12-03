import { describe, expect, it } from "vitest";
import { allRoutes, demoRoutes, pageRoutes } from "./routes";

describe("routes", () => {
  it("lists home, two services, the small-business index, nine workflow pages, the terms and the privacy policy", () => {
    const routes = pageRoutes();
    expect(routes).toHaveLength(16);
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
    expect(routes).toHaveLength(25);
    expect(new Set(routes).size).toBe(25);
    for (const r of routes) expect(r === "/" || !r.endsWith("/")).toBe(true);
  });
});
