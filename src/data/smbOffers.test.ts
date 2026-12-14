import { describe, expect, it } from "vitest";
import { LEAD_CALL_URL } from "./site";
import {
  catchSetup,
  leakCheck,
  setupBuyEnabled,
  smbCta,
  smbOffers,
  smbStart,
  teamSessionLine,
  watchPlan,
  watchPlanBuyEnabled,
} from "./smbOffers";
import { FORBIDDEN_IN_SMB_COPY as FORBIDDEN } from "./voiceRules";

describe("small business offers", () => {
  it("has the three offers in order, at the handoff's prices", () => {
    expect(smbOffers.map((o) => [o.name, o.price, o.path])).toEqual([
      ["Lead Leak Check", 495, "/lead-leak-check"],
      ["Lead Catch Setup", 1500, "/lead-catch-setup"],
      ["Watch Plan", 297, "/watch-plan"],
    ]);
  });

  it("carries the three Stripe links", () => {
    expect(leakCheck.checkoutUrl).toBe("https://buy.stripe.com/28EcN46bRb0615365zbsc09");
    expect(catchSetup.checkoutUrl).toBe("https://buy.stripe.com/fZueVcdEj8RY9Bz3Xrbsc0a");
    expect(watchPlan.checkoutUrl).toBe("https://buy.stripe.com/8x26oG7fV3xE7tr65zbsc0b");
  });

  it("has every bullet of the handoff", () => {
    expect(leakCheck.bullets).toHaveLength(5);
    expect(catchSetup.bullets).toHaveLength(6);
    expect(watchPlan.bullets).toHaveLength(6);
  });

  it("gives each offer page its own description of 70 to 160 characters", () => {
    const descriptions = smbOffers.map((o) => o.metaDescription);
    expect(new Set(descriptions).size).toBe(3);
    for (const d of descriptions) {
      expect(d.length).toBeGreaterThanOrEqual(70);
      expect(d.length).toBeLessThanOrEqual(160);
    }
  });

  it("stays in the house voice", () => {
    expect(JSON.stringify(smbOffers)).not.toMatch(FORBIDDEN);
    expect(teamSessionLine).not.toMatch(FORBIDDEN);
    expect(teamSessionLine).toContain("$1,200");
  });
});

describe("the buy flags", () => {
  it("ship switched off", () => {
    expect(setupBuyEnabled).toBe(false);
    expect(watchPlanBuyEnabled).toBe(false);
  });

  it("always sells the Lead Leak Check through Stripe", () => {
    expect(smbCta(leakCheck)).toEqual({
      kind: "pay",
      label: "Start the Check ($495)",
      href: leakCheck.checkoutUrl,
    });
  });

  it("sends the Setup to the free call while its flag is off", () => {
    expect(smbCta(catchSetup, false)).toEqual({
      kind: "call",
      label: "Book a call to start",
      href: LEAD_CALL_URL,
    });
    expect(smbCta(catchSetup)).toEqual(smbCta(catchSetup, false));
  });

  it("sells the Setup through Stripe when its flag is on", () => {
    expect(smbCta(catchSetup, true)).toEqual({
      kind: "pay",
      label: "Start the Setup ($1,500)",
      href: catchSetup.checkoutUrl,
    });
  });

  it("sends the Watch Plan to the free call while its flag is off", () => {
    expect(smbCta(watchPlan, false)).toEqual({
      kind: "call",
      label: "Ask about the Watch Plan",
      href: LEAD_CALL_URL,
    });
    expect(smbCta(watchPlan)).toEqual(smbCta(watchPlan, false));
  });

  it("sells the Watch Plan through Stripe when its flag is on", () => {
    expect(smbCta(watchPlan, true)).toEqual({
      kind: "pay",
      label: "Start the Watch Plan ($297/mo)",
      href: watchPlan.checkoutUrl,
    });
  });
});

describe("what happens after you pay", () => {
  it("starts the Lead Leak Check with the kickoff booking", () => {
    expect(smbStart(leakCheck)).toEqual({
      title: "What happens after you pay",
      steps: expect.arrayContaining([]),
    });
    expect(smbStart(leakCheck).steps[0]).toBe(
      "After you pay, you'll pick a time for a 30-minute kickoff.",
    );
  });

  it("explains how to start while an offer is not sold online", () => {
    expect(smbStart(catchSetup, false).title).toBe("How to start");
    expect(smbStart(catchSetup, false).steps[0]).toContain("free 20-minute call");
    expect(smbStart(watchPlan, false).title).toBe("How to start");
  });

  it("switches to the after-payment text when the flag is on", () => {
    expect(smbStart(catchSetup, true).title).toBe("What happens after you pay");
    expect(smbStart(catchSetup, true).steps[0]).toMatch(/^After you pay/);
    expect(smbStart(watchPlan, true).steps[0]).toMatch(/^After you pay/);
  });

  it("stays in the house voice in every state", () => {
    for (const offer of smbOffers) {
      for (const enabled of [true, false]) {
        const { steps } = smbStart(offer, enabled);
        expect(steps.length).toBeGreaterThanOrEqual(3);
        expect(steps.join(" ")).not.toMatch(FORBIDDEN);
      }
    }
  });
});
