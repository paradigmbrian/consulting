import { describe, expect, it } from "vitest";
import {
  activeCampaign,
  campaignHome,
  campaigns,
  blogFor,
  footerLinksFor,
  navFor,
  otherCampaign,
} from "./campaign";

describe("the campaign switch", () => {
  it("has small business as the active campaign", () => {
    expect(activeCampaign).toBe("smb");
  });

  it("names the other campaign", () => {
    expect(otherCampaign("smb")).toBe("startup");
    expect(otherCampaign("startup")).toBe("smb");
  });

  it("puts the active campaign's home at / and the other at its own route", () => {
    expect(campaignHome("smb", "smb")).toBe("/");
    expect(campaignHome("smb", "startup")).toBe("/small-business");
    expect(campaignHome("startup", "startup")).toBe("/");
    expect(campaignHome("startup", "smb")).toBe("/startups");
  });
});

describe("header nav", () => {
  it("lists the small business links in the handoff's order", () => {
    const nav = navFor("smb", "smb");
    expect(nav.map((n) => n.label)).toEqual([
      "Lead Leak Check",
      "Setup",
      "Watch Plan",
      "Demos",
      "About",
    ]);
    expect(nav.map((n) => n.href)).toEqual([
      "/lead-leak-check",
      "/lead-catch-setup",
      "/watch-plan",
      "/#demos",
      "/#about",
    ]);
    // While the other campaign is active, the links go to the campaign's own route.
    expect(navFor("smb", "startup").map((n) => n.href).slice(3)).toEqual([
      "/small-business#demos",
      "/small-business#about",
    ]);
  });

  it("sends About to the campaign's own route while that campaign is inactive", () => {
    expect(navFor("smb", "startup").at(-1)?.href).toBe("/small-business#about");
    expect(navFor("startup", "smb").at(-1)?.href).toBe("/startups#about");
    expect(navFor("startup", "startup").at(-1)?.href).toBe("/#about");
  });

  it("keeps today's startup links", () => {
    expect(navFor("startup", "startup").map((n) => n.href)).toEqual([
      "/services/ai-strategy-sprint",
      "/services/fractional-ai-lead",
      "/#about",
    ]);
  });
});

describe("campaign config", () => {
  it("gives each campaign its own free call", () => {
    expect(campaigns.smb.callUrl).toBe(
      "https://calendly.com/brian-paradigmshiftdev/free-20-minute-lead-call",
    );
    expect(campaigns.smb.callLabel).toBe("Book a free 20-minute call");
    expect(campaigns.startup.callUrl).toBe(
      "https://calendly.com/brian-paradigmshiftdev/ai-strategy-call-20-min",
    );
    expect(campaigns.startup.callLabel).toBe("Book a 20-minute AI strategy call");
  });

  it("has no small business scorecard yet, and keeps the startup one", () => {
    expect(campaigns.smb.scorecardPath).toBeNull();
    expect(campaigns.startup.scorecardPath).toBe("/scorecard");
  });

  it("carries the handoff's home title, description and tagline", () => {
    expect(campaigns.smb.homeTitle).toBe("Catch the calls and leads you miss · Paradigm Shift");
    expect(campaigns.smb.homeDescription.length).toBeGreaterThanOrEqual(70);
    expect(campaigns.smb.homeDescription.length).toBeLessThanOrEqual(160);
    expect(campaigns.smb.footerTagline).toBe(
      "Lead capture for Texas contractors, from an engineer who ships it.",
    );
    expect(campaigns.startup.footerTagline).toBe(
      "AI strategy for startups, from an engineer who ships it.",
    );
  });

  it("links each campaign to the other", () => {
    expect(campaigns.smb.otherCampaignLink).toEqual({ label: "For startups", href: "/startups" });
    expect(campaigns.smb.showOtherCampaignLink).toBe(true);
    expect(campaigns.startup.otherCampaignLink).toEqual({
      label: "For small businesses",
      href: "/small-business",
    });
  });

  it("keeps the small business config in the house voice", () => {
    const text = JSON.stringify(campaigns.smb);
    expect(text).not.toContain("—");
    expect(text).not.toContain("10+");
  });
});

describe("footer links", () => {
  it("lists the small business pages, with no scorecard", () => {
    expect(footerLinksFor("smb", "smb")).toEqual([
      { label: "Lead Leak Check", href: "/lead-leak-check" },
      { label: "Lead Catch Setup", href: "/lead-catch-setup" },
      { label: "Watch Plan", href: "/watch-plan" },
      { label: "Demos", href: "/#demos" },
      { label: "About", href: "/#about" },
    ]);
  });

  it("keeps today's startup links, the scorecard included", () => {
    expect(footerLinksFor("startup", "startup")).toEqual([
      { label: "14-Day AI Strategy Sprint", href: "/services/ai-strategy-sprint" },
      { label: "Fractional AI Lead", href: "/services/fractional-ai-lead" },
      { label: "About", href: "/#about" },
      { label: "Free AI Scorecard", href: "/scorecard" },
    ]);
  });

  it("points About at the campaign's own route while it is inactive", () => {
    expect(footerLinksFor("startup", "smb")[2]).toEqual({ label: "About", href: "/startups#about" });
  });
});

// Brian, 14 Dec 2026: the blog list page talks to the active campaign's reader.
describe("the blog framing follows the campaign", () => {
  it("talks to contractors while small business is active", () => {
    expect(blogFor("smb")).toEqual({
      intro:
        "Plain-English notes on catching more calls and leads, AI answering that doesn't embarrass you, and what it all costs. For Texas contractors.",
      emptyLead: "Until then, see it work:",
      emptyLinkLabel: "try the two demos",
      emptyHref: "/#demos",
    });
  });

  it("talks to startups when startup is active", () => {
    expect(blogFor("startup")).toEqual({
      intro:
        "Plain-English notes on AI strategy, AI costs, and seeing inside your AI, for startup founders and CTOs.",
      emptyLead: "Until then, see where your startup stands:",
      emptyLinkLabel: "take the free Startup AI Scorecard",
      emptyHref: "/scorecard",
    });
  });

  it("keeps each intro inside the meta description limits", () => {
    for (const active of ["smb", "startup"] as const) {
      expect(blogFor(active).intro.length).toBeGreaterThanOrEqual(70);
      expect(blogFor(active).intro.length).toBeLessThanOrEqual(160);
    }
  });
});
