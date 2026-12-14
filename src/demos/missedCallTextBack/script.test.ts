import { describe, expect, it } from "vitest";
import * as script from "./script";
import { steps } from "./steps";

/**
 * Capture only (Brian, 14 Dec 2026, from the small business research): the
 * text-back takes the caller's details and hands them to a person. It never
 * quotes a price, never books a time and never claims revenue. The home page
 * says "No AI quoting prices or booking jobs."; the demo must agree.
 */
describe("the missed-call demo only captures the lead", () => {
  const text = JSON.stringify(script) + JSON.stringify(steps.map((s) => s.label));

  it("quotes no price and claims no revenue", () => {
    expect(text).not.toMatch(/\$\d/);
    expect(script.results).not.toHaveProperty("revenueRecovered");
    expect(script.results).not.toHaveProperty("booked");
  });

  it("books nothing and dispatches no one", () => {
    expect(text).not.toMatch(/\bbook(ed|ing|s)?\b|dispatch|lock in|slot/i);
  });

  it("tells the caller that a person will call back", () => {
    const last = script.conversation.filter((t) => t.from === "business").at(-1);
    expect(last?.body).toMatch(/call you back/);
    expect(last?.body).toMatch(/can't quote a price or set a time by text/);
  });

  // The home FAQ promises that every contact says it is automatic (Brian, 14 Dec 2026).
  it("says in the first text that the line is automatic", () => {
    expect(script.autoText.body).toBe(
      "Hi, this is Summit Air & Plumbing's automatic text line. Sorry we missed your call. Text us what you need and a person will call you back.",
    );
  });

  it("alerts the owner to call back, with the details", () => {
    expect(script.ownerAlert.title).toBe("Call back: Marcus Bell");
    expect(script.handoff.callbackWithin).toBe("11 minutes");
  });
});
