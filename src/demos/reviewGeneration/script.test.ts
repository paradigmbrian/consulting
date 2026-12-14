import { describe, expect, it } from "vitest";
import * as script from "./script";
import { steps } from "./steps";

/**
 * No review gating (Brian, 14 Dec 2026): the Google review link is in the
 * FIRST text, so every customer has it whether or not they reply. A reply is
 * read only to decide if the owner should hear today. Nobody is steered away
 * from a public review.
 */
describe("the review demo does not gate reviews", () => {
  it("puts the Google review link in the first text, to every customer", () => {
    expect(script.request.body).toBe(
      "Hi Jenna, this is Summit Air & Plumbing. Luis finished your AC repair today. How did it go? If you have a minute, a Google review helps a small shop a lot: g.page/r/summit-air",
    );
  });

  it("sends no second link: a reply gets a thank-you, an unhappy one alerts the owner", () => {
    expect(script.thanksText).not.toMatch(/g\.page|review/i);
    expect(script.routing.happy.destination).toBe("Thank-you text");
    expect(script.routing.unhappy.destination).toBe("Owner alert today");
    expect(JSON.stringify(script.routing)).not.toMatch(/send her the/i);
    expect(JSON.stringify(script)).not.toMatch(/who replies|one-tap/i);
  });

  it("names the step for what it does now", () => {
    expect(steps.map((s) => s.label)).toEqual([
      "Appointment done",
      "Request the review",
      "Read & route",
      "Thanks sent",
      "Unhappy: owner alerted",
      "Results",
    ]);
  });

  it("tells the owner that the unhappy client has the same link", () => {
    expect(script.privateCatch.alertLines).toContain(
      "She already has the same review link as everyone",
    );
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
    expect(steps.find((s) => s.id === "google")?.isAi).toBeFalsy();
  });

  it("is a trade business", () => {
    expect(script.business.name).toBe("Summit Air & Plumbing");
  });
});
