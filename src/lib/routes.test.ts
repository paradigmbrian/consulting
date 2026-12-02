import { describe, expect, it } from "vitest";
import { allRoutes, demoRoutes, pageRoutes } from "./routes";

describe("routes", () => {
  it("lists home, two services, the small-business index and nine workflow pages", () => {
    const routes = pageRoutes();
    expect(routes).toHaveLength(13);
    expect(routes[0]).toBe("/");
    expect(routes).toContain("/services/ai-strategy-sprint");
    expect(routes).toContain("/services/fractional-ai-lead");
    expect(routes).toContain("/small-business");
    expect(routes).toContain("/small-business/missed-call-text-back");
    expect(routes.some((r) => r.startsWith("/services/automated-workflows"))).toBe(false);
  });

  it("lists nine demo routes", () => {
    expect(demoRoutes()).toHaveLength(9);
    expect(demoRoutes()).toContain("/small-business/tool-sync/demo");
  });

  it("has no duplicates, no trailing slashes", () => {
    const routes = allRoutes();
    expect(routes).toHaveLength(22);
    expect(new Set(routes).size).toBe(22);
    for (const r of routes) expect(r === "/" || !r.endsWith("/")).toBe(true);
  });
});
