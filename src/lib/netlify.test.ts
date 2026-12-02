import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allRoutes, demoRoutes } from "./routes";

interface Redirect {
  from: string;
  to: string;
  status: number;
}

function parseRedirects(toml: string): Redirect[] {
  return toml
    .split("[[redirects]]")
    .slice(1)
    .map((block) => ({
      from: /from\s*=\s*"([^"]+)"/.exec(block)?.[1] ?? "",
      to: /to\s*=\s*"([^"]+)"/.exec(block)?.[1] ?? "",
      status: Number(/status\s*=\s*(\d+)/.exec(block)?.[1] ?? 0),
    }));
}

/** The body of each `[[headers]]` table, cut at the next table header. */
function headerBlocks(toml: string): string[] {
  return toml
    .split("[[headers]]")
    .slice(1)
    .map((block) => block.split("[[")[0]);
}

const toml = readFileSync("netlify.toml", "utf8");
const redirects = parseRedirects(toml);

describe("netlify.toml", () => {
  it("publishes the static export on Node 22", () => {
    expect(toml).toMatch(/publish\s*=\s*"out"/);
    expect(toml).toMatch(/NODE_VERSION\s*=\s*"22"/);
  });

  it("skips Netlify's Next.js runtime — a static export needs none", () => {
    expect(toml).toMatch(/NETLIFY_NEXT_PLUGIN_SKIP\s*=\s*"true"/);
  });

  it("caches the content-hashed /_next/static assets immutably", () => {
    const hashed = headerBlocks(toml).find((block) =>
      /for\s*=\s*"\/_next\/static\/\*"/.test(block),
    );
    expect(hashed, "a [[headers]] block for /_next/static/*").toBeDefined();
    expect(hashed).toMatch(/Cache-Control\s*=\s*"[^"]*\bimmutable\b[^"]*"/);
  });

  it("has no SPA catch-all", () => {
    expect(redirects.find((r) => r.from === "/*")).toBeUndefined();
  });

  it("never redirects away from a page the site builds", () => {
    const built = new Set(allRoutes());
    for (const r of redirects) expect(built.has(r.from), r.from).toBe(false);
  });

  it("makes every redirect a 301", () => {
    for (const r of redirects) expect(r.status, r.from).toBe(301);
  });

  it("keeps the nine legacy demo redirects, each straight to a built demo", () => {
    const demos = new Set(demoRoutes());
    const legacy = redirects.filter((r) => r.from.startsWith("/demos/"));
    expect(legacy).toHaveLength(9);
    for (const r of legacy) expect(demos.has(r.to), r.to).toBe(true);
  });

  it("redirects the moved and retired pages, and nothing else", () => {
    const rest = redirects
      .filter((r) => !r.from.startsWith("/demos/"))
      .map((r) => [r.from, r.to]);
    expect(rest).toEqual([
      ["/services/automated-workflows", "/small-business"],
      ["/services/automated-workflows/*", "/small-business/:splat"],
      ["/services/ai-integration", "/services/ai-strategy-sprint"],
      ["/services/technical-consulting", "/"],
    ]);
  });

  it("points every redirect at a built page, in one hop", () => {
    const built = new Set(allRoutes());
    const sources = new Set(redirects.map((r) => r.from));
    for (const r of redirects) {
      if (r.to.includes(":splat")) continue;
      expect(built.has(r.to), r.to).toBe(true);
      expect(sources.has(r.to), `${r.from} chains through ${r.to}`).toBe(false);
    }
  });

  // Netlify applies a redirect only when no file exists at the old path.
  it("builds nothing under the old small-business prefix the splat covers", () => {
    const moved = allRoutes().filter((route) => route.startsWith("/small-business/"));
    expect(moved).toHaveLength(18);
    expect(allRoutes().some((r) => r.startsWith("/services/automated-workflows"))).toBe(false);
  });
});
