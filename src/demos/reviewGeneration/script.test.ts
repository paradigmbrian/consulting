import { describe, expect, it } from "vitest";
import * as script from "./script";
import { steps } from "./steps";

/**
 * No review gating (Brian, 14 Dec 2026): every customer who replies gets the
 * Google review link. An unhappy reply ALSO alerts the owner. Nobody is
 * steered away from a public review.
 */
describe("the review demo does not gate reviews", () => {
  it("sends the Google review link on both branches", () => {
    expect(script.routing.happy.destination).toContain("Google review");
    expect(script.routing.unhappy.destination).toContain("Google review");
    expect(script.routing.unhappy.destination).toContain("owner alert");
  });

  it("tells the owner that the unhappy client got the same link", () => {
    expect(script.privateCatch.alertLines).toContain("She got the same review link as everyone");
  });

  it("counts owner alerts, not intercepted reviews", () => {
    expect(script.results.ownerAlerts).toBe(5);
    expect(script.results).not.toHaveProperty("intercepted");
  });

  it("has no wording that keeps a client away from a public review", () => {
    const text = JSON.stringify(script) + JSON.stringify(steps.map((s) => s.label));
    expect(text).not.toMatch(
      /NOT asked|kept off google|don't ask for a public review|only genuinely delighted|1-star|5-star|caught|privately|instead of becoming public/i,
    );
  });

  it("writes nothing for the customer: no draft review (Brian, 14 Dec 2026)", () => {
    expect(JSON.stringify(script)).not.toMatch(/draft/i);
    expect(script.aiReasoning).not.toHaveProperty("draft");
    expect(script.reviewLinkText).toContain("If you have a minute");
    expect(steps.find((s) => s.id === "google")?.isAi).toBeFalsy();
  });

  it("is a trade business", () => {
    expect(script.business.name).toBe("Summit Air & Plumbing");
  });
});
